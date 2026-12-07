/* The EXTIND partners shown on /partners, in order. One entry per partner,
 * both languages. The page shows every partner's logo in the strip at the top
 * and gives each one a profile card (who they are, why them, what they offer).
 * A new partner is one more entry here: its logo goes in
 * src/assets/partners/ (transparent PNG or SVG) and is imported below.
 *
 * `icon` keys come from src/components/InfoIcons.jsx. The partner's own
 * wording (headline, summary, services) is taken from their website. */
import konttoLogo from '../assets/partners/kontto.png'

export const partners = [
  {
    id: 'kontto',
    name: 'Kontto',
    logo: konttoLogo,
    logoSize: { width: 691, height: 358 },
    url: { ro: 'https://kontto.ro/', en: 'https://kontto.ro/en' },
    site: 'kontto.ro',
    ro: {
      field: 'Contabilitate',
      eyebrow: 'Partener',
      title: 'Kontto, soluții complete pentru dezvoltarea afacerii tale',
      intro:
        'Pentru contabilitate, fiscalitate și tot ce ține de cifrele afacerii tale, colaborăm cu Kontto: o echipă din Iași de peste 20 de specialiști, cu experți contabili CECCAR.',
      aboutEyebrow: 'Despre Kontto',
      headline: 'Firmă de contabilitate în Iași, cu experți contabili CECCAR',
      summary:
        'Kontto oferă servicii integrate de contabilitate în Iași, analiză financiară și consultanță fiscală, destinate companiilor care caută precizie, conformitate și sprijin strategic în gestionarea situației financiare. Cu o experiență vastă în domeniul financiar, punem la dispoziția clienților expertiza unei echipe de profesioniști dedicați excelenței și performanței.',
      whyEyebrow: 'De ce Kontto',
      whyTitle: 'Soluții financiare pentru companii care vor siguranță și control',
      whyDesc:
        'La Kontto, fiecare client este tratat ca un partener pe termen lung, cu soluții personalizate care oferă claritate, control și siguranță în luarea deciziilor.',
      facts: [
        {
          icon: 'shield',
          title: 'Experți contabili CECCAR',
          text: 'Respectă standardele profesionale CECCAR și lucrează în conformitate cu cerințele fiscale publicate de ANAF.',
        },
        {
          icon: 'users',
          title: 'Peste 20 de specialiști',
          text: 'Contabili, experți contabili, economiști, specialiști în salarizare și resurse umane și consilieri juridici, într-o singură echipă.',
        },
        {
          icon: 'briefcase',
          title: 'De la PFA la corporate',
          text: 'De la PFA și firme nou înființate până la companii mari de tip corporate. Pentru firmele noi se ocupă și de înființarea firmei.',
        },
        {
          icon: 'search',
          title: 'Riscuri și oportunități',
          text: 'Analizează fiecare situație financiară și oferă recomandări concrete pentru optimizarea fluxurilor financiare și creșterea profitabilității.',
        },
        {
          icon: 'lightbulb',
          title: 'Datele, instrumente de decizie',
          text: 'Rigoare profesională, transparență și responsabilitate față de fiecare client, cu cifrele transformate în instrumente reale de decizie.',
        },
        {
          icon: 'globe',
          title: 'Și în limba engleză',
          text: 'Lucrează și în engleză, inclusiv cu firme cu acționari străini. Îi găsești pe Șoseaua Națională 31, Iași.',
        },
      ],
      servicesEyebrow: 'Servicii',
      servicesTitle: 'Ce oferă Kontto',
      servicesDesc:
        'Servicii complete de contabilitate, analiză financiară, consultanță fiscală, expertiză contabilă, audit financiar, resurse umane și servicii juridice, pentru fiecare tip de companie.',
      services: [
        { icon: 'log', text: 'Contabilitate' },
        { icon: 'lightbulb', text: 'Consultanță fiscală' },
        { icon: 'presentation', text: 'Analiză financiară' },
        { icon: 'users', text: 'Resurse umane și salarizare' },
        { icon: 'privacy', text: 'Asistență juridică' },
        { icon: 'network', text: 'Dosarul prețurilor de transfer' },
        { icon: 'search', text: 'Expertiză contabilă' },
        { icon: 'shield', text: 'Audit financiar' },
        { icon: 'key', text: 'Înființări de firme și servicii ONRC' },
        { icon: 'briefcase', text: 'CFO externalizat pentru antreprenori' },
      ],
      logoAlt: 'Logo Kontto',
    },
    en: {
      field: 'Accounting',
      eyebrow: 'Partner',
      title: 'Kontto, complete solutions for growing your business',
      intro:
        'For accounting, tax and everything to do with your business’s numbers, we work with Kontto: an Iași team of more than 20 specialists, with CECCAR expert accountants.',
      aboutEyebrow: 'About Kontto',
      headline: 'An accounting firm in Iași, with CECCAR expert accountants',
      summary:
        'KONTTO provides integrated accounting services in Iași, Romania, financial analysis and tax advisory for companies that want accuracy, compliance and strategic support in managing their finances. With extensive experience in finance, we give our clients the expertise of a team of dedicated professionals.',
      whyEyebrow: 'Why Kontto',
      whyTitle: 'Financial solutions for companies that want security and control',
      whyDesc:
        'At Kontto, every client is a long-term partner, with tailored solutions that give clarity, control and confidence in decision-making.',
      facts: [
        {
          icon: 'shield',
          title: 'CECCAR expert accountants',
          text: 'They follow the professional standards of CECCAR and work in line with the tax requirements published by ANAF, the Romanian tax authority.',
        },
        {
          icon: 'users',
          title: 'More than 20 specialists',
          text: 'Accountants, expert accountants, economists, payroll and HR specialists and legal advisers, in one team.',
        },
        {
          icon: 'briefcase',
          title: 'From sole traders to corporates',
          text: 'From sole traders and newly founded companies to large corporate companies. For new companies they also handle company formation.',
        },
        {
          icon: 'search',
          title: 'Risks and opportunities',
          text: 'They analyse every financial situation carefully and make concrete recommendations to improve cash flow and profitability.',
        },
        {
          icon: 'lightbulb',
          title: 'Data you can decide on',
          text: 'Professional rigour, transparency and responsibility towards every client, turning the numbers into real decision-making tools.',
        },
        {
          icon: 'globe',
          title: 'In English, too',
          text: 'They work in English, including with companies owned by foreign shareholders. You’ll find them at Șoseaua Națională 31, Iași.',
        },
      ],
      servicesEyebrow: 'Services',
      servicesTitle: 'What Kontto offers',
      servicesDesc:
        'Complete accounting, financial analysis, tax advisory, forensic accounting, audit, HR and legal services, designed for every type of company.',
      services: [
        { icon: 'log', text: 'Accounting' },
        { icon: 'lightbulb', text: 'Tax advisory' },
        { icon: 'presentation', text: 'Financial analysis' },
        { icon: 'users', text: 'Payroll & HR' },
        { icon: 'privacy', text: 'Legal assistance' },
        { icon: 'network', text: 'Transfer pricing file' },
        { icon: 'search', text: 'Forensic accounting' },
        { icon: 'shield', text: 'Audit' },
        { icon: 'key', text: 'Company formation and Trade Register services' },
        { icon: 'briefcase', text: 'Fractional CFO for business owners' },
      ],
      logoAlt: 'Kontto logo',
    },
  },
]
