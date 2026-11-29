import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';

for (const path of ['/', '/hakkimizda', '/iletisim', '/hizmetler/ev-temizligi', '/hizmetler/ofis-temizligi', '/hizmetler/koltuk-yikama', '/hizmetler/insaat-sonrasi-temizlik', '/sitemap.xml', '/robots.txt']) {
  test(`Production route ${path} responds successfully`, async () => {
    const response = await fetch(`${base}${path}`);
    assert.equal(response.status, 200);
    const body = await response.text();
    assert.ok(body.length > 0);
    if (!path.endsWith('.xml') && !path.endsWith('.txt')) {
      assert.match(body, /<h1[\s>]/);
      assert.doesNotMatch(body, /Internal Server Error/);
    }
  });
}

test('Homepage delivers service discovery and a real quote form in HTML', async () => {
  const html = await (await fetch(base)).text();
  assert.match(html, /data-service-picker/);
  assert.match(html, /id="service-preview"/);
  assert.match(html, /name="service"/);
  assert.match(html, /name="district"/);
  assert.match(html, /name="phone"/);
  assert.match(html, /Mesajımı hazırla/);
  assert.match(html, /nezafet-logo\.png/);
  assert.match(html, /İnşaat Sonrası Temizlik/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
});

test('Logo asset is served successfully', async () => {
  const response = await fetch(`${base}/images/nezafet-logo.png`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /image\/png/);
  assert.ok((await response.arrayBuffer()).byteLength > 1000);
});

for (const photo of ['living', 'office', 'sofa', 'cleaning', 'carpet-cleaning', 'detail-cleaning', 'detail-showcase', 'bright-interior', 'office-alt', 'post-construction', 'window-worker', 'sofa-cleaning', 'office-cleaning']) {
  test(`Local image ${photo} is served as WebP`, async () => {
    const response = await fetch(`${base}/images/${photo}.webp`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /image\/webp/);
    assert.ok((await response.arrayBuffer()).byteLength > 1000);
  });
}
