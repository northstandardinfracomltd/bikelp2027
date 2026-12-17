export const LOGO_URL = 'https://civilprom.s3.eu-north-1.amazonaws.com/testing+logo.svg';

export const LANGUAGE_SELECTOR_ITEMS = [
  'France, Français',
  'Espagne, Español',
  'Allemagne, Deutsch',
  'Italie, Italiano',
  'Portugal, Português',
  'Belgique, Nederlands',
  'Belgique, Français',
  'Belgique, Deutsch',
  'Pays-Bas, Nederlands',
  'Autriche, Deutsch',
  'Irlande, English',
  'Irlande, Gaeilge',
  'Suède, Svenska',
  'Danemark, Dansk',
  'Finlande, Suomi',
  'Finlande, Svenska',
  'Pologne, Polski',
  'République tchèque, Čeština',
  'Grèce, Ελληνικά',
  'Hongrie, Magyar',
  'Roumanie, Română',
  'Bulgarie, Български',
  'Croatie, Hrvatski',
  'Slovaquie, Slovenčina',
  'Slovénie, Slovenščina',
  'Lituanie, Lietuvių',
  'Lettonie, Latviešu',
  'Estonie, Eesti',
  'Luxembourg, Lëtzebuergesch',
  'Luxembourg, Français',
  'Luxembourg, Deutsch',
  'Malte, Malti',
  'Malte, English',
  'Chypre, Ελληνικά',
  'Chypre, Türkçe',
];

export const BIKE_BRANDS = [
  'Argon 18',
  'Aurum',
  'Adris',
  'Basso',
  'Bianchi',
  'BMC',
  'BH',
  'Berria',
  'Benotti',
  'Cannondale',
  'Canyon',
  'Cube',
  'Cervélo',
  'Cinelli',
  'Cipollini',
  'Colnago',
  'Commencal',
  'Caminade',
  'De Rosa',
  'Dare',
  'Ducati',
  'Enve',
  'Eddy Merckx',
  'Factor',
  'Felt',
  'Focus',
  'Ghost',
  'Giant',
  'GT Bicycles',
  'Kona',
  'KTM',
  'Kuota',
  'Lapierre',
  'Look',
  'Liv',
  'Marin',
  'Merida',
  'Mondraker',
  'Megamo',
  'MMR',
  'Norco',
  'Orbea',
  'Origine',
  'Pinarello',
  'Parkpre',
  'Polygon',
  'Pivot Cycles',
  'QuickPro',
  'Ribble',
  'Ridley',
  'Rocky Mountain',
  'Rose',
  'Rali',
  'Santa Cruz',
  'Sava',
  'Saracen',
  'Standert',
  'Scott',
  'Storck',
  'Seraph',
  'Seka',
  'Specialized',
  'Time',
  'Triban',
  'Trek',
  'Viper',
  'Vivid',
  'Van Rysel',
  'WinSpace',
  'Wilier Triestina',
  'Yeti Cycles',
  '3T',
  'Autre',
];

export const BIKE_TYPES = [
  'Vélo de route',
  'Vélo de ville',
  'Vélo électrique (VAE)',
  'VTT (MTB)',
  'Gravel',
  'Vélo de trekking (VTC)',
  'Vélo pliable',
  'Vélo cargo',
  'Fixie (Pignon fixe)',
  'BMX',
  'Fatbike',
  'Tandem',
  'Vélo de cyclo-cross',
  'Vélo de contre-la-montre (Triathlon)',
  'Vélo de piste',
  'Vélo couché (Recumbent)',
  'Vélo hollandais',
  'Beach Cruiser',
  'Draisienne',
  'VTT de descente (Downhill)',
  "VTT d'enduro",
  'VTT de cross-country (XC)',
  'VTT all-mountain',
  'VTT dirt/street',
  'Vélo longtail',
  'Biporteur',
  'Triporteur',
  'Vélo de voyage (Touring/Randonneuse)',
  'Vélomobile',
  'Vélo handisport (Handbike)',
  'Autre',
];

export const ACCESSORIES_OPTIONS = [
  'Antivol',
  'Casque',
  'Éclairage',
  'Panier',
  'Capteur de puissance non intégré',
  'Porte-bagages',
  'Rétroviseur de vélo',
  'Sacoche pour vélo',
  'Sacoches',
  'Siège pour enfant',
  'Alarme pour vélo',
  'Bidon',
  'Caméra embarquée',
  'Chargeur',
  'Chaussures',
  'Compteur',
  'Gants',
  'Cuissard',
  'Maillot',
  'Combinaison',
  'Garde-Boue',
  'Housse de vélo',
  'Valise de vélo',
  'Kit de réparation',
  'Lunette',
  'Porte-bidons',
  'Remorque',
];

export const EU_COUNTRIES = [
  'France',
  'Espagne',
  'Allemagne',
  'Italie',
  'Portugal',
  'Belgique',
  'Pays-Bas',
  'Autriche',
  'Irlande',
  'Suède',
  'Danemark',
  'Finlande',
  'Pologne',
  'République tchèque',
  'Grèce',
  'Hongrie',
  'Roumanie',
  'Bulgarie',
  'Croatie',
  'Slovaquie',
  'Slovénie',
  'Lituanie',
  'Lettonie',
  'Estonie',
  'Luxembourg',
  'Malte',
  'Chypre',
];

export interface PricingTier {
  monthlyPrice: string;
  monthlyLink: string;
  annualPrice: string;
  annualLink: string;
}

export function getPricingForValue(totalValue: number): PricingTier {
  if (totalValue <= 5999) {
    return {
      monthlyPrice: '9,99',
      monthlyLink: 'https://bikelp.com/pay/999',
      annualPrice: '99,99',
      annualLink: 'https://bikelp.com/pay/9999',
    };
  }
  if (totalValue <= 6999) {
    return {
      monthlyPrice: '15,99',
      monthlyLink: 'https://bikelp.com/pay/1599',
      annualPrice: '169,99',
      annualLink: 'https://bikelp.com/pay/16999',
    };
  }
  if (totalValue <= 7999) {
    return {
      monthlyPrice: '23,99',
      monthlyLink: 'https://bikelp.com/pay/2399',
      annualPrice: '239,99',
      annualLink: 'https://bikelp.com/pay/23999',
    };
  }
  if (totalValue <= 8999) {
    return {
      monthlyPrice: '27,99',
      monthlyLink: 'https://bikelp.com/pay/2799',
      annualPrice: '299,99',
      annualLink: 'https://bikelp.com/pay/29999',
    };
  }
  if (totalValue <= 9999) {
    return {
      monthlyPrice: '33,99',
      monthlyLink: 'https://bikelp.com/pay/3399',
      annualPrice: '349,99',
      annualLink: 'https://bikelp.com/pay/34999',
    };
  }
  if (totalValue <= 11999) {
    return {
      monthlyPrice: '42,99',
      monthlyLink: 'https://bikelp.com/pay/4299',
      annualPrice: '449,99',
      annualLink: 'https://bikelp.com/pay/44999',
    };
  }
  if (totalValue <= 12999) {
    return {
      monthlyPrice: '55,99',
      monthlyLink: 'https://bikelp.com/pay/5599',
      annualPrice: '599,99',
      annualLink: 'https://bikelp.com/pay/59999',
    };
  }
  return {
    monthlyPrice: '69,99',
    monthlyLink: 'https://bikelp.com/pay/6999',
    annualPrice: '699,99',
    annualLink: 'https://bikelp.com/pay/69999',
  };
}

export interface LearnMoreTopic {
  id: string;
  label: string;
  bubbles: string[];
}

export const LEARN_MORE_TOPICS: LearnMoreTopic[] = [
  {
    id: 'conditions',
    label: 'Conditions de l’assurance',
    bubbles: [
      "Bikelp propose une couverture complète incluant le vol, les dommages matériels et les dégâts accidentels, pour les vélos neufs ou d’occasion d'une valeur de 500€ à 15,000€. Nous remboursons les frais de réparation ou la valeur assurée du vélo, à partir de 9,99€ par mois (taxes et frais inclus) et sans engagement.",
      'Aucun Frais Initial : Tout est inclus directement dans votre mensualité ou votre cotisation annuelle.',
      "Couverture Européenne 12 mois : Roulez sereinement dans toute l'Union européenne avec les mêmes garanties.",
      "Zéro Franchise : En cas de sinistre, vous n'avez rien à débourser de votre poche.",
      'Remboursement 100% Valeur Assurée : Aucune condition cachée ni décote de vétusté est appliquée : votre vélo est indemnisé à sa valeur réelle.',
    ],
  },
  {
    id: 'competition',
    label: 'Pratique en compétition',
    bubbles: [
      'Pour les courses et compétitions officielles, vous restez couvert lors des épreuves officielles nécessitant une licence.',
    ],
  },
  {
    id: 'sinistre',
    label: 'Déclaration de sinistre',
    bubbles: [
      'La déclaration d’un sinistre s’effectue entièrement en ligne depuis votre espace assuré. Vous pouvez y suivre l’avancement de votre dossier et transmettre les photos et documents demandés.',
    ],
  },
  {
    id: 'delai',
    label: 'Délai de remboursement après sinistre',
    bubbles: [
      "Votre vélo est volé ou irréparable? Pas d'inquiétude, nous vous aidons à le remplacer. Transmettez les informations relatives à votre sinistre depuis votre compte Bikelp et obtenez une confirmation de remboursement sous 48h.",
      'Un composant est abîmé suite à une chute ou une dégradation? Faites réparer votre vélo auprès de votre réparateur habituel et envoyez-nous la ou les facture(s) pour recevoir votre remboursement sous 4 à 7 jours ouvrés.',
    ],
  },
  {
    id: 'malus',
    label: 'Malus',
    bubbles: [
      'Aucun malus n’est appliqué suite à un sinistre. En cas de sinistres fréquents, Bikelp se réserve le droit d’enquêter et de procéder, le cas échéant, à une résiliation anticipée.',
    ],
  },
  {
    id: 'apropos',
    label: 'À propos de Bikelp',
    bubbles: [
      "Bikelp, contraction de Bike (vélo) et Help (aide), propose une assurance spécialisée. Bikelp est une DNVB (Digital Native Vertical Brand) fondée en 2022. L'entreprise s'appuie également sur un partenariat financier et structurel avec Barclays & Mapfre & Mapfre Insurances pour renforcer la solidité de ses produits.",
      "100% Digitale : La souscription s’effectue entièrement en ligne via un formulaire permettant d'obtenir un devis précis et instantané. Un espace client dédié vous permet ensuite de gérer facilement vos vélos, équipements assurés, sinistres et informations personnelles.",
    ],
  },
  {
    id: 'offres',
    label: 'Offres en cours',
    bubbles: [
      'Offre Foyer Multi-Vélos : Profitez de -30% sur chaque vélo supplémentaire au sein de votre famille, utilisez le code disponible dans votre compte assuré.',
    ],
  },
];

export const REASONS_TO_SUBSCRIBE = [
  {
    number: '01',
    title: 'Formule Unique Vol & Dommages',
    description: 'Une protection complète pour faire face à tous les imprévus du quotidien.',
  },
  {
    number: '02',
    title: 'Dégâts Accidentels',
    description: 'Une chute est vite arrivée. Prenez soin de vous, nous nous occupons de votre vélo.',
  },
  {
    number: '03',
    title: 'Libre & Sans engagement',
    description: 'Suspendez ou résiliez votre contrat à tout moment, en un clic.',
  },
  {
    number: '04',
    title: 'Zéro Franchise',
    description: "En cas de sinistre, vous n'avez rien à débourser de votre poche.",
  },
  {
    number: '05',
    title: 'Réponse Sinistre 48h',
    description: 'Vos déclarations de sinistre sont traitées sous 1 à 2 jours ouvrés.',
  },
  {
    number: '06',
    title: 'Support Multilingue 24/7',
    description: 'Notre assistance vous répond en français, anglais, espagnol, allemand et néerlandais.',
  },
  {
    number: '07',
    title: 'Aucun Frais Initial',
    description: 'Tout est inclus directement dans votre mensualité ou votre cotisation annuelle.',
  },
  {
    number: '08',
    title: 'Courses & Compétitions Officielles',
    description: 'Vous restez couvert lors des épreuves officielles nécessitant une licence.',
  },
  {
    number: '09',
    title: 'Cyclosportives & Événements',
    description: 'Une couverture active sur tous vos événements et défis ouverts à tous.',
  },
  {
    number: '10',
    title: 'Couverture Européenne 12 mois',
    description: "Roulez sereinement dans toute l'Union européenne avec les mêmes garanties.",
  },
  {
    number: '11',
    title: 'Remboursement 100% Valeur Assurée',
    description: 'Aucune condition cachée ni décote de vétusté est appliquée : votre vélo est indemnisé à sa valeur réelle.',
  },
  {
    number: '12',
    title: 'Assistance & Continuité',
    description: 'Jusqu’à 400€ pour louer un vélo de remplacement ou financer votre retour à domicile.',
  },
  {
    number: '13',
    title: 'Offre Foyer Multi-Vélos',
    description: 'Profitez de -30% sur chaque vélo supplémentaire au sein de votre famille.',
  },
  {
    number: '14',
    title: 'Assurez vos Équipements & Accessoires',
    description: 'Casque, textile, compteur et antivols sont également pris en charge.',
  },
];
