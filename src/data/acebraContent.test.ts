import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FAQ_ITEMS,
  MODULE_TOPICS,
  PRICING_TIERS,
  buildWhatsappEnrollmentMessage,
  calculateRegistration,
  formatBrl,
} from './acebraContent';

test('formatBrl formats Brazilian currency accurately', () => {
  assert.equal(formatBrl(85000).replace(/\u00a0/g, ' '), 'R$ 850,00');
  assert.equal(formatBrl(200000).replace(/\u00a0/g, ' '), 'R$ 2.000,00');
});

test('calculateRegistration computes associated tier totals accurately', () => {
  const one = calculateRegistration('assoc-1');
  const two = calculateRegistration('assoc-2');
  const three = calculateRegistration('assoc-3');

  assert.equal(one.totalCents, 85000);
  assert.equal(one.participantCount, 1);
  assert.equal(two.totalCents, 150000);
  assert.equal(two.participantCount, 2);
  assert.equal(three.totalCents, 200000);
  assert.equal(three.participantCount, 3);
});

test('calculateRegistration scales general public quantity safely within bounds', () => {
  const twoGeneral = calculateRegistration('publico-geral', 2);
  assert.equal(twoGeneral.totalCents, 250000);
  assert.equal(twoGeneral.participantCount, 2);

  const clampedMin = calculateRegistration('publico-geral', 0);
  assert.equal(clampedMin.participantCount, 1);
  assert.equal(clampedMin.totalCents, 125000);
});

test('buildWhatsappEnrollmentMessage includes required participant and pricing details', () => {
  const summary = calculateRegistration('assoc-2');
  const message = buildWhatsappEnrollmentMessage({
    name: 'Maria Oliveira',
    company: 'Cerealista Sul Ltda',
    email: 'maria@cerealistasul.com.br',
    paymentMethod: 'PIX',
    summary,
  });

  assert.match(message, /2 Inscrições/);
  assert.match(message, /2 participantes/);
  assert.match(message, /Maria Oliveira/);
  assert.match(message, /Cerealista Sul Ltda/);
  assert.match(message, /PIX/);
});

test('content inventory matches Figma prototype completeness', () => {
  assert.equal(MODULE_TOPICS.length, 4);
  assert.equal(PRICING_TIERS.length, 4);
  assert.equal(FAQ_ITEMS.length, 5);
});
