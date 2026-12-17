import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SPREADSHEET_CSV_PATH = path.resolve(
  __dirname,
  'public/assets/aistudio/INPUTS_BIKELP_6a19dd69'
);
const SUBMISSIONS_JSON_PATH = path.resolve(
  __dirname,
  'public/assets/aistudio/bikelp_submissions.json'
);

export interface BikelpSubmissionRow {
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
  formuleChoisie?: string;
  tarifChoisi?: string;
  statut?: string;
}

const CSV_HEADERS = [
  'Horodatage submission.',
  'Marque du vélo.',
  'Type de vélo.',
  'Valeur du vélo (€).',
  'Mon vélo dispose d’une gravure et d’un numéro d’enregistrement.',
  'Je souhaite assurer mes accessoires et vêtements de vélo.',
  'Sélectionnez vos accessoires et équipements.',
  'Montant total de la valeur des objets (€).',
  'Pays.',
  'Code postal.',
  'Code promotion (Optionnel).',
  'Email.',
  'Prénom.',
  'Nom.',
  'Date de naissance.',
  'Ville de naissance.',
  'Pays de naissance.',
  'Numéro et voie postale.',
  'Code postal.',
  'Je dispose d’un antivol ART2, Sold Secure Silver, FUB ou supérieur.',
  'Avez-vous subi des dommages au niveau de votre vélo au cours des trois derniers mois.',
  'Un assureur a-t-il déjà refusé ou résilié votre assurance.',
  'Avez-vous déjà commis une infraction qui vous a mené à avoir des contacts avec la police ou à être condamné par la justice.',
];

function escapeCsvCell(val: string | undefined | null): string {
  const str = (val ?? '').toString().replace(/\r?\n/g, ' ').trim();
  if (str.includes(',') || str.includes('"') || str.includes(';')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function loadSubmissions(): BikelpSubmissionRow[] {
  try {
    if (fs.existsSync(SUBMISSIONS_JSON_PATH)) {
      const raw = fs.readFileSync(SUBMISSIONS_JSON_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error loading submissions JSON:', err);
  }
  return [];
}

function syncCsvFile(rows: BikelpSubmissionRow[]) {
  try {
    const dir = path.dirname(SPREADSHEET_CSV_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const headerLine = CSV_HEADERS.map(escapeCsvCell).join(',');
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
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const fullCsv = [headerLine, ...dataLines].join('\n') + '\n';
    fs.writeFileSync(SPREADSHEET_CSV_PATH, fullCsv, 'utf-8');
    fs.writeFileSync(SUBMISSIONS_JSON_PATH, JSON.stringify(rows, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error syncing CSV spreadsheet:', err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // GET all spreadsheet submissions and headers
  app.get('/api/submissions', (_req, res) => {
    const rows = loadSubmissions();
    res.json({
      headers: CSV_HEADERS,
      rows,
      spreadsheetFile: 'INPUTS_BIKELP_6a19dd69',
    });
  });

  // Download raw CSV spreadsheet with exact headers
  app.get('/api/submissions/csv', (_req, res) => {
    const rows = loadSubmissions();
    syncCsvFile(rows);
    if (fs.existsSync(SPREADSHEET_CSV_PATH)) {
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="INPUTS_BIKELP.csv"'
      );
      const csvContent = fs.readFileSync(SPREADSHEET_CSV_PATH, 'utf-8');
      res.send('\uFEFF' + csvContent);
    } else {
      res.status(404).send('Spreadsheet not found');
    }
  });

  // Upsert a submission row into the linked Spreadsheet
  app.post('/api/submissions', (req, res) => {
    try {
      const payload = req.body as Partial<BikelpSubmissionRow>;
      const rows = loadSubmissions();
      const id = payload.id || `sub_${Date.now()}`;
      const existingIndex = rows.findIndex((r) => r.id === id);

      const row: BikelpSubmissionRow = {
        id,
        horodatage: payload.horodatage || new Date().toISOString(),
        marqueVelo: payload.marqueVelo ?? '',
        typeVelo: payload.typeVelo ?? '',
        valeurVelo: payload.valeurVelo ?? '',
        gravureEnregistrement: payload.gravureEnregistrement ?? '',
        assurerAccessoires: payload.assurerAccessoires ?? '',
        listeAccessoires: payload.listeAccessoires ?? '',
        montantAccessoires: payload.montantAccessoires ?? '',
        paysResidence: payload.paysResidence ?? '',
        codePostalResidence: payload.codePostalResidence ?? '',
        codePromo: payload.codePromo ?? '',
        email: payload.email ?? '',
        prenom: payload.prenom ?? '',
        nom: payload.nom ?? '',
        dateNaissance: payload.dateNaissance ?? '',
        villeNaissance: payload.villeNaissance ?? '',
        paysNaissance: payload.paysNaissance ?? '',
        numeroEtVoiePostale: payload.numeroEtVoiePostale ?? '',
        codePostalContrat: payload.codePostalContrat ?? '',
        antivolCertifie: payload.antivolCertifie ?? '',
        dommages3DerniersMois: payload.dommages3DerniersMois ?? '',
        refusOuResiliationAssureur: payload.refusOuResiliationAssureur ?? '',
        infractionPoliceJustice: payload.infractionPoliceJustice ?? '',
        formuleChoisie: payload.formuleChoisie ?? '',
        tarifChoisi: payload.tarifChoisi ?? '',
        statut: payload.statut ?? 'En cours',
      };

      if (existingIndex >= 0) {
        rows[existingIndex] = { ...rows[existingIndex], ...row };
      } else {
        rows.push(row);
      }

      syncCsvFile(rows);
      res.json({ success: true, row, totalRows: rows.length });
    } catch (error) {
      console.error('Error saving submission:', error);
      res.status(500).json({ error: 'Failed to save submission to spreadsheet' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bikelp server running on http://localhost:${PORT}`);
  });
}

startServer();
