import React, { useState } from 'react';
import { X, Download, FileSpreadsheet, Copy, Check, RefreshCw } from 'lucide-react';

export interface SubmissionRecord {
  id: string;
  horodatage: string;
  marqueVelo: string;
  typeVelo: string;
  valeurVelo: string;
  gravureEnregistrement: string;
  assurerAccessoires: string;
  listeAccessoires: string;
  montantAccessoires: string;
  paysResidence: string;
  codePostalResidence: string;
  codePromo: string;
  email: string;
  prenom: string;
  nom: string;
  dateNaissance: string;
  villeNaissance: string;
  paysNaissance: string;
  numeroEtVoiePostale: string;
  codePostalContrat: string;
  antivolCertifie: string;
  dommages3DerniersMois: string;
  refusOuResiliationAssureur: string;
  infractionPoliceJustice: string;
  statut?: string;
}

interface SpreadsheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  headers: string[];
  rows: SubmissionRecord[];
  onRefresh: () => void;
}

export const SpreadsheetModal: React.FC<SpreadsheetModalProps> = ({
  isOpen,
  onClose,
  headers,
  rows,
  onRefresh,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyTsv = () => {
    const headerLine = headers.join('\t');
    const dataLines = rows.map((r) =>
      [
        r.horodatage,
        r.marqueVelo,
        r.typeVelo,
        r.valeurVelo,
        r.gravureEnregistrement,
        r.assurerAccessoires,
        r.listeAccessoires,
        r.montantAccessoires,
        r.paysResidence,
        r.codePostalResidence,
        r.codePromo,
        r.email,
        r.prenom,
        r.nom,
        r.dateNaissance,
        r.villeNaissance,
        r.paysNaissance,
        r.numeroEtVoiePostale,
        r.codePostalContrat,
        r.antivolCertifie,
        r.dommages3DerniersMois,
        r.refusOuResiliationAssureur,
        r.infractionPoliceJustice,
      ].join('\t')
    );
    const tsv = [headerLine, ...dataLines].join('\n');
    navigator.clipboard.writeText(tsv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#001538]/65 backdrop-blur-xs p-3 sm:p-6">
      <div className="squircle-xl bg-white text-[#001538] w-full max-w-6xl max-h-[88vh] flex flex-col shadow-2xl border border-[#001538]/15 overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#001538] text-white flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="squircle-sm w-10 h-10 bg-white/12 text-[#72B5FF] flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold">
                Spreadsheet lié : INPUTS_BIKELP ({rows.length} soumission{rows.length > 1 ? 's' : ''})
              </h3>
              <p className="text-xs text-white/70">
                Synchronisation automatique en temps réel avec les 23 colonnes officielles
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              className="squircle-xs flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Actualiser</span>
            </button>

            <button
              type="button"
              onClick={handleCopyTsv}
              className="squircle-xs flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Copié (format Google Sheets)</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copier pour Google Sheets</span>
                </>
              )}
            </button>

            <a
              href="/api/submissions/csv"
              download="INPUTS_BIKELP.csv"
              className="squircle-xs flex items-center gap-1.5 bg-[#E4002B] hover:bg-[#c80025] text-white px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger CSV</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="squircle-xs p-2 bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="flex-1 overflow-auto custom-scroll p-4 sm:p-6 bg-[#F3F6FA]">
          <div className="squircle-md bg-white border border-[#001538]/12 overflow-x-auto custom-scroll">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EAF1FB] text-[#001538] border-b border-[#001538]/12">
                  {headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-r border-[#001538]/8 last:border-r-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length || 23}
                      className="px-6 py-10 text-center text-[#001538]/55"
                    >
                      Aucune soumission enregistrée pour l’instant. Répondez aux questions du chat Bikelp à droite pour alimenter automatiquement ce Spreadsheet.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr
                      key={r.id}
                      className="border-b border-[#001538]/8 hover:bg-[#F3F6FA]/70 transition-colors tabular-nums"
                    >
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.horodatage}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6 font-semibold">
                        {r.marqueVelo}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.typeVelo}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.valeurVelo}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.gravureEnregistrement}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.assurerAccessoires}
                      </td>
                      <td className="px-3.5 py-2.5 max-w-xs truncate border-r border-[#001538]/6">
                        {r.listeAccessoires}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.montantAccessoires}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.paysResidence}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.codePostalResidence}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.codePromo}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.email}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6 font-semibold">
                        {r.prenom}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6 font-semibold">
                        {r.nom}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.dateNaissance}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.villeNaissance}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.paysNaissance}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.numeroEtVoiePostale}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.codePostalContrat}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.antivolCertifie}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.dommages3DerniersMois}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap border-r border-[#001538]/6">
                        {r.refusOuResiliationAssureur}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap">
                        {r.infractionPoliceJustice}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
