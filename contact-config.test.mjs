import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const configSource = readFileSync(new URL('../app/site-config.ts', import.meta.url), 'utf8');
const readString = key => configSource.match(new RegExp(`${key}: '([^']*)'`))?.[1] ?? '';
const phoneDisplay = readString('phoneDisplay');
const phoneHref = readString('phoneHref');
const whatsappPhone = readString('whatsappPhone');
const serviceArea = readString('serviceArea');
const description = readString('description');

function sourceWhatsappUrl(message) {
  const phone = whatsappPhone.replace(/\D/g, '');
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : '/#contact-form';
}

test('WhatsApp uses the confirmed company number and preserves the message', () => {
  assert.equal(phoneDisplay, '05523921102');
  assert.equal(phoneHref, 'tel:+905523921102');
  const message = 'Merhaba Nezafet Temizlik, Avrupa Yakası için koltuk yıkama teklifi istiyorum.';
  const url = new URL(sourceWhatsappUrl(message));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/905523921102');
  assert.equal(url.searchParams.get('text'), message);
});

test('Service area and description cover both sides of Istanbul', () => {
  for (const text of [serviceArea, description]) {
    assert.ok(text.includes('Avrupa'));
    assert.ok(text.includes('Anadolu'));
    assert.ok(text.includes('Asya'));
  }
});
