// Single source of truth for every published price. Home cards, the
// Services page, the SEO and AI pages, and the chatbot demo's Pricing
// reply all read from this file so a price only ever changes in one place.
//
// priceStyle: 'fixed' (a single flat number), 'from' (a starting price),
// or 'monthly' (a recurring price).
// foundingActive: set to false to turn off a single offer's founding rate
// without touching its foundingPrice value.

export const FOUNDING_SLOTS = 5

export const offers = [
  {
    id: 'one-page-website',
    name: 'One-Page Website',
    category: 'web',
    listPrice: '$350',
    foundingPrice: null,
    foundingActive: false,
    priceStyle: 'fixed',
    features: [
      'One focused page about your business',
      'Looks good on phones and computers',
      'A clear, easy-to-read layout',
      'Your contact details and hours',
    ],
  },
  {
    id: 'business-website',
    name: 'Business Website',
    category: 'web',
    listPrice: 'from $750',
    foundingPrice: null,
    foundingActive: false,
    priceStyle: 'from',
    priceNote: 'Final price depends on the number of pages and features, and is confirmed in a fixed quote before work starts.',
    features: [
      'Several sections (about, services, contact)',
      'Looks good on phones and computers',
      'One consistent design across the site',
      'Easy navigation between sections',
      'A contact form layout',
      'Help getting it online',
    ],
  },
  {
    id: 'custom-web-app',
    name: 'Custom Web App',
    category: 'web',
    listPrice: 'from $2,000',
    foundingPrice: null,
    foundingActive: false,
    priceStyle: 'from',
    features: [
      'A website plus a place to store and manage your business information',
      'Connections to other tools you use',
      'Built around your business rules',
      'Help getting it online',
    ],
  },
  {
    id: 'simple-faq-bot',
    name: 'Simple FAQ Bot',
    category: 'chatbot',
    listPrice: '$250',
    foundingPrice: '$150',
    foundingActive: true,
    priceStyle: 'fixed',
    features: [
      'Up to 10 FAQ Q&A pairs',
      'Single platform',
      'Basic greeting flow',
      'Fallback response handling',
    ],
  },
  {
    id: 'faq-bot-leads',
    name: 'Business FAQ + Lead Capture Bot',
    category: 'chatbot',
    listPrice: '$600',
    foundingPrice: '$350',
    foundingActive: true,
    priceStyle: 'fixed',
    features: [
      'Up to 25 FAQ pairs',
      'Lead capture form',
      'Branded widget',
      'Basic conversation flow',
    ],
  },
  {
    id: 'ai-smart-chatbot',
    name: 'AI-Powered Smart Chatbot',
    category: 'chatbot',
    listPrice: 'from $1,200',
    foundingPrice: 'from $750',
    foundingActive: true,
    priceStyle: 'from',
    priceNote: 'Final price depends on the size of the knowledge base and the tools it connects to, and is confirmed in a fixed quote before work starts.',
    features: [
      'AI-generated responses',
      'Unlimited FAQ knowledge base',
      'Lead capture with CRM routing',
      'Branded widget',
      'Multi-language support',
    ],
  },
  {
    id: 'seo-audit',
    name: 'SEO Audit',
    category: 'seo',
    listPrice: '$349',
    foundingPrice: '$199',
    foundingActive: true,
    priceStyle: 'fixed',
    features: [
      'A review of up to 10 pages covering titles, descriptions, headings, content and local signals. ' +
      'You get a written report with a prioritized fix list, in 3 to 7 days.',
    ],
  },
  {
    id: 'seo-fix-pack',
    name: 'SEO Fix Pack',
    category: 'seo',
    listPrice: 'from $600',
    foundingPrice: 'from $350',
    foundingActive: true,
    priceStyle: 'from',
    features: [
      "I apply the audit's top fixes to up to 5 pages: titles and descriptions, headings, internal links, " +
      'structured data and written Google Business Profile guidance. Scope is confirmed after the audit, ' +
      'and extra pages are quoted.',
    ],
  },
  {
    id: 'local-seo',
    name: 'Local SEO',
    category: 'seo',
    listPrice: '$550/month',
    foundingPrice: '$350/month',
    foundingActive: true,
    priceStyle: 'monthly',
    features: [
      'Google Business Profile updates, review-request setup and reply templates, local listing clean-up, ' +
      'one page or content update each month, and a monthly report. Month-to-month after an initial ' +
      'three-month term.',
    ],
  },
  {
    id: 'custom-ai-integration',
    name: 'Custom AI Integration',
    category: 'ai',
    listPrice: 'from $1,500',
    foundingPrice: null,
    foundingActive: false,
    priceStyle: 'from',
    features: [
      'An AI assistant connected to your own data or tools, such as a schedule, a customer list or an ' +
      'inventory sheet. I start with a short free intro call to see if there is a fit. For custom ' +
      'integrations, the next step is a $150 scoping session, credited to your project if you hire me ' +
      'within 30 days, that ends with a written scope and a fixed quote you keep. Larger projects are ' +
      'quoted after the session. If I find the project cannot be done safely or reasonably, I refund the ' +
      'session fee.',
    ],
  },
]

export function getOffer(id) {
  const offer = offers.find(o => o.id === id)
  if (!offer) {
    throw new Error(`No offer found with id "${id}"`)
  }
  return offer
}

export function foundingLine(offer) {
  if (!offer.foundingActive || !offer.foundingPrice) return null
  return `Founding rate: ${offer.foundingPrice}`
}

export const FOUNDING_BANNER_TEXT =
  `Founding client rates: the first ${FOUNDING_SLOTS} clients per service get the lower rate shown, ` +
  'in exchange for a testimonial and a short case study.'

export const AI_FEES_NOTE =
  'Chatbot platform and AI usage fees are paid by you directly to the provider, so you own the account.'

export function lowestListPriceNumber(category) {
  const nums = offers
    .filter(o => (Array.isArray(category) ? category.includes(o.category) : o.category === category))
    .map(o => Number(String(o.listPrice).replace(/[^0-9.]/g, '')))
    .filter(n => !Number.isNaN(n))
  return Math.min(...nums)
}
