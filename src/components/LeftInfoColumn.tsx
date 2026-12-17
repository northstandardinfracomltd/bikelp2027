import React, { useState } from 'react';
import { REASONS_TO_SUBSCRIBE } from '../data/bikelpData';
import { BikelpFooter } from './BikelpFooter';
import imgDecouvrir from '../assets/images/bikelp_decouvrir_velo_1797348660681.jpg';
import imgSinistre from '../assets/images/bikelp_sinistre_reparation_1797348661562.jpg';
import imgRecommandations from '../assets/images/bikelp_recommandations_securite_1797348662192.jpg';
import imgPro from '../assets/images/bikelp_pro_flotte_1797348662740.jpg';

// Light architectural fluted vertical gradient columns for the fixed 100% background SVG illustration.
// Harmonized with Bikelp's brand palette (#769EFF blue, #49DB97 green, #001538 navy) in a bright,
// institutional, daylight-clear insurance aesthetic.
const FLUTED_COLUMNS = [
  { step1: 0.36, step2: 0.70, topColor: '#F7FAFF', midColor: '#E3EEFF', botColor: '#CBE0FF' },
  { step1: 0.28, step2: 0.62, topColor: '#F3FBF7', midColor: '#DCF6EA', botColor: '#C4EBD8' },
  { step1: 0.24, step2: 0.56, topColor: '#F8FAFF', midColor: '#E8F0FF', botColor: '#D2E2FF' },
  { step1: 0.44, step2: 0.76, topColor: '#F4F8FF', midColor: '#DCE8FF', botColor: '#C2D8FF' },
  { step1: 0.32, step2: 0.68, topColor: '#F2FBF6', midColor: '#D8F5E7', botColor: '#BFEAD5' },
  { step1: 0.48, step2: 0.80, topColor: '#F8FAFE', midColor: '#E6EEFB', botColor: '#CFDFF8' },
  { step1: 0.30, step2: 0.64, topColor: '#F6FAFF', midColor: '#E0ECFF', botColor: '#C6DCFF' },
  { step1: 0.26, step2: 0.58, topColor: '#F3FBF7', midColor: '#DAF6E9', botColor: '#BEEBD6' },
  { step1: 0.42, step2: 0.74, topColor: '#F8FAFF', midColor: '#E4EEFF', botColor: '#CCDFFF' },
  { step1: 0.50, step2: 0.82, topColor: '#F5F8FD', midColor: '#DFE9FA', botColor: '#C6D9F8' },
  { step1: 0.34, step2: 0.66, topColor: '#F3FBF7', midColor: '#DCF7EA', botColor: '#C3ECD9' },
  { step1: 0.38, step2: 0.70, topColor: '#F7FAFF', midColor: '#E2EDFF', botColor: '#C9DFFF' },
  { step1: 0.44, step2: 0.78, topColor: '#F6F9FE', midColor: '#E5EEFC', botColor: '#CEDFF9' },
  { step1: 0.22, step2: 0.54, topColor: '#F2FBF6', midColor: '#D9F5E8', botColor: '#BDE9D4' },
  { step1: 0.35, step2: 0.68, topColor: '#F7FAFF', midColor: '#E1ECFF', botColor: '#C7DDFF' },
  { step1: 0.40, step2: 0.74, topColor: '#F5F9FF', midColor: '#DDE9FF', botColor: '#C3D9FF' },
  { step1: 0.28, step2: 0.60, topColor: '#F3FBF7', midColor: '#DBF6E9', botColor: '#C1EBD7' },
  { step1: 0.33, step2: 0.65, topColor: '#F8FAFF', midColor: '#E5EFFF', botColor: '#CDE0FF' },
];

// 14 distinct, corporate/office dark surfaces calibrated for WCAG AAA white (#FFFFFF) typography
const REASON_CARD_COLORS = [
  'bg-[#0B1F44]', // 01. Deep Institutional Navy
  'bg-[#15325B]', // 02. Royal Slate Navy
  'bg-[#1D3B63]', // 03. Admiralty Steel Blue
  'bg-[#10384C]', // 04. Deep Petrol Blue
  'bg-[#0F4046]', // 05. Executive Teal Slate
  'bg-[#134038]', // 06. Boardroom Forest
  'bg-[#1F3B33]', // 07. Deep Pine Slate
  'bg-[#26384B]', // 08. Steel Blue-Gray
  'bg-[#2C3542]', // 09. Executive Graphite
  'bg-[#333A48]', // 10. Anthracite Office
  'bg-[#272E4F]', // 11. Midnight Indigo
  'bg-[#1C2A48]', // 12. Oxford Navy
  'bg-[#183554]', // 13. Maritime Blue
  'bg-[#1E3740]', // 14. Spruce Charcoal
];

interface SectionBannerImageProps {
  src: string;
  alt: string;
}

const SectionBannerImage: React.FC<SectionBannerImageProps> = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-full h-52 sm:h-64 bg-[#E6EEFB] overflow-hidden border-b border-[#001538]/8">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center block"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#DCE8FF] via-[#EAF1FF] to-[#D8F5E7] flex items-center justify-center px-6 text-center">
          <span className="text-[16px] font-medium text-[#001538]/60">{alt}</span>
        </div>
      )}
    </div>
  );
};

export const LeftInfoColumn: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F7FAFF]">
      {/* Fixed Background SVG Illustration occupying 100% of the right column background */}
      <div
        className="absolute inset-0 h-full w-full z-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 900 900"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <defs>
            {FLUTED_COLUMNS.map((col, idx) => (
              <linearGradient
                key={`grad-${idx}`}
                id={`bikelp-flute-light-${idx}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor={col.topColor} stopOpacity="1" />
                <stop
                  offset={`${Math.round(col.step1 * 100)}%`}
                  stopColor={col.midColor}
                  stopOpacity="1"
                />
                <stop
                  offset={`${Math.round(col.step2 * 100)}%`}
                  stopColor={col.botColor}
                  stopOpacity="0.95"
                />
                <stop offset="100%" stopColor={col.midColor} stopOpacity="1" />
              </linearGradient>
            ))}
          </defs>

          {FLUTED_COLUMNS.map((col, idx) => {
            const colWidth = 900 / FLUTED_COLUMNS.length;
            const x = idx * colWidth;
            const stepY1 = Math.round(col.step1 * 900);
            const stepY2 = Math.round(col.step2 * 900);
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={0}
                  width={colWidth + 0.8}
                  height={900}
                  fill={`url(#bikelp-flute-light-${idx})`}
                />
                <rect
                  x={x}
                  y={0}
                  width={colWidth + 0.5}
                  height={stepY1}
                  fill="#FFFFFF"
                  fillOpacity="0.35"
                />
                <rect
                  x={x}
                  y={stepY1}
                  width={colWidth + 0.5}
                  height={stepY2 - stepY1}
                  fill="#769EFF"
                  fillOpacity="0.08"
                />
                <rect
                  x={x}
                  y={stepY2}
                  width={colWidth + 0.5}
                  height={900 - stepY2}
                  fill="#49DB97"
                  fillOpacity="0.09"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Scrollable Content Layer: luminous institutional blocks gliding cleanly over the light fluted canvas */}
      <div className="relative z-10 h-full overflow-y-auto custom-scroll px-4 sm:px-8 lg:pl-6 lg:pr-9 pt-7 pb-8 space-y-6">
        {/* Hero Editorial Statement revealed over the fixed light background */}
        <section className="pt-4 pb-4 px-2 sm:px-4 space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-[54px] font-bold tracking-tight text-[#001538] leading-[1.06] text-balance">
              L’assurance vélo
              <br />
              leader pour rouler
              <br />
              l’esprit libre
            </h1>

            <p className="text-[16px] sm:text-[18px] font-medium text-[#001538]/75 leading-relaxed">
              Sans franchise · Sans engagement · 27 pays de l’Union européenne
            </p>
          </div>

          <div>
            <a
              href="mailto:contact@bikelp.com"
              className="squircle-sm inline-flex items-center justify-center bg-[#001538] hover:bg-[#0A2558] text-white font-semibold text-[16px] sm:text-[18px] px-7 py-3.5 shadow-sm transition-colors cursor-pointer"
            >
              Nous contacter
            </a>
          </div>
        </section>

        {/* BLOCK 1 = Découvrez l’assurance Bikelp. (full-width top image flush to top border) */}
        <section className="squircle-xl bg-white text-[#001538] border border-[#001538]/8 overflow-hidden shadow-xs">
          <SectionBannerImage
            src={imgDecouvrir}
            alt="Vélo électrique urbain assuré par Bikelp sur une esplanade européenne"
          />

          <div className="p-7 sm:p-9 space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001538] leading-tight">
                Découvrez l’assurance <span className="text-[#0046B8]">Bikelp</span>.
              </h2>

              <p className="text-[17px] sm:text-[18px] font-semibold text-[#001538] leading-relaxed">
                Bikelp assure votre vélo à partir de{' '}
                <span className="text-[#0A7B4B]">9,99 € par mois</span>, Vol &amp; Dommages inclus. L’assurance sans engagement qui rassemble toutes les pratiques du vélo et couvre tous les sinistres, sans franchise, dans toute l’UE.
              </p>

              <p className="text-[16px] sm:text-[18px] text-[#001538]/78 leading-relaxed">
                Transparente et sans mauvaises surprises, avec l’assurance Bikelp, pas de petites lignes cachées : notre priorité est de vous remettre en selle au plus vite.
              </p>

              <p className="text-[16px] sm:text-[18px] text-[#001538]/78 leading-relaxed">
                Notre service client est joignable chaque jour, y compris les jours fériés, en français, anglais, allemand, néerlandais, portugais et espagnol. Vous pouvez nous contacter depuis votre espace assuré, par chat en direct, email ou téléphone, pour une prise en charge rapide allant de l’instantané à 24 heures maximum.
              </p>
            </div>

            {/* Institutional key figures strip separated by clean hairline divider */}
            <div className="pt-6 border-t border-[#001538]/10 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#001538] tabular-nums">
                  9,99 €<span className="text-[16px] font-semibold text-[#001538]/60">/mois</span>
                </div>
                <p className="text-[16px] text-[#001538]/70 leading-snug">
                  Vol et dommages inclus dès l’entrée de gamme
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#0A7B4B] tabular-nums">
                  0 €
                </div>
                <p className="text-[16px] text-[#001538]/70 leading-snug">
                  Aucune franchise et aucune décote appliquée
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#0046B8] tabular-nums">
                  7j/7
                </div>
                <p className="text-[16px] text-[#001538]/70 leading-snug">
                  Assistance multilingue en 6 langues européennes
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCK 2 = 14 Raisons de souscrire avec Bikelp. (14 unique corporate dark surfaces with #fff typography) */}
        <section className="squircle-xl bg-[#F4F7FC] text-[#001538] border border-[#001538]/8 p-7 sm:p-9 space-y-6 shadow-xs">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#001538] tracking-tight">
              <span className="text-[#0046B8]">14 Raisons</span> de souscrire avec Bikelp.
            </h2>
            <p className="text-[16px] sm:text-[18px] text-[#001538]/72 leading-relaxed">
              Des garanties claires, conçues pour protéger durablement votre équipement et votre mobilité au quotidien.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {REASONS_TO_SUBSCRIBE.map((reason, idx) => (
              <div
                key={reason.number}
                className={`squircle-md ${REASON_CARD_COLORS[idx % REASON_CARD_COLORS.length]} text-white p-5 space-y-2`}
              >
                <h3 className="text-[16px] sm:text-[18px] font-bold text-white leading-snug">
                  <span
                    className={`tabular-nums mr-2 ${
                      idx % 2 === 0 ? 'text-[#8EB2FF]' : 'text-[#6AE2AA]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {reason.title}
                </h3>
                <p className="text-[16px] text-white/90 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BLOCK 3 = Nous transformons votre sinistre en une solution. (full-width top image flush to top border) */}
        <section className="squircle-xl bg-[#EAF1FF] text-[#001538] border border-[#769EFF]/35 overflow-hidden shadow-xs">
          <SectionBannerImage
            src={imgSinistre}
            alt="Technicien cycle réparant et réglant une roue dans un atelier européen"
          />

          <div className="p-7 sm:p-9 space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#001538] tracking-tight">
                Nous transformons votre sinistre en une solution.
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#001538]/82 leading-relaxed">
                Parce que votre vélo représente un investissement important : optez pour une véritable sécurité avec l’assurance complète Bikelp : vol, dommages et dégâts accidentels. Nous remboursons sans franchise les factures de réparation ou la valeur de votre vélo à 100%, sans décote. C’est cela un assureur responsable.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="squircle-lg bg-white border border-[#001538]/8 p-6 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-bold text-[#001538]">Remplacer</h3>
                  <span className="text-[15px] font-semibold text-[#0A7B4B] tabular-nums">
                    Confirmation 48h
                  </span>
                </div>
                <p className="text-[16px] text-[#001538]/78 leading-relaxed">
                  Votre vélo est volé ou irréparable ? Pas d’inquiétude, nous vous aidons à le remplacer. Transmettez les informations relatives à votre sinistre depuis votre compte Bikelp et obtenez une confirmation de remboursement sous 48h.
                </p>
              </div>

              <div className="squircle-lg bg-white border border-[#001538]/8 p-6 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-bold text-[#001538]">Réparer</h3>
                  <span className="text-[15px] font-semibold text-[#0046B8] tabular-nums">
                    4 à 7 jours ouvrés
                  </span>
                </div>
                <p className="text-[16px] text-[#001538]/78 leading-relaxed">
                  Un composant est abîmé suite à une chute ou une dégradation ? Faites réparer votre vélo auprès de votre réparateur habituel et envoyez-nous la ou les facture(s) pour recevoir votre remboursement sous 4 à 7 jours ouvrés.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCK 4 = Recommandations. (full-width top image flush to top border) */}
        <section className="squircle-xl bg-white text-[#001538] border border-[#001538]/8 overflow-hidden shadow-xs">
          <SectionBannerImage
            src={imgRecommandations}
            alt="Vélo urbain sécurisé par un antivol en U certifié sur un point fixe"
          />

          <div className="p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#001538] tracking-tight">
              Recommandations.
            </h2>

            <div className="squircle-lg bg-[#F4F7FC] border border-[#001538]/8 p-6 space-y-2">
              <h3 className="text-[17px] sm:text-[18px] font-bold text-[#001538] leading-snug">
                <span className="text-[#0046B8]">Prévention :</span> Non, votre assurance habitation n’assure pas véritablement votre vélo.
              </h3>
              <p className="text-[16px] text-[#001538]/78 leading-relaxed">
                La majorité des contrats multirisques habitation restreignent fortement l’indemnisation de votre cycle en dehors de votre domicile. Entre franchises élevées, plafonds de remboursement dérisoires et clauses d’exclusion liées au vol sur voie publique ou sans point fixe, votre vélo reste très souvent exposé en cas de sinistre imprévu.
              </p>
            </div>

            <div className="squircle-lg bg-[#E9FBF2] border border-[#49DB97]/50 text-[#001538] p-6 space-y-2">
              <h3 className="text-[17px] sm:text-[18px] font-bold text-[#001538] leading-snug">
                Téléchargez la fiche IPID :
              </h3>
              <p className="text-[16px] text-[#001538]/82 leading-relaxed">
                Document d’information officiel sur le produit d’assurance. Accédez en toute transparence au récapitulatif complet de vos garanties, plafonds et modalités de prise en charge avant de souscrire.
              </p>
            </div>
          </div>
        </section>

        {/* BLOCK 5 = Bikelp, c’est aussi pour les pro. (full-width top image flush to top border) */}
        <section className="squircle-xl bg-[#F2F6FC] text-[#001538] border border-[#001538]/10 overflow-hidden shadow-xs">
          <SectionBannerImage
            src={imgPro}
            alt="Flotte de vélos d’entreprise stationnée devant un immeuble de bureaux européen"
          />

          <div className="p-7 sm:p-9 space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#001538] tracking-tight">
                Bikelp, c’est aussi pour les <span className="text-[#0046B8]">professionnels</span>.
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#001538]/78 leading-relaxed">
                Bikelp propose aussi des solutions pour les entreprises. Qu’il s’agisse d’une assurance pour le stock d’un magasin, de proposer Bikelp à vos clients contre une commission, ou encore d’assurer la flotte de vélos d’une entreprise utilisée par ses collaborateurs : Bikelp s’adapte à vos besoins, toujours au prix le plus juste.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="squircle-lg bg-white border border-[#001538]/8 p-6 space-y-2">
                <h3 className="text-[18px] font-bold text-[#0A7B4B]">Programme Magasin</h3>
                <p className="text-[16px] text-[#001538]/78 leading-relaxed">
                  Devenez partenaire Bikelp en proposant notre assurance complète à vos clients et obtenez une rémunération instantanée pour chaque souscription.
                </p>
              </div>

              <div className="squircle-lg bg-white border border-[#001538]/8 p-6 space-y-2">
                <h3 className="text-[18px] font-bold text-[#0046B8]">Assurance Flotte</h3>
                <p className="text-[16px] text-[#001538]/78 leading-relaxed">
                  Avec Bikelp, assurez votre stock ou votre flotte de vélos et accessoires contre le vol, les dégradations et les accidents.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Nationwide-Inspired Institutional Footer */}
        <BikelpFooter />
      </div>
    </div>
  );
};
