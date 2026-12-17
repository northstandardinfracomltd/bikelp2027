/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { TopNavBar } from './components/TopNavBar';
import { LeftInfoColumn } from './components/LeftInfoColumn';
import { RightChatColumn } from './components/RightChatColumn';
import { initSquirclePolyfill } from './utils/squirclePolyfill';

export default function App() {
  const [selectedLocale, setSelectedLocale] = useState<string>('France, Français');
  const [mobileTab, setMobileTab] = useState<'info' | 'chat'>('chat');

  useEffect(() => {
    return initSquirclePolyfill();
  }, []);

  const handleSubmissionSynced = useCallback(() => {
    // Submissions are automatically persisted to INPUTS_BIKELP on the server
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-[#001538] text-white">
      {/* Invisible SVG definitions for superellipse squircle clip paths */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="squircle-card-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5,0 C 0.08,0 0,0.08 0,0.5 C 0,0.92 0.08,1 0.5,1 C 0.92,1 1,0.92 1,0.5 C 1,0.08 0.92,0 0.5,0 Z" />
          </clipPath>
          <clipPath id="squircle-btn-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5,0 C 0.1,0 0,0.12 0,0.5 C 0,0.88 0.1,1 0.5,1 C 0.9,1 1,0.88 1,0.5 C 1,0.12 0.9,0 0.5,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Left Column (50%): Header scoped to Left Column width + Floating Chat Box below */}
      <div className="h-screen flex flex-col overflow-hidden min-h-0">
        <TopNavBar
          selectedLocale={selectedLocale}
          onSelectLocale={setSelectedLocale}
          mobileTab={mobileTab}
          onChangeMobileTab={setMobileTab}
        />

        <div
          className={`flex-1 overflow-hidden min-h-0 ${
            mobileTab === 'chat' ? 'block' : 'hidden lg:block'
          }`}
        >
          <RightChatColumn onSubmissionSynced={handleSubmissionSynced} />
        </div>

        {/* Mobile-only view when user taps "Infos" tab on small screens */}
        <div
          className={`flex-1 overflow-hidden min-h-0 lg:hidden ${
            mobileTab === 'info' ? 'block' : 'hidden'
          }`}
        >
          <LeftInfoColumn />
        </div>
      </div>

      {/* Right Column (50% on PC): Full-Height 100vh Vertical Scroll (scrolls over the full height of the screen without any header bar blocking it) */}
      <div className="hidden lg:block h-screen overflow-hidden min-h-0">
        <LeftInfoColumn />
      </div>
    </div>
  );
}
