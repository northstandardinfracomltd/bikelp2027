import React, { useState, useEffect, useRef } from 'react';
import {
  Check,
  CreditCard,
  AlertCircle,
  ExternalLink,
  Shield,
} from 'lucide-react';
import {
  BIKE_BRANDS,
  BIKE_TYPES,
  ACCESSORIES_OPTIONS,
  EU_COUNTRIES,
  LEARN_MORE_TOPICS,
  getPricingForValue,
} from '../data/bikelpData';
import { BikelpFooter } from './BikelpFooter';

export interface BikelpFormState {
  id: string;
  horodatage: string;
  prenom: string;
  marqueVelo: string;
  typeVelo: string;
  valeurVelo: string;
  gravureEnregistrement: string;
  assurerAccessoires: string;
  listeAccessoires: string[];
  montantAccessoires: string;
  paysResidence: string;
  codePostalResidence: string;
  hasCodePromo: string;
  codePromo: string;
  formuleChoisie: 'mensuelle' | 'annuelle' | '';
  email: string;
  nom: string;
  dateNaissance: string;
  villeNaissance: string;
  paysNaissance: string;
  numeroEtVoiePostale: string;
  codePostalContrat: string;
  paysContrat: string;
  antivolCertifie: string;
  dommages3DerniersMois: string;
  refusOuResiliationAssureur: string;
  infractionPoliceJustice: string;
  accepteIPD: boolean;
  accepteConditionsAssureur: boolean;
  accepteSystemeAvertissement: boolean;
}

type StepId =
  | 'step1_prenom'
  | 'step2_marque'
  | 'step3_type'
  | 'step4_valeur'
  | 'step5_gravure'
  | 'step6_accessoires'
  | 'step7_pays'
  | 'step8_cp'
  | 'step9_promo'
  | 'step11_devis'
  | 'step12_1_savoir_plus'
  | 'step12_email'
  | 'step12_nom'
  | 'step12_dob'
  | 'step12_naissance_lieu'
  | 'step12_adresse'
  | 'step12_antivol'
  | 'step12_dommages'
  | 'step12_refus'
  | 'step12_infraction'
  | 'step12_ipd'
  | 'step12_conditions'
  | 'step12_fraude'
  | 'step12_payer';

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  stepId: StepId;
}

interface RightChatColumnProps {
  onSubmissionSynced: () => void;
}

const INITIAL_FORM_STATE = (): BikelpFormState => ({
  id: `bikelp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
  horodatage: new Date().toISOString(),
  prenom: '',
  marqueVelo: BIKE_BRANDS[0],
  typeVelo: BIKE_TYPES[0],
  valeurVelo: '2500',
  gravureEnregistrement: '',
  assurerAccessoires: '',
  listeAccessoires: [],
  montantAccessoires: '0',
  paysResidence: 'France',
  codePostalResidence: '',
  hasCodePromo: '',
  codePromo: '',
  formuleChoisie: '',
  email: '',
  nom: '',
  dateNaissance: '',
  villeNaissance: '',
  paysNaissance: 'France',
  numeroEtVoiePostale: '',
  codePostalContrat: '',
  paysContrat: 'France',
  antivolCertifie: '',
  dommages3DerniersMois: '',
  refusOuResiliationAssureur: '',
  infractionPoliceJustice: '',
  accepteIPD: false,
  accepteConditionsAssureur: false,
  accepteSystemeAvertissement: false,
});

function getMaxLegalBirthDate(): string {
  const today = new Date();
  today.setFullYear(today.getFullYear() - 18);
  return today.toISOString().split('T')[0];
}

function formatEuroNumber(val: number): string {
  return val.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export const RightChatColumn: React.FC<RightChatColumnProps> = ({
  onSubmissionSynced,
}) => {
  const [form, setForm] = useState<BikelpFormState>(INITIAL_FORM_STATE);
  const [stepHistory, setStepHistory] = useState<StepId[]>(['step1_prenom']);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const [accessoriesMode, setAccessoriesMode] = useState<'choice' | 'cloud'>('choice');
  const [promoMode, setPromoMode] = useState<'choice' | 'input'>('choice');
  const [promoError, setPromoError] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');

  const chatEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutsRef = useRef<number[]>([]);

  const currentStep = stepHistory[stepHistory.length - 1];

  const clearTypingTimeouts = () => {
    typingTimeoutsRef.current.forEach((t) => window.clearTimeout(t));
    typingTimeoutsRef.current = [];
  };

  const enqueueAgentBubbles = (bubbles: string[], stepId: StepId) => {
    clearTypingTimeouts();
    setIsTyping(true);

    bubbles.forEach((text, index) => {
      const delay = (index + 1) * 420;
      const timerId = window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `agent_${stepId}_${index}_${Date.now()}`,
            sender: 'agent',
            text,
            stepId,
          },
        ]);
        if (index === bubbles.length - 1) {
          setIsTyping(false);
        }
      }, delay);
      typingTimeoutsRef.current.push(timerId);
    });
  };

  const syncToSpreadsheet = async (
    updatedForm: BikelpFormState,
    statut: string = 'En cours'
  ) => {
    try {
      const bikeVal = parseFloat(updatedForm.valeurVelo) || 0;
      const accVal =
        updatedForm.assurerAccessoires === 'Oui'
          ? parseFloat(updatedForm.montantAccessoires) || 0
          : 0;
      const pricing = getPricingForValue(bikeVal + accVal);
      const tarifChoisi =
        updatedForm.formuleChoisie === 'mensuelle'
          ? `${pricing.monthlyPrice} €/mois`
          : updatedForm.formuleChoisie === 'annuelle'
          ? `${pricing.annualPrice} €/an`
          : '';

      await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: updatedForm.id,
          horodatage: updatedForm.horodatage,
          marqueVelo: updatedForm.marqueVelo,
          typeVelo: updatedForm.typeVelo,
          valeurVelo: updatedForm.valeurVelo,
          gravureEnregistrement: updatedForm.gravureEnregistrement,
          assurerAccessoires: updatedForm.assurerAccessoires,
          listeAccessoires:
            updatedForm.assurerAccessoires === 'Oui'
              ? updatedForm.listeAccessoires.join(', ')
              : 'Aucun',
          montantAccessoires:
            updatedForm.assurerAccessoires === 'Oui'
              ? updatedForm.montantAccessoires || '0'
              : '0',
          paysResidence: updatedForm.paysResidence,
          codePostalResidence: updatedForm.codePostalResidence,
          codePromo: updatedForm.codePromo || '',
          email: updatedForm.email,
          prenom: updatedForm.prenom,
          nom: updatedForm.nom,
          dateNaissance: updatedForm.dateNaissance,
          villeNaissance: updatedForm.villeNaissance,
          paysNaissance: updatedForm.paysNaissance,
          numeroEtVoiePostale: updatedForm.numeroEtVoiePostale,
          codePostalContrat:
            updatedForm.codePostalContrat || updatedForm.codePostalResidence,
          antivolCertifie: updatedForm.antivolCertifie,
          dommages3DerniersMois: updatedForm.dommages3DerniersMois,
          refusOuResiliationAssureur: updatedForm.refusOuResiliationAssureur,
          infractionPoliceJustice: updatedForm.infractionPoliceJustice,
          formuleChoisie: updatedForm.formuleChoisie,
          tarifChoisi,
          statut,
        }),
      });
      onSubmissionSynced();
    } catch (e) {
      console.error('Failed to sync submission:', e);
    }
  };

  useEffect(() => {
    setMessages([]);
    enqueueAgentBubbles(
      [
        'Bonjour, je suis l’agent virtuel Bikelp, je suis en capacité de pouvoir vous fournir un devis sur votre assurance vélo personnalisée et de procéder à la souscription si vous le souhaitez.',
        'Pour commencer, quel est votre prénom ?',
      ],
      'step1_prenom'
    );
    return () => clearTypingTimeouts();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, accessoriesMode, promoMode, promoError]);

  const getAgentMessagesForStep = (
    step: StepId,
    state: BikelpFormState
  ): string[] => {
    const userName = state.prenom.trim() || 'Visiteur';
    const bikeBrand = state.marqueVelo || 'vélo';
    const bikeVal = parseFloat(state.valeurVelo) || 0;
    const accVal =
      state.assurerAccessoires === 'Oui'
        ? parseFloat(state.montantAccessoires) || 0
        : 0;
    const totalVal = bikeVal + accVal;
    const pricing = getPricingForValue(totalVal);
    const chosenAmount =
      state.formuleChoisie === 'annuelle'
        ? pricing.annualPrice
        : pricing.monthlyPrice;

    switch (step) {
      case 'step1_prenom':
        return [
          'Bonjour, je suis l’agent virtuel Bikelp, je suis en capacité de pouvoir vous fournir un devis sur votre assurance vélo personnalisée et de procéder à la souscription si vous le souhaitez.',
          'Pour commencer, quel est votre prénom ?',
        ];
      case 'step2_marque':
        return [`${userName}, quelle est la marque de votre vélo?`];
      case 'step3_type':
        return ['Et, quel est le type/pratique de vélo ?'];
      case 'step4_valeur':
        return [
          `Super ${userName}! Et quelle est la valeur à assurer (€) pour votre ${bikeBrand} ?`,
        ];
      case 'step5_gravure':
        return [
          'D’accord, et votre vélo dispose t-il d’une gravure et/ou d’un numéro d’enregistrement dans le pays d’achat ?',
        ];
      case 'step6_accessoires':
        return [
          `OK. ${userName}, souhaitez-vous aussi assurer vos accessoires et vêtements de vélo ?`,
        ];
      case 'step7_pays':
        return [`${userName}, quel est votre pays de résidence ?`];
      case 'step8_cp':
        return [
          'D’accord, et quel est le code postal de votre ville de résidence ?',
        ];
      case 'step9_promo':
        return [
          'Parfait! Nous avons presque terminé. Avez-vous un code promo ou partenaire pour votre tarif ?',
        ];
      case 'step11_devis':
        return [
          `${userName}, pour assurer votre ${bikeBrand} pour tous les risques de vol, dommages et dégâts accidentels, et pour toutes les pratiques (travail, loisir, compétition, …), pour une valeur totale de ${formatEuroNumber(
            totalVal
          )}€ à partir d’aujourd’hui, voici le tarif que nous pouvons proposer. En souscription mensuelle, ${
            pricing.monthlyPrice
          }€ (par mois, taxes et frais inclus) ou en souscription annuelle, ${
            pricing.annualPrice
          }€ (par an, taxes et frais inclus). On procède à la souscription ${userName} ?`,
        ];
      case 'step12_1_savoir_plus':
        return [`Bien-sûr! Que souhaitez-vous savoir ${userName} ?`];
      case 'step12_email':
        return [
          `Super ${userName}! J’ai besoin de quelques informations pour formaliser votre contrat d’assurance. Pourriez-vous renseigner votre email. Cet email notamment utilisée pour communiquer avec vous et vous donner accès sans mot de passe à votre compte Bikelp.`,
        ];
      case 'step12_nom':
        return [`${userName}, quel est votre nom de famille ?`];
      case 'step12_dob':
        return ['Pourriez-vous m’indiquer votre date de naissance ?'];
      case 'step12_naissance_lieu':
        return ['J’ai aussi besoin de votre ville et pays de naissance.'];
      case 'step12_adresse':
        return ['À quelle adresse postale en Europe devons-nous lier le contrat ?'];
      case 'step12_antivol':
        return [
          `Nous sommes prêts ${userName}. Conformément à la réglementation européenne sur les assurances, nous vous informons qu’après avoir souscrit une assurance chez Bikelp, nous vous demandons de télécharger photos et documents relatifs à votre vélo et antivol dans votre compte client. Nous vous conseillons de faire cela au plus vite afin de démontrer la preuve d'achat. Sans cela, nous pourrions être dans l'impossibilité de procéder à votre indemnisation. En tant que demandeur(-euse) d’assurance, vous êtes tenu(e) de répondre aux questions posées de la manière la plus complète possible. Elles valent également pour les faits et les circonstances liés à la personne que vous souhaitez assurer. Dans les réponses aux questions, seules vos connaissances, et celles de la personne assurée, sont décisives.`,
          'Disposez-vous d’un antivol ART2, Sold Secure sILVER, FUB ou supérieur ?',
        ];
      case 'step12_dommages':
        return [
          'Avez-vous subi des dommages au niveau de votre vélo au cours des trois derniers mois ?',
        ];
      case 'step12_refus':
        return ['Un assureur a-t-il déjà refusé ou résilié votre assurance ?'];
      case 'step12_infraction':
        return [
          'Avez-vous déjà commis une infraction qui vous a mené à avoir des contacts avec la police ou à être condamné par la justice ?',
        ];
      case 'step12_ipd':
        return [
          'En continuant, vous acceptez les Conditions de la police & résumé de la police (IPD).',
        ];
      case 'step12_conditions':
        return ['En continuant, vous acceptez les Conditions de l’Assureur.'];
      case 'step12_fraude':
        return [
          'Vous comprenez que, les données sont enregistrées dans des systèmes d’avertissement internes et externes afin d’assurer une politique d’acceptation et une politique de risque responsables et d’éviter les fraudes.',
        ];
      case 'step12_payer':
        return [
          `Vous recevrez par email à l’issue du paiement un email résumant votre contrat d’assurance et votre accès à votre espace assuré. Cliquez sur le bouton ci-dessous pour procéder à l’enregistrement d’une méthode de paiement et au règlement aujourd’hui d’un montant de ${chosenAmount}€. Votre contrat d’assurance début dès la réception de votre paiement.`,
        ];
    }
  };

  const advanceToStep = (
    userResponseText: string,
    nextStep: StepId,
    updatedForm: BikelpFormState,
    syncStatus?: string
  ) => {
    setValidationError('');
    setPromoError('');

    setMessages((prev) => [
      ...prev,
      {
        id: `user_${currentStep}_${Date.now()}`,
        sender: 'user',
        text: userResponseText,
        stepId: currentStep,
      },
    ]);

    setStepHistory((prev) => [...prev, nextStep]);
    const agentBubbles = getAgentMessagesForStep(nextStep, updatedForm);
    enqueueAgentBubbles(agentBubbles, nextStep);

    if (syncStatus) {
      syncToSpreadsheet(updatedForm, syncStatus);
    }
  };

  const handleGoBack = () => {
    if (stepHistory.length <= 1) return;
    clearTypingTimeouts();
    setIsTyping(false);
    setValidationError('');
    setPromoError('');

    const newHistory = stepHistory.slice(0, -1);
    const targetStep = newHistory[newHistory.length - 1];
    const removedStep = stepHistory[stepHistory.length - 1];

    if (targetStep === 'step6_accessoires') {
      setAccessoriesMode('choice');
    }
    if (targetStep === 'step9_promo') {
      setPromoMode('choice');
    }

    setMessages((prev) =>
      prev.filter(
        (m) =>
          m.stepId !== removedStep &&
          !(m.stepId === targetStep && m.sender === 'user')
      )
    );
    setStepHistory(newHistory);
  };

  const handleRestart = () => {
    clearTypingTimeouts();
    const fresh = INITIAL_FORM_STATE();
    setForm(fresh);
    setAccessoriesMode('choice');
    setPromoMode('choice');
    setPromoError('');
    setValidationError('');
    setStepHistory(['step1_prenom']);
    setMessages([]);
    enqueueAgentBubbles(
      getAgentMessagesForStep('step1_prenom', fresh),
      'step1_prenom'
    );
  };

  const handleLearnMoreTopic = (label: string, bubbles: string[]) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user_faq_${Date.now()}`,
        sender: 'user',
        text: label,
        stepId: 'step12_1_savoir_plus',
      },
    ]);
    enqueueAgentBubbles(bubbles, 'step12_1_savoir_plus');
  };

  const bikeValNum = parseFloat(form.valeurVelo) || 0;
  const accValNum =
    form.assurerAccessoires === 'Oui'
      ? parseFloat(form.montantAccessoires) || 0
      : 0;
  const totalInsuredValue = bikeValNum + accValNum;
  const currentPricing = getPricingForValue(totalInsuredValue);
  const paymentUrl =
    form.formuleChoisie === 'annuelle'
      ? currentPricing.annualLink
      : currentPricing.monthlyLink;
  const paymentPrice =
    form.formuleChoisie === 'annuelle'
      ? currentPricing.annualPrice
      : currentPricing.monthlyPrice;

  const toggleAccessory = (item: string) => {
    setForm((prev) => {
      const exists = prev.listeAccessoires.includes(item);
      const nextList = exists
        ? prev.listeAccessoires.filter((i) => i !== item)
        : [...prev.listeAccessoires, item];
      return { ...prev, listeAccessoires: nextList };
    });
  };

  return (
    <div className="h-full w-full px-4 sm:px-8 lg:pl-9 lg:pr-4 pt-1 pb-6 flex flex-col overflow-y-auto lg:overflow-hidden custom-scroll">
      <div className="squircle-xl min-h-[72vh] lg:min-h-0 flex-1 flex flex-col bg-white text-[#001538] shadow-2xl overflow-hidden shrink-0">
        {/* Sticky Top Header of Chat Box */}
        <div className="shrink-0 px-6 sm:px-7 py-5 bg-white border-b border-[#001538]/8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[18px] sm:text-xl font-bold text-[#001538] truncate">
            Devis et souscription à l’assurance.
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            {stepHistory.length > 1 && (
              <button
                type="button"
                onClick={handleGoBack}
                className="squircle-xs px-3.5 py-2 text-[16px] font-semibold bg-[#F3F6FA] hover:bg-[#EAF1FB] text-[#001538] transition-colors cursor-pointer whitespace-nowrap"
                title="Revenir à l'étape précédente"
              >
                Retour
              </button>
            )}
            {stepHistory.length > 1 && (
              <button
                type="button"
                onClick={handleRestart}
                className="squircle-xs px-3.5 py-2 text-[16px] font-semibold bg-[#F3F6FA] hover:bg-[#FFF4F6] text-[#001538] hover:text-[#E4002B] transition-colors cursor-pointer whitespace-nowrap"
                title="Recommencer depuis le début"
              >
                Recommencer
              </button>
            )}
          </div>
        </div>

        {/* Chat Conversation Stream */}
        <div className="flex-1 overflow-y-auto custom-scroll px-4 sm:px-7 py-6 space-y-4 bg-white">
          {messages.map((msg) => {
            const isAgent = msg.sender === 'agent';
            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2.5 ${
                  isAgent ? 'justify-start' : 'justify-end'
                }`}
              >
                {isAgent && (
                  <div className="squircle-xs w-8 h-8 bg-[#001538] text-[#49DB97] flex items-center justify-center text-[16px] font-bold shrink-0 mb-0.5">
                    B
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] px-5 py-3.5 text-[16px] sm:text-[17px] leading-relaxed ${
                    isAgent
                      ? 'squircle-bubble-agent bg-[#F3F6FA] text-[#001538]'
                      : 'squircle-bubble-user bg-[#769EFF] text-[#001538] font-semibold'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {/* Typing indicator (without border) */}
          {isTyping && (
            <div className="flex items-end gap-2.5 justify-start">
              <div className="squircle-xs w-8 h-8 bg-[#001538] text-[#49DB97] flex items-center justify-center text-[16px] font-bold shrink-0 mb-0.5">
                B
              </div>
              <div className="squircle-bubble-agent bg-[#F3F6FA] px-5 py-4 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#769EFF] typing-dot-1" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#49DB97] typing-dot-2" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#769EFF] typing-dot-3" />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Sticky Bottom Visitor Response Zone: no top divider, no outer background, floating inner 'Votre réponse' div without border */}
        <div className="shrink-0 sticky bottom-0 bg-transparent px-4 sm:px-6 pb-4 sm:pb-6 pt-2">
          {validationError && (
            <div className="squircle-xs mb-3 px-4 py-2.5 bg-[#FFF4F6] text-[#E4002B] text-[16px] font-medium flex items-center gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="squircle-lg w-full overflow-hidden bg-[#F3F6FA] p-4 sm:p-5 space-y-3.5 shadow-sm">
            {/* Top Bar inside floating input dock */}
            <div className="flex items-center justify-between gap-2 text-[16px] text-[#001538]/65">
              <span className="font-semibold text-[#001538]">
                Votre réponse
              </span>
              {stepHistory.length > 1 && (
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="hidden sm:inline-block squircle-xs text-[16px] font-semibold text-[#0046B8] hover:underline cursor-pointer"
                >
                  Retour à l’étape précédente
                </button>
              )}
            </div>

            {/* STEP 1: Prénom */}
            {currentStep === 'step1_prenom' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const clean = form.prenom.trim();
                  if (!clean) {
                    setValidationError('Veuillez entrer votre prénom pour continuer.');
                    return;
                  }
                  const nextForm = { ...form, prenom: clean };
                  setForm(nextForm);
                  advanceToStep(clean, 'step2_marque', nextForm);
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <input
                  type="text"
                  autoFocus
                  value={form.prenom}
                  onChange={(e) => setForm({ ...form, prenom: e.target.value })}
                  placeholder="Entrez votre prénom..."
                  className="squircle-sm flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] placeholder-[#001538]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] disabled:opacity-50 text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Envoyer
                </button>
              </form>
            )}

            {/* STEP 2: Marque du vélo (filter field removed, arrow-down hidden) */}
            {currentStep === 'step2_marque' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!form.marqueVelo) return;
                  advanceToStep(form.marqueVelo, 'step3_type', form);
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <select
                  value={form.marqueVelo}
                  onChange={(e) =>
                    setForm({ ...form, marqueVelo: e.target.value })
                  }
                  className="squircle-sm appearance-none flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] font-medium text-[#001538] focus:outline-none cursor-pointer"
                >
                  {BIKE_BRANDS.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 3: Type / pratique de vélo (arrow-down hidden) */}
            {currentStep === 'step3_type' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!form.typeVelo) return;
                  advanceToStep(form.typeVelo, 'step4_valeur', form);
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <select
                  value={form.typeVelo}
                  onChange={(e) => setForm({ ...form, typeVelo: e.target.value })}
                  className="squircle-sm appearance-none flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] font-medium text-[#001538] focus:outline-none cursor-pointer"
                >
                  {BIKE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 4: Valeur du vélo (500 à 15000 €) */}
            {currentStep === 'step4_valeur' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = parseFloat(form.valeurVelo);
                  if (isNaN(val) || val < 500 || val > 15000) {
                    setValidationError(
                      'La valeur du vélo à assurer doit être comprise entre 500 € et 15 000 €.'
                    );
                    return;
                  }
                  advanceToStep(`${val} €`, 'step5_gravure', form);
                }}
                className="space-y-2 w-full min-w-0"
              >
                <div className="flex items-center gap-2.5 w-full min-w-0">
                  <div className="relative flex-1 min-w-0">
                    <input
                      type="number"
                      min={500}
                      max={15000}
                      step={1}
                      required
                      value={form.valeurVelo}
                      onChange={(e) =>
                        setForm({ ...form, valeurVelo: e.target.value })
                      }
                      placeholder="Entre 500 et 15000"
                      className="squircle-sm w-full min-w-0 bg-white pl-4 pr-10 py-3 text-[16px] sm:text-[18px] font-semibold text-[#001538] focus:outline-none tabular-nums"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[16px] sm:text-[18px] font-bold text-[#001538]/50">
                      €
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={isTyping}
                    className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Valider
                  </button>
                </div>
              </form>
            )}

            {/* STEP 5: Gravure / numéro d'enregistrement */}
            {currentStep === 'step5_gravure' && (
              <div className="grid grid-cols-2 gap-3">
                {(['Oui', 'Non'] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm = { ...form, gravureEnregistrement: choice };
                      setForm(nextForm);
                      setAccessoriesMode('choice');
                      advanceToStep(choice, 'step6_accessoires', nextForm);
                    }}
                    className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            {/* STEP 6: Accessoires & vêtements + Nuage de bulles */}
            {currentStep === 'step6_accessoires' && (
              <div className="space-y-3">
                {accessoriesMode === 'choice' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={isTyping}
                      onClick={() => {
                        setForm({ ...form, assurerAccessoires: 'Oui' });
                        setAccessoriesMode('cloud');
                      }}
                      className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                    >
                      Oui
                    </button>
                    <button
                      type="button"
                      disabled={isTyping}
                      onClick={() => {
                        const nextForm = {
                          ...form,
                          assurerAccessoires: 'Non',
                          listeAccessoires: [],
                          montantAccessoires: '0',
                        };
                        setForm(nextForm);
                        advanceToStep('Non', 'step7_pays', nextForm);
                      }}
                      className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                    >
                      Non
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[16px] font-semibold text-[#001538]">
                        Sélectionnez vos accessoires ({form.listeAccessoires.length}) :
                      </span>
                      <button
                        type="button"
                        onClick={() => setAccessoriesMode('choice')}
                        className="text-[16px] text-[#0046B8] hover:underline cursor-pointer"
                      >
                        Changer Oui/Non
                      </button>
                    </div>

                    {/* Nuage de bulles de buttons */}
                    <div className="max-h-44 overflow-y-auto custom-scroll flex flex-wrap gap-2 p-2.5 bg-white squircle-sm">
                      {ACCESSORIES_OPTIONS.map((item) => {
                        const selected = form.listeAccessoires.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleAccessory(item)}
                            className={`squircle-xs px-3.5 py-2 text-[16px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                              selected
                                ? 'bg-[#769EFF] text-[#001538] font-semibold'
                                : 'bg-[#F3F6FA] hover:bg-[#EAF1FB] text-[#001538]'
                            }`}
                          >
                            {selected && <Check className="w-4 h-4 shrink-0" />}
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Montant total de la valeur des objets (€) */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1 w-full min-w-0">
                      <div className="flex-1 min-w-0 flex items-center gap-2 bg-white px-4 py-2.5 squircle-sm">
                        <label className="text-[16px] text-[#001538]/75 whitespace-nowrap">
                          Valeur totale (€) :
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={10000}
                          value={form.montantAccessoires}
                          onChange={(e) =>
                            setForm({ ...form, montantAccessoires: e.target.value })
                          }
                          className="w-full min-w-0 text-[16px] sm:text-[18px] font-semibold text-[#001538] focus:outline-none tabular-nums"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (form.listeAccessoires.length === 0) {
                            setValidationError(
                              'Veuillez sélectionner au moins un accessoire ou choisir Non.'
                            );
                            return;
                          }
                          const accVal = parseFloat(form.montantAccessoires) || 0;
                          const summary = `Oui (${form.listeAccessoires.join(', ')}) — Valeur: ${accVal} €`;
                          advanceToStep(summary, 'step7_pays', form);
                        }}
                        className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                      >
                        Valider
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 7: Pays de résidence (arrow-down hidden) */}
            {currentStep === 'step7_pays' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const nextForm = {
                    ...form,
                    paysContrat: form.paysResidence,
                  };
                  setForm(nextForm);
                  advanceToStep(form.paysResidence, 'step8_cp', nextForm);
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <select
                  value={form.paysResidence}
                  onChange={(e) =>
                    setForm({ ...form, paysResidence: e.target.value })
                  }
                  className="squircle-sm appearance-none flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] font-medium text-[#001538] focus:outline-none cursor-pointer"
                >
                  {EU_COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 8: Code postal (max 8 caractères) */}
            {currentStep === 'step8_cp' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const cleanCp = form.codePostalResidence.trim();
                  if (!cleanCp) {
                    setValidationError('Veuillez renseigner votre code postal.');
                    return;
                  }
                  if (cleanCp.length > 8) {
                    setValidationError(
                      'Le code postal ne doit pas dépasser 8 caractères.'
                    );
                    return;
                  }
                  const nextForm = {
                    ...form,
                    codePostalResidence: cleanCp,
                    codePostalContrat: cleanCp,
                  };
                  setForm(nextForm);
                  setPromoMode('choice');
                  advanceToStep(cleanCp, 'step9_promo', nextForm);
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <input
                  type="text"
                  maxLength={8}
                  autoFocus
                  value={form.codePostalResidence}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      codePostalResidence: e.target.value.slice(0, 8),
                    })
                  }
                  placeholder="Code postal (max 8 caractères)..."
                  className="squircle-sm flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 9: Code promo ou partenaire */}
            {currentStep === 'step9_promo' && (
              <div className="space-y-3">
                {promoMode === 'choice' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={isTyping}
                      onClick={() => {
                        setForm({ ...form, hasCodePromo: 'Oui' });
                        setPromoMode('input');
                      }}
                      className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                    >
                      Oui
                    </button>
                    <button
                      type="button"
                      disabled={isTyping}
                      onClick={() => {
                        const nextForm = {
                          ...form,
                          hasCodePromo: 'Non',
                          codePromo: '',
                        };
                        setForm(nextForm);
                        advanceToStep(
                          'Non',
                          'step11_devis',
                          nextForm,
                          'Devis calculé'
                        );
                      }}
                      className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                    >
                      Non
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!form.codePromo.trim()) {
                          setPromoError('Veuillez saisir un code promo.');
                          return;
                        }
                        setPromoError(
                          `Le code promo « ${form.codePromo.trim()} » est invalide ou arrivé à expiration.`
                        );
                      }}
                      className="flex items-center gap-2 w-full min-w-0"
                    >
                      <input
                        type="text"
                        autoFocus
                        value={form.codePromo}
                        onChange={(e) => {
                          setForm({ ...form, codePromo: e.target.value });
                          setPromoError('');
                        }}
                        placeholder="Entrez votre code promo ou partenaire..."
                        className="squircle-sm flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold transition-colors cursor-pointer shrink-0"
                      >
                        Valider
                      </button>
                    </form>

                    {promoError && (
                      <div className="squircle-xs bg-[#FFF4F6] p-3.5 text-[16px] text-[#E4002B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2 font-medium">
                          <AlertCircle className="w-5 h-5 shrink-0" />
                          <span>{promoError}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            advanceToStep(
                              `Code saisi : ${form.codePromo.trim()} (Invalide — Continuer sans remise)`,
                              'step11_devis',
                              form,
                              'Devis calculé'
                            );
                          }}
                          className="squircle-xs bg-[#001538] text-white px-4 py-2 text-[16px] font-semibold hover:bg-[#002255] shrink-0 cursor-pointer"
                        >
                          Continuer
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* STEP 11: Devis & Choix de souscription */}
            {currentStep === 'step11_devis' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => {
                    const nextForm: BikelpFormState = {
                      ...form,
                      formuleChoisie: 'mensuelle',
                    };
                    setForm(nextForm);
                    advanceToStep(
                      `Souscription mensuelle (${currentPricing.monthlyPrice} €/mois)`,
                      'step12_email',
                      nextForm,
                      'Souscription mensuelle démarrée'
                    );
                  }}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white font-semibold py-3.5 px-4 text-[16px] sm:text-[17px] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Souscription mensuelle</span>
                  <span className="text-[#49DB97] font-bold tabular-nums">
                    {currentPricing.monthlyPrice} €/mois
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => {
                    const nextForm: BikelpFormState = {
                      ...form,
                      formuleChoisie: 'annuelle',
                    };
                    setForm(nextForm);
                    advanceToStep(
                      `Souscription annuelle (${currentPricing.annualPrice} €/an)`,
                      'step12_email',
                      nextForm,
                      'Souscription annuelle démarrée'
                    );
                  }}
                  className="squircle-sm bg-[#769EFF] hover:bg-[#618cf5] text-[#001538] font-bold py-3.5 px-4 text-[16px] sm:text-[17px] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Souscription annuelle</span>
                  <span className="text-[#001538] font-bold tabular-nums">
                    {currentPricing.annualPrice} €/an
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => {
                    advanceToStep(
                      'En savoir plus',
                      'step12_1_savoir_plus',
                      form
                    );
                  }}
                  className="squircle-sm bg-white hover:bg-[#EAF1FB] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[17px] flex items-center justify-center transition-colors cursor-pointer"
                >
                  En savoir plus
                </button>

                <button
                  type="button"
                  disabled={isTyping}
                  onClick={handleRestart}
                  className="squircle-sm bg-white hover:bg-[#FFF4F6] text-[#E4002B] font-semibold py-3 px-4 text-[16px] sm:text-[17px] flex items-center justify-center transition-colors cursor-pointer"
                >
                  Recommencer
                </button>
              </div>
            )}

            {/* STEP 12.1: En savoir plus */}
            {currentStep === 'step12_1_savoir_plus' && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 max-h-44 overflow-y-auto custom-scroll p-1">
                  {LEARN_MORE_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() =>
                        handleLearnMoreTopic(topic.label, topic.bubbles)
                      }
                      className="squircle-xs bg-white hover:bg-[#769EFF] text-[#001538] text-[16px] font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm: BikelpFormState = {
                        ...form,
                        formuleChoisie: 'mensuelle',
                      };
                      setForm(nextForm);
                      advanceToStep(
                        `Souscription mensuelle (${currentPricing.monthlyPrice} €/mois)`,
                        'step12_email',
                        nextForm,
                        'Souscription mensuelle démarrée'
                      );
                    }}
                    className="squircle-xs bg-[#001538] hover:bg-[#002255] text-white text-[16px] font-semibold py-3 px-3 cursor-pointer"
                  >
                    Souscription mensuelle ({currentPricing.monthlyPrice}€)
                  </button>
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm: BikelpFormState = {
                        ...form,
                        formuleChoisie: 'annuelle',
                      };
                      setForm(nextForm);
                      advanceToStep(
                        `Souscription annuelle (${currentPricing.annualPrice} €/an)`,
                        'step12_email',
                        nextForm,
                        'Souscription annuelle démarrée'
                      );
                    }}
                    className="squircle-xs bg-[#769EFF] hover:bg-[#618cf5] text-[#001538] text-[16px] font-bold py-3 px-3 cursor-pointer"
                  >
                    Souscription annuelle ({currentPricing.annualPrice}€)
                  </button>
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={handleRestart}
                    className="squircle-xs bg-white hover:bg-[#FFF4F6] text-[#E4002B] text-[16px] font-semibold py-3 px-3 cursor-pointer"
                  >
                    Recommencer
                  </button>
                </div>
              </div>
            )}

            {/* STEP 12a: Email */}
            {currentStep === 'step12_email' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const cleanEmail = form.email.trim();
                  if (!cleanEmail || !cleanEmail.includes('@')) {
                    setValidationError('Veuillez entrer une adresse email valide.');
                    return;
                  }
                  const nextForm = { ...form, email: cleanEmail };
                  setForm(nextForm);
                  advanceToStep(cleanEmail, 'step12_nom', nextForm, 'Email renseigné');
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <input
                  type="email"
                  required
                  autoFocus
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="votre.email@exemple.com"
                  className="squircle-sm flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 12b: Nom de famille */}
            {currentStep === 'step12_nom' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const cleanNom = form.nom.trim();
                  if (!cleanNom) {
                    setValidationError('Veuillez renseigner votre nom de famille.');
                    return;
                  }
                  const nextForm = { ...form, nom: cleanNom };
                  setForm(nextForm);
                  advanceToStep(cleanNom, 'step12_dob', nextForm);
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <input
                  type="text"
                  required
                  autoFocus
                  value={form.nom}
                  onChange={(e) => setForm({ ...form, nom: e.target.value })}
                  placeholder="Entrez votre nom de famille..."
                  className="squircle-sm flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 12c: Date de naissance (min 18 ans légal) */}
            {currentStep === 'step12_dob' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!form.dateNaissance) {
                    setValidationError('Veuillez sélectionner votre date de naissance.');
                    return;
                  }
                  const maxDate = getMaxLegalBirthDate();
                  if (form.dateNaissance > maxDate) {
                    setValidationError(
                      'Vous devez avoir au moins 18 ans (âge légal) pour souscrire un contrat d’assurance.'
                    );
                    return;
                  }
                  advanceToStep(
                    form.dateNaissance,
                    'step12_naissance_lieu',
                    form
                  );
                }}
                className="flex items-center gap-2.5 w-full min-w-0"
              >
                <input
                  type="date"
                  required
                  max={getMaxLegalBirthDate()}
                  value={form.dateNaissance}
                  onChange={(e) =>
                    setForm({ ...form, dateNaissance: e.target.value })
                  }
                  className="squircle-sm flex-1 min-w-0 bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-5 py-3 text-[16px] sm:text-[18px] font-semibold cursor-pointer shrink-0"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 12d: Ville et pays de naissance */}
            {currentStep === 'step12_naissance_lieu' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const ville = form.villeNaissance.trim();
                  const pays = form.paysNaissance.trim();
                  if (!ville || !pays) {
                    setValidationError(
                      'Veuillez renseigner votre ville et votre pays de naissance.'
                    );
                    return;
                  }
                  const nextForm = {
                    ...form,
                    villeNaissance: ville,
                    paysNaissance: pays,
                  };
                  setForm(nextForm);
                  advanceToStep(
                    `${ville}, ${pays}`,
                    'step12_adresse',
                    nextForm
                  );
                }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
              >
                <input
                  type="text"
                  required
                  autoFocus
                  value={form.villeNaissance}
                  onChange={(e) =>
                    setForm({ ...form, villeNaissance: e.target.value })
                  }
                  placeholder="Ville de naissance"
                  className="squircle-sm bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={form.paysNaissance}
                  onChange={(e) =>
                    setForm({ ...form, paysNaissance: e.target.value })
                  }
                  placeholder="Pays de naissance"
                  className="squircle-sm bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-4 py-3 text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                >
                  Valider
                </button>
              </form>
            )}

            {/* STEP 12e: Adresse postale en Europe */}
            {currentStep === 'step12_adresse' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const voie = form.numeroEtVoiePostale.trim();
                  const cp = form.codePostalContrat.trim();
                  const pays = form.paysContrat.trim();
                  if (!voie || !cp || !pays) {
                    setValidationError(
                      'Veuillez compléter les trois champs de votre adresse postale.'
                    );
                    return;
                  }
                  const nextForm = {
                    ...form,
                    numeroEtVoiePostale: voie,
                    codePostalContrat: cp,
                    paysContrat: pays,
                  };
                  setForm(nextForm);
                  advanceToStep(
                    `${voie}, ${cp} ${pays}`,
                    'step12_antivol',
                    nextForm,
                    'Coordonnées complétées'
                  );
                }}
                className="space-y-2.5"
              >
                <input
                  type="text"
                  required
                  autoFocus
                  value={form.numeroEtVoiePostale}
                  onChange={(e) =>
                    setForm({ ...form, numeroEtVoiePostale: e.target.value })
                  }
                  placeholder="Numéro et voie postale (ex: 14 Rue de Rivoli)"
                  className="squircle-sm w-full bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    maxLength={8}
                    value={form.codePostalContrat}
                    onChange={(e) =>
                      setForm({ ...form, codePostalContrat: e.target.value })
                    }
                    placeholder="Code postal"
                    className="squircle-sm bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={form.paysContrat}
                    onChange={(e) =>
                      setForm({ ...form, paysContrat: e.target.value })
                    }
                    placeholder="Pays"
                    className="squircle-sm bg-white px-4 py-3 text-[16px] sm:text-[18px] text-[#001538] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isTyping}
                    className="squircle-sm bg-[#001538] hover:bg-[#002255] text-white px-4 py-3 text-[16px] sm:text-[18px] font-semibold cursor-pointer"
                  >
                    Valider
                  </button>
                </div>
              </form>
            )}

            {/* STEP 12f: Antivol ART2, Sold Secure Silver, FUB ou supérieur */}
            {currentStep === 'step12_antivol' && (
              <div className="grid grid-cols-2 gap-3">
                {(['Oui', 'Non'] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm = { ...form, antivolCertifie: choice };
                      setForm(nextForm);
                      advanceToStep(choice, 'step12_dommages', nextForm);
                    }}
                    className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            {/* STEP 12g: Dommages au cours des 3 derniers mois */}
            {currentStep === 'step12_dommages' && (
              <div className="grid grid-cols-2 gap-3">
                {(['Oui', 'Non'] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm = { ...form, dommages3DerniersMois: choice };
                      setForm(nextForm);
                      advanceToStep(choice, 'step12_refus', nextForm);
                    }}
                    className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            {/* STEP 12h: Refus ou résiliation assureur */}
            {currentStep === 'step12_refus' && (
              <div className="grid grid-cols-2 gap-3">
                {(['Oui', 'Non'] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm = {
                        ...form,
                        refusOuResiliationAssureur: choice,
                      };
                      setForm(nextForm);
                      advanceToStep(choice, 'step12_infraction', nextForm);
                    }}
                    className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            {/* STEP 12i: Infraction / police / justice */}
            {currentStep === 'step12_infraction' && (
              <div className="grid grid-cols-2 gap-3">
                {(['Oui', 'Non'] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={isTyping}
                    onClick={() => {
                      const nextForm = {
                        ...form,
                        infractionPoliceJustice: choice,
                      };
                      setForm(nextForm);
                      advanceToStep(
                        choice,
                        'step12_ipd',
                        nextForm,
                        'Déclarations validées'
                      );
                    }}
                    className="squircle-sm bg-white hover:bg-[#769EFF] text-[#001538] font-semibold py-3 px-4 text-[16px] sm:text-[18px] transition-colors cursor-pointer"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            {/* STEP 12j: Acceptation Conditions de la police & résumé (IPD) */}
            {currentStep === 'step12_ipd' && (
              <button
                type="button"
                disabled={isTyping}
                onClick={() => {
                  const nextForm = { ...form, accepteIPD: true };
                  setForm(nextForm);
                  advanceToStep(
                    'Oui, j’ai lu et j’accepte',
                    'step12_conditions',
                    nextForm
                  );
                }}
                className="squircle-sm w-full bg-[#769EFF] hover:bg-[#618cf5] text-[#001538] font-bold py-3.5 px-5 text-[16px] sm:text-[18px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Oui, j’ai lu et j’accepte</span>
              </button>
            )}

            {/* STEP 12k: Acceptation Conditions de l'Assureur */}
            {currentStep === 'step12_conditions' && (
              <button
                type="button"
                disabled={isTyping}
                onClick={() => {
                  const nextForm = { ...form, accepteConditionsAssureur: true };
                  setForm(nextForm);
                  advanceToStep(
                    'Oui, j’ai lu et j’accepte',
                    'step12_fraude',
                    nextForm
                  );
                }}
                className="squircle-sm w-full bg-[#769EFF] hover:bg-[#618cf5] text-[#001538] font-bold py-3.5 px-5 text-[16px] sm:text-[18px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Oui, j’ai lu et j’accepte</span>
              </button>
            )}

            {/* STEP 12l: Acceptation Systèmes d'avertissement */}
            {currentStep === 'step12_fraude' && (
              <button
                type="button"
                disabled={isTyping}
                onClick={() => {
                  const nextForm = {
                    ...form,
                    accepteSystemeAvertissement: true,
                  };
                  setForm(nextForm);
                  advanceToStep(
                    'Oui, continuer',
                    'step12_payer',
                    nextForm,
                    'Prêt au paiement'
                  );
                }}
                className="squircle-sm w-full bg-[#001538] hover:bg-[#002255] text-white font-semibold py-3.5 px-5 text-[16px] sm:text-[18px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Shield className="w-5 h-5 text-[#769EFF]" />
                <span>Oui, continuer</span>
              </button>
            )}

            {/* STEP 12m: Button « Payer » with exact dynamic payment URL */}
            {currentStep === 'step12_payer' && (
              <div className="space-y-2.5">
                <a
                  href={paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    syncToSpreadsheet(form, 'Redirigé vers paiement');
                  }}
                  className="squircle-sm w-full bg-[#49DB97] hover:bg-[#3bca87] text-[#001538] font-bold py-4 px-6 text-[16px] sm:text-[18px] flex items-center justify-center gap-2.5 shadow-md transition-colors cursor-pointer"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Payer ({paymentPrice} €)</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </a>
              </div>
            )}

            {/* Mobile full-width "Retour à l'étape précédente" button below the input field */}
            {stepHistory.length > 1 && (
              <button
                type="button"
                onClick={handleGoBack}
                className="sm:hidden squircle-sm w-full bg-white hover:bg-[#EAF1FB] text-[#001538] font-semibold py-2.5 px-4 text-[16px] text-center transition-colors cursor-pointer"
              >
                Retour à l’étape précédente
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile-only Footer duplicated under the Devis / Chat view so both Devis and Infos tabs have the footer at the bottom on mobile */}
      <div className="lg:hidden mt-6 shrink-0">
        <BikelpFooter />
      </div>
    </div>
  );
};
