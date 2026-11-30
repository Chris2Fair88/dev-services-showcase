import { SITE_URL } from './site.js'
import { lowestListPriceNumber } from '../data/offers.js'

// Single source of per-page head data, used by scripts/prerender.mjs (to
// build each static page's head) and by the client (to keep the head
// correct across client-side navigation after hydration). path is the
// route's canonical path relative to SITE_URL ('' for home).
const OG_IMAGE = `${SITE_URL}og-image.png`
const OG_IMAGE_ALT = 'Chris Fairbanks, Full Stack Developer, with a short description of React, Node.js, and AI integration work.'

export const routes = [
  {
    path: '',
    routerPath: '/',
    title: 'Web Developer in Jacksonville, FL | Chris Fairbanks',
    description: "Websites, web apps and chatbots for small businesses in Jacksonville, FL, and for clients anywhere. Clear plans and clear prices.",
    ogTitle: 'Web Developer in Jacksonville, FL | Chris Fairbanks',
    ogDescription: "Websites, web apps and chatbots for small businesses in Jacksonville, FL, and for clients anywhere. Clear plans and clear prices.",
  },
  {
    path: 'services/',
    routerPath: '/services/',
    title: 'Website Packages and Prices | Chris Fairbanks',
    description: `Packages with clear prices for websites, web apps and chatbots, from $${lowestListPriceNumber(['web', 'chatbot'])}. See what's included and how it works.`,
    ogTitle: 'Website Packages and Prices | Chris Fairbanks',
    ogDescription: `Packages with clear prices for websites, web apps and chatbots, from $${lowestListPriceNumber(['web', 'chatbot'])}. See what's included and how it works.`,
  },
  {
    path: 'recruiters/',
    routerPath: '/recruiters/',
    title: 'For Recruiters | Chris Fairbanks, Full Stack Developer',
    description: 'Full-stack developer open to full-time roles and freelance projects. Projects, skills and a working MCP integration.',
    ogTitle: 'For Recruiters | Chris Fairbanks, Full Stack Developer',
    ogDescription: 'Full-stack developer open to full-time roles and freelance projects. Projects, skills and a working MCP integration.',
  },
  {
    path: 'seo/',
    routerPath: '/seo/',
    title: 'Local SEO Services in Jacksonville, FL | Chris Fairbanks',
    description: 'SEO audits, fixes and monthly local SEO for small businesses in Jacksonville, FL and beyond. Clear deliverables, no ranking promises.',
    ogTitle: 'Local SEO Services in Jacksonville, FL | Chris Fairbanks',
    ogDescription: 'SEO audits, fixes and monthly local SEO for small businesses in Jacksonville, FL and beyond. Clear deliverables, no ranking promises.',
  },
  {
    path: 'ai/',
    routerPath: '/ai/',
    title: 'AI Chatbots and Integrations for Small Business | Chris Fairbanks',
    description: 'AI chatbots and custom AI integrations for small businesses, with clear chatbot prices and scoped integrations. See a working demo.',
    ogTitle: 'AI Chatbots and Integrations for Small Business | Chris Fairbanks',
    ogDescription: 'AI chatbots and custom AI integrations for small businesses, with clear chatbot prices and scoped integrations. See a working demo.',
  },
]

export function canonicalFor(routeMeta) {
  return `${SITE_URL}${routeMeta.path}`
}

export function findRouteMeta(pathname) {
  return routes.find(r => r.routerPath === pathname) || routes[0]
}

export const ogImage = OG_IMAGE
export const ogImageAlt = OG_IMAGE_ALT

function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

// Minimal structured data for the home page only, using facts already shown
// on the site (About.jsx's "full stack developer", the <title>, and the
// social links in Footer.jsx). No address, phone, ratings or other
// invented facts.
export function buildJsonLd() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Chris Fairbanks',
    url: SITE_URL,
    jobTitle: 'Full Stack Developer',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jacksonville',
      addressRegion: 'FL',
    },
    sameAs: [
      'https://www.linkedin.com/in/chris-fairbanks-20a103345',
      'https://github.com/Chris2Fair88',
      'https://www.fiverr.com/chrisf919',
    ],
  }
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Chris Fairbanks | Full Stack Developer',
    url: SITE_URL,
  }
  return [person, website]
}

export function validateJsonLd(entries) {
  for (const entry of entries) {
    const roundTripped = JSON.parse(JSON.stringify(entry))
    if (!roundTripped['@context'] || !roundTripped['@type'] || !roundTripped.name || !roundTripped.url) {
      throw new Error(`Invalid JSON-LD entry, missing a required field: ${JSON.stringify(entry)}`)
    }
  }
  return entries
}

// Builds the <!--app-head--> replacement string for a route, used only by
// scripts/prerender.mjs at build time (the client updates the same tags
// directly via useRouteHead.js instead of re-parsing HTML).
export function buildHeadHtml(routeMeta) {
  const canonical = canonicalFor(routeMeta)
  const tags = [
    `<title>${esc(routeMeta.title)}</title>`,
    `<meta name="description" content="${esc(routeMeta.description)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:title" content="${esc(routeMeta.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(routeMeta.ogDescription)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:image" content="${esc(OG_IMAGE)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(routeMeta.ogTitle)}" />`,
    `<meta name="twitter:description" content="${esc(routeMeta.ogDescription)}" />`,
    `<meta name="twitter:image" content="${esc(OG_IMAGE)}" />`,
  ]
  if (routeMeta.path === '') {
    for (const entry of validateJsonLd(buildJsonLd())) {
      tags.push(`<script type="application/ld+json">${JSON.stringify(entry)}</script>`)
    }
  }
  return tags.join('\n    ')
}
