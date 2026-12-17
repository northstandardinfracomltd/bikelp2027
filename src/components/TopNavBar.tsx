import React, { useState, useRef, useEffect } from 'react';
import { Check, Search, X, Mail, ArrowRight } from 'lucide-react';
import { LANGUAGE_SELECTOR_ITEMS, LOGO_URL } from '../data/bikelpData';

interface TopNavBarProps {
  selectedLocale: string;
  onSelectLocale: (locale: string) => void;
  mobileTab: 'info' | 'chat';
  onChangeMobileTab: (tab: 'info' | 'chat') => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  selectedLocale,
  onSelectLocale,
  mobileTab,
  onChangeMobileTab,
}) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSent, setLoginSent] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredLocales = LANGUAGE_SELECTOR_ITEMS.filter((item) =>
    item.toLowerCase().includes(langSearch.toLowerCase())
  );

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    setLoginSent(true);
  };

  return (
    <>
      <header className="w-full bg-transparent text-white px-4 sm:px-8 lg:pl-9 lg:pr-4 py-3.5 sm:py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 shrink-0 z-40">
        {/* Niveau 1 (Mobile) / Left Zone (PC): Logo à gauche + Toggle Devis/Infos à droite sur mobile */}
        <div className="flex items-center justify-between w-full lg:w-auto gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onChangeMobileTab('chat');
            }}
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Bikelp Accueil"
          >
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
          </a>

          {/* Mobile View Switcher: Level 1 right side on mobile (< lg) */}
          <div className="flex lg:hidden items-center bg-white/8 p-1 squircle-sm h-11 sm:h-12 shrink-0">
            <button
              type="button"
              onClick={() => onChangeMobileTab('chat')}
              className={`squircle-xs h-full px-4 text-[16px] sm:text-[18px] font-medium transition-colors whitespace-nowrap flex items-center justify-center ${
                mobileTab === 'chat'
                  ? 'bg-[#E4002B] text-white'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Devis
            </button>
            <button
              type="button"
              onClick={() => onChangeMobileTab('info')}
              className={`squircle-xs h-full px-4 text-[16px] sm:text-[18px] font-medium transition-colors whitespace-nowrap flex items-center justify-center ${
                mobileTab === 'info'
                  ? 'bg-white text-[#001538]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Infos
            </button>
          </div>
        </div>

        {/* Niveau 2 (Mobile full-width équilibré) / Right Zone (PC): Choix de langue + Connexion */}
        <div className="flex items-center gap-2.5 w-full lg:w-auto shrink-0">
          {/* Language & Country Selector Field (takes remaining balanced width on mobile) */}
          <div className="relative flex-1 lg:flex-initial min-w-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              className="squircle-sm w-full lg:w-auto h-11 sm:h-12 flex items-center justify-center gap-2.5 bg-white/8 hover:bg-white/14 active:bg-white/18 text-white px-4 text-[16px] sm:text-[18px] font-medium transition-colors cursor-pointer whitespace-nowrap border border-[#769EFF]/25"
            >
              <svg
                className="w-5 h-5 text-[#769EFF] shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
              </svg>
              <span className="truncate">{selectedLocale}</span>
            </button>

            {isLangOpen && (
              <div className="squircle-md absolute left-0 lg:left-auto lg:right-0 mt-2.5 w-full sm:w-96 bg-white text-[#001538] shadow-2xl border border-[#001538]/12 p-3.5 z-50">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#001538]/10">
                  <span className="text-[16px] font-semibold text-[#001538]/75">
                    Pays et langue
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsLangOpen(false)}
                    className="squircle-xs p-1 hover:bg-[#F3F6FA] text-[#001538]/60 hover:text-[#001538]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative mb-2.5">
                  <Search className="w-4 h-4 text-[#001538]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={langSearch}
                    onChange={(e) => setLangSearch(e.target.value)}
                    placeholder="Rechercher un pays ou une langue..."
                    className="squircle-sm w-full bg-[#F3F6FA] text-[#001538] placeholder-[#001538]/45 text-[16px] pl-10 pr-3.5 py-2.5 border border-[#001538]/10 focus:outline-none focus:border-[#769EFF]"
                  />
                </div>

                <div className="max-h-72 overflow-y-auto custom-scroll space-y-1 pr-1">
                  {filteredLocales.map((item) => {
                    const isSelected = item === selectedLocale;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          onSelectLocale(item);
                          setIsLangOpen(false);
                          setLangSearch('');
                        }}
                        className={`squircle-sm w-full flex items-center justify-between px-3.5 py-2.5 text-left text-[16px] transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#769EFF] text-[#001538] font-bold'
                            : 'hover:bg-[#EAF1FB] text-[#001538]'
                        }`}
                      >
                        <span>{item}</span>
                        {isSelected && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                  {filteredLocales.length === 0 && (
                    <p className="text-[16px] text-center py-4 text-[#001538]/50">
                      Aucun pays ou langue trouvé.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Connexion button balanced beside the language selector */}
          <button
            type="button"
            onClick={() => {
              setLoginSent(false);
              setIsLoginOpen(true);
            }}
            className="squircle-sm h-11 sm:h-12 flex items-center justify-center bg-[#49DB97] hover:bg-[#3bca87] active:bg-[#32b879] text-[#001538] px-5 text-[16px] sm:text-[18px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Connexion
          </button>
        </div>
      </header>

      {/* Passwordless Connexion Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#001538]/70 backdrop-blur-xs p-4">
          <div className="squircle-lg bg-white text-[#001538] w-full max-w-md p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsLoginOpen(false)}
              className="squircle-xs absolute top-5 right-5 p-2 text-[#001538]/50 hover:text-[#001538] hover:bg-[#F3F6FA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="squircle-sm w-12 h-12 bg-[#EAF1FB] text-[#0046B8] flex items-center justify-center mb-4">
              <Mail className="w-6 h-6" />
            </div>

            <h2 className="text-xl font-bold text-[#001538] mb-2">
              Connexion à votre compte Bikelp
            </h2>
            <p className="text-[16px] text-[#001538]/70 leading-relaxed mb-6">
              Accédez sans mot de passe à votre espace assuré Bikelp en renseignant votre email.
            </p>

            {!loginSent ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-[16px] font-semibold text-[#001538] mb-1.5">
                    Votre adresse email
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="prenom.nom@exemple.com"
                    className="squircle-sm w-full px-4 py-3 text-[16px] bg-[#F3F6FA] border border-[#001538]/15 text-[#001538] focus:outline-none focus:border-[#0046B8]"
                  />
                </div>
                <button
                  type="submit"
                  className="squircle-sm w-full flex items-center justify-center gap-2 bg-[#001538] hover:bg-[#002255] text-white font-semibold py-3.5 px-5 text-[16px] transition-colors cursor-pointer"
                >
                  <span>Recevoir mon lien de connexion</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="squircle-md bg-[#EAF1FB] p-4 text-[16px] text-[#001538] space-y-2">
                <p className="font-semibold text-[#0046B8]">
                  Lien envoyé
                </p>
                <p className="text-[16px] text-[#001538]/80 leading-relaxed">
                  Un lien d’accès sans mot de passe a été envoyé à <strong>{loginEmail}</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
