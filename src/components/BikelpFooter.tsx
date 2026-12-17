import React, { useState } from 'react';
import { LOGO_URL } from '../data/bikelpData';
import { X } from 'lucide-react';

export const BikelpFooter: React.FC = () => {
  const [logoError, setLogoError] = useState(false);
  const [activePolicyModal, setActivePolicyModal] = useState<string | null>(null);

  return (
    <>
      <footer className="squircle-xl bg-[#001538] text-white p-7 sm:p-10 shadow-xl space-y-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          {/* Left: Links (Cookies and privacy, Accessibility, Inclusion and diversity) */}
          <div className="space-y-3">
            <div className="flex flex-col gap-2.5 text-[16px] sm:text-[18px] text-white/85">
              <button
                type="button"
                onClick={() => setActivePolicyModal('Cookies and privacy')}
                className="text-left hover:text-[#769EFF] transition-colors cursor-pointer"
              >
                Cookies and privacy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicyModal('Accessibility')}
                className="text-left hover:text-[#769EFF] transition-colors cursor-pointer"
              >
                Accessibility
              </button>
              <button
                type="button"
                onClick={() => setActivePolicyModal('Inclusion and diversity')}
                className="text-left hover:text-[#769EFF] transition-colors cursor-pointer"
              >
                Inclusion and diversity
              </button>
            </div>
          </div>

          {/* Right-aligned Logo with centered tagline "A good way to insure" underneath */}
          <div className="self-end sm:self-center flex flex-col items-center text-center shrink-0">
            {!logoError ? (
              <img
                src={LOGO_URL}
                alt="Bikelp"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 sm:h-15 w-auto object-contain"
              />
            ) : (
              <span className="text-3xl font-bold tracking-tight text-white">
                bikelp
              </span>
            )}
            <span className="mt-1.5 text-[16px] sm:text-[18px] font-bold text-[#49DB97] text-center">
              A good way to insure
            </span>
          </div>
        </div>

        {/* Bottom Mentions */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[15px] sm:text-[16px] text-white/80">
          <span>Head office: Nationwide House, Pipers Way, Swindon, SN38 1NW</span>
          <span className="font-semibold text-white">©2026 Bikelp.</span>
        </div>
      </footer>

      {/* Policy Modal for Footer Links */}
      {activePolicyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#001538]/75 backdrop-blur-xs p-4">
          <div className="squircle-lg bg-white text-[#001538] w-full max-w-md p-6 sm:p-8 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setActivePolicyModal(null)}
              className="squircle-xs absolute top-5 right-5 p-2 text-[#001538]/50 hover:text-[#001538] hover:bg-[#F3F6FA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#001538]">
              {activePolicyModal}
            </h3>
            <p className="text-[16px] text-[#001538]/80 leading-relaxed">
              Bikelp adheres to strict European data protection, digital accessibility (WCAG AA), and inclusion standards across all 27 EU member states.
            </p>
            <p className="text-[14px] text-[#001538]/60">
              Head office: Nationwide House, Pipers Way, Swindon, SN38 1NW · ©2026 Bikelp.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
