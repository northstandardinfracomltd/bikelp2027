// Cross-browser mathematical squircle (superellipse n=4 / CSS corner-shape: squircle) polyfill
// for mobile browsers (iOS Safari, Chrome on iOS, Firefox, older WebViews) that do not yet
// support native CSS `corner-shape: squircle`.

const SQUIRCLE_RADII: Record<string, [number, number, number, number]> = {
  'squircle-xs': [11, 11, 11, 11],
  'squircle-sm': [15, 15, 15, 15],
  squircle: [20, 20, 20, 20],
  'squircle-md': [24, 24, 24, 24],
  'squircle-lg': [30, 30, 30, 30],
  'squircle-xl': [38, 38, 38, 38],
  'squircle-bubble-agent': [24, 24, 24, 8],
  'squircle-bubble-user': [24, 24, 8, 24],
};

const SQUIRCLE_SELECTOR = Object.keys(SQUIRCLE_RADII)
  .map((cls) => `.${cls}`)
  .join(', ');

// Cubic Bézier control point factor matching CSS `corner-shape: squircle` (superellipse(2), |x|^4 + |y|^4 = 1).
// Midpoint at t=0.5 lands at (1 - 2^(-1/4)) * r = 0.1591 * r from the corner.
const SUPERELLIPSE_C = 0.091;

function getSquircleRadii(el: Element): [number, number, number, number] | null {
  for (const cls of el.classList) {
    if (cls in SQUIRCLE_RADII) {
      return SQUIRCLE_RADII[cls];
    }
  }
  return null;
}

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}

export function buildSquirclePath(
  w: number,
  h: number,
  radii: [number, number, number, number]
): string {
  const [tlRaw, trRaw, brRaw, blRaw] = radii;

  // CSS Backgrounds & Borders proportional radius clamping
  const scale = Math.min(
    1,
    tlRaw + trRaw > 0 ? w / (tlRaw + trRaw) : 1,
    blRaw + brRaw > 0 ? w / (blRaw + brRaw) : 1,
    tlRaw + blRaw > 0 ? h / (tlRaw + blRaw) : 1,
    trRaw + brRaw > 0 ? h / (trRaw + brRaw) : 1
  );

  const tl = tlRaw * scale;
  const tr = trRaw * scale;
  const br = brRaw * scale;
  const bl = blRaw * scale;
  const c = SUPERELLIPSE_C;

  const parts: string[] = [];

  // Start on left edge just below top-left corner
  parts.push(`M 0 ${fmt(tl)}`);

  // Top-left superellipse corner
  if (tl > 0) {
    parts.push(`C 0 ${fmt(tl * c)} ${fmt(tl * c)} 0 ${fmt(tl)} 0`);
  }

  // Top edge + Top-right superellipse corner
  parts.push(`L ${fmt(w - tr)} 0`);
  if (tr > 0) {
    parts.push(`C ${fmt(w - tr * c)} 0 ${fmt(w)} ${fmt(tr * c)} ${fmt(w)} ${fmt(tr)}`);
  }

  // Right edge + Bottom-right superellipse corner
  parts.push(`L ${fmt(w)} ${fmt(h - br)}`);
  if (br > 0) {
    parts.push(
      `C ${fmt(w)} ${fmt(h - br * c)} ${fmt(w - br * c)} ${fmt(h)} ${fmt(w - br)} ${fmt(h)}`
    );
  }

  // Bottom edge + Bottom-left superellipse corner
  parts.push(`L ${fmt(bl)} ${fmt(h)}`);
  if (bl > 0) {
    parts.push(`C ${fmt(bl * c)} ${fmt(h)} 0 ${fmt(h - bl * c)} 0 ${fmt(h - bl)}`);
  }

  parts.push('Z');
  return `path('${parts.join(' ')}')`;
}

export function initSquirclePolyfill(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  // Use native CSS `corner-shape: squircle` whenever supported (zero JS overhead)
  const supportsNativeSquircle =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('corner-shape', 'squircle');

  if (supportsNativeSquircle) {
    return () => {};
  }

  document.documentElement.classList.add('no-native-squircle');

  const observed = new Set<HTMLElement>();
  const lastSize = new WeakMap<HTMLElement, string>();

  const applySquircle = (el: HTMLElement, width?: number, height?: number) => {
    const radii = getSquircleRadii(el);
    if (!radii) return;

    const w = width ?? el.offsetWidth;
    const h = height ?? el.offsetHeight;

    if (w <= 0 || h <= 0) {
      if (lastSize.has(el)) {
        lastSize.delete(el);
        el.style.removeProperty('clip-path');
        el.style.removeProperty('-webkit-clip-path');
      }
      return;
    }

    const key = `${Math.round(w * 2)}x${Math.round(h * 2)}:${radii.join(',')}`;
    if (lastSize.get(el) === key) return;
    lastSize.set(el, key);

    const pathValue = buildSquirclePath(w, h, radii);
    el.style.clipPath = pathValue;
    el.style.setProperty('-webkit-clip-path', pathValue);
  };

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      const box = entry.borderBoxSize?.[0];
      if (box) {
        applySquircle(el, box.inlineSize, box.blockSize);
      } else {
        applySquircle(el);
      }
    }
  });

  const registerElement = (el: HTMLElement) => {
    if (observed.has(el)) {
      applySquircle(el);
      return;
    }
    observed.add(el);
    resizeObserver.observe(el);
    applySquircle(el);
  };

  const unregisterElement = (el: HTMLElement) => {
    if (!observed.has(el)) return;
    observed.delete(el);
    lastSize.delete(el);
    resizeObserver.unobserve(el);
  };

  const scanSubtree = (root: ParentNode) => {
    if (root instanceof HTMLElement && getSquircleRadii(root)) {
      registerElement(root);
    }
    const matches = root.querySelectorAll<HTMLElement>(SQUIRCLE_SELECTOR);
    for (let i = 0; i < matches.length; i++) {
      registerElement(matches[i]);
    }
  };

  scanSubtree(document.body);

  const mutationObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes' && mutation.target instanceof HTMLElement) {
        if (getSquircleRadii(mutation.target)) {
          registerElement(mutation.target);
        } else if (observed.has(mutation.target)) {
          unregisterElement(mutation.target);
          mutation.target.style.removeProperty('clip-path');
          mutation.target.style.removeProperty('-webkit-clip-path');
        }
      } else if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            scanSubtree(node);
          }
        });
        mutation.removedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (observed.has(node)) unregisterElement(node);
            const descendants = node.querySelectorAll<HTMLElement>(SQUIRCLE_SELECTOR);
            for (let i = 0; i < descendants.length; i++) {
              unregisterElement(descendants[i]);
            }
          }
        });
      }
    }
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class'],
  });

  const handleResize = () => {
    observed.forEach((el) => applySquircle(el));
  };
  window.addEventListener('orientationchange', handleResize);

  return () => {
    document.documentElement.classList.remove('no-native-squircle');
    mutationObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('orientationchange', handleResize);
    observed.forEach((el) => {
      el.style.removeProperty('clip-path');
      el.style.removeProperty('-webkit-clip-path');
    });
    observed.clear();
  };
}
