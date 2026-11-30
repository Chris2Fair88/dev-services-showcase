// public/chatbot-demo.html is a static file and can't import src/data/offers.js
// directly, so its Pricing reply text is kept in sync by hand. This test fails
// loudly if that reply ever drifts from the real prices, instead of silently
// going stale.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const chatbotPath = path.join(here, '..', 'public', 'chatbot-demo.html');
const html = readFileSync(chatbotPath, 'utf8');

const match = html.match(/topic:\s*'Pricing'[\s\S]*?reply:\s*"([^"]*)"/);
if (!match) {
  throw new Error('Could not find the Pricing reply in public/chatbot-demo.html; update this test\'s extraction.');
}
const pricingReply = match[1];

const { offers } = await import('../src/data/offers.js');

function listPrice(id) {
  const offer = offers.find(o => o.id === id);
  if (!offer) throw new Error(`No offer "${id}" in src/data/offers.js`);
  return offer.listPrice;
}

// The demo writes a recurring price in natural language ("$550 a month")
// rather than offers.js's "$550/month", so compare only the dollar amount
// for prices with a "/period" suffix.
function priceAmount(id) {
  return listPrice(id).split('/')[0];
}

test('chatbot demo Pricing reply matches src/data/offers.js', () => {
  const expectedPrices = [
    ['one-page-website', priceAmount('one-page-website')],
    ['business-website', priceAmount('business-website')],
    ['custom-web-app', priceAmount('custom-web-app')],
    ['simple-faq-bot', priceAmount('simple-faq-bot')],
    ['faq-bot-leads', priceAmount('faq-bot-leads')],
    ['ai-smart-chatbot', priceAmount('ai-smart-chatbot')],
    ['seo-audit', priceAmount('seo-audit')],
    ['seo-fix-pack', priceAmount('seo-fix-pack')],
    ['local-seo', priceAmount('local-seo')],
    ['custom-ai-integration', priceAmount('custom-ai-integration')],
  ];
  for (const [id, price] of expectedPrices) {
    assert.ok(
      pricingReply.includes(price),
      `Pricing reply is missing "${price}" (offer "${id}"). Reply: ${pricingReply}`
    );
  }
});

test('chatbot demo Pricing reply has no Fiverr reference', () => {
  assert.ok(!/fiverr/i.test(pricingReply), `Pricing reply still mentions Fiverr: ${pricingReply}`);
});
