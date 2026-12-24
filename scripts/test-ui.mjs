import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const baseURL = process.env.TEST_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
const errors = [];

async function checkLayouts(page, routes, width) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    const label = route + ' at ' + width + 'px';
    assert.equal(response.status(), 200, label);
    await page.locator('main h1').first().waitFor();
    const issues = await page.evaluate(async () => {
      await document.fonts.ready;
      const problems = [];
      const header = document.querySelector('.astro-header');
      const breadcrumb = document.querySelector('.breadcrumb');
      if (breadcrumb && breadcrumb.getBoundingClientRect().top < header.getBoundingClientRect().bottom) {
        problems.push('Header covers breadcrumbs');
      }

      for (const el of document.querySelectorAll(
        '.container, .astro-header__inner, .site-footer__services, .detail-layout, .prose, .card, .btn, .pan-overview, .pan-period, .pan-dial, .pan-legend, .pan-grid, .pan-sky, .panchang-element-mini, .horoscope-signs, .horoscope-sign, .horoscope-reading, .panchang-detail-list'
      )) {
        if (el.clientWidth && el.scrollWidth > el.clientWidth + 2) {
          problems.push(el.className + ' overflows by ' + (el.scrollWidth - el.clientWidth));
        }
      }

      const text = document.querySelector('.detail-layout .prose');
      if (text && innerWidth <= 900 && text.clientWidth < innerWidth - 70) {
        problems.push('Narrow reading column');
      }
      const cards = [...document.querySelectorAll('.service-mascot-card')];
      for (const card of cards) {
        const image = card.querySelector('.service-mascot').getBoundingClientRect();
        if (cards.some(other => {
          const rect = other.getBoundingClientRect();
          return rect.top < card.getBoundingClientRect().top && rect.bottom > image.top;
        })) problems.push('Service image overlaps previous row');
      }
      return problems;
    });
    assert.deepEqual(issues, [], label + ' ' + issues.join(', '));
  }
  console.log('Passed ' + routes.length + ' routes at ' + width + 'px');
}

async function checkMuhurat(page, section, city, hindi, datePattern) {
  const container = page.locator(section);
  const button = container.locator('.pan-muhurat');
  await button.waitFor();
  assert.match(await button.innerText(), hindi ? /अपना शुभ मुहूर्त जानें/ : /Explore Personalized Muhurat/);
  const url = new URL(await button.getAttribute('href'));
  const contact = new URL(await page.locator('.wa-float').getAttribute('href'));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, contact.pathname);
  assert.equal(await button.getAttribute('target'), '_blank');
  const message = url.searchParams.get('text');
  assert.ok(message.includes(city));
  assert.match(message, hindi ? /शुभ मुहूर्त/ : /personalized muhurat/);
  if (datePattern) assert.match(message, datePattern);
  if (hindi) {
    assert.doesNotMatch(await container.innerText(), /[a-z]/i, 'Unexpected English text in Hindi Panchang');
    assert.doesNotMatch(message, /[a-z]/i);
  }
}

async function checkInteractions(page, mobile) {
  await page.goto('/');
  const palette = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return ['--orange-surface', '--saffron-dark'].map(key => styles.getPropertyValue(key).trim().toLowerCase());
  });
  assert.deepEqual(palette, ['#ff4500', '#e6821a'], 'Original brand colours');
  const menu = page.locator('.astro-header__hamburger');
  if (mobile) {
    await menu.tap();
    await page.locator('.astro-drawer[open]').waitFor();
    await page.locator('.astro-drawer__group button').tap();
    await page.locator('.astro-drawer__child[href="/services"]').waitFor();
    await page.locator('.astro-drawer__close').tap();
    await page.locator('.astro-drawer').waitFor({ state: 'hidden' });
    assert.equal(await page.locator('body').evaluate(el => el.style.overflow), '');
    await menu.tap();
    await page.locator('.astro-drawer a[href="/#todays-horoscope"]').tap();
    await page.locator('.astro-drawer').waitFor({ state: 'hidden' });
    await page.waitForFunction(() => {
      const title = document.getElementById('horoscope-heading').getBoundingClientRect();
      return title.top >= document.querySelector('.astro-header').offsetHeight && title.bottom < innerHeight;
    });
  } else {
    const trigger = page.locator('.astro-header__nav-trigger');
    await trigger.press('ArrowDown');
    await page.locator('.astro-header__dropdown-link:focus').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.astro-header__nav-trigger:focus').waitFor();
  }

  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="hi-IN"]').waitFor();
  await page.reload();
  await page.locator('html[lang="hi-IN"]').waitFor();
  assert.match(await page.locator('#hero-heading').innerText(), /[\u0900-\u097F]/);
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="en-IN"]').waitFor();

  await page.getByRole('button', { name: 'Gemini', exact: true }).click();
  await page.locator('#horoscope-reading h3').filter({ hasText: /Gemini/ }).waitFor();
  const picker = page.locator('.horoscope-sign');
  assert.equal(await picker.count(), 12);
  assert.equal(await page.locator('.horoscope-section :is(progress, [role="progressbar"])').count(), 0);
  for (const lang of ['en', 'hi']) {
    const readings = new Set();
    const views = new Set();
    for (const button of await picker.all()) {
      await button.click();
      const label = (await button.innerText()).trim();
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('#horoscope-reading h3').innerText(), label);
      const view = await button.locator('svg').getAttribute('viewBox');
      assert.equal(await page.locator('.horoscope-identity svg').getAttribute('viewBox'), view);
      views.add(view);
      assert.equal(await page.locator('.horoscope-topic h4').count(), 4);
      readings.add(await page.locator('#horoscope-reading p').first().innerText());
      const link = new URL(await page.locator('.horoscope-cta').getAttribute('href'));
      const contact = new URL(await page.locator('.wa-float').getAttribute('href'));
      assert.equal(link.origin, 'https://wa.me');
      assert.equal(link.pathname, contact.pathname);
      const message = link.searchParams.get('text');
      assert.ok(message.includes(label));
      assert.match(message, lang === 'hi' ? /व्यक्तिगत राशिफल/ : /personalized horoscope/);
    }
    assert.equal(views.size, 12);
    assert.equal(readings.size, 12);
    await page.locator('.astro-header__language').click();
    await page.locator(lang === 'hi' ? 'html[lang="en-IN"]' : 'html[lang="hi-IN"]').waitFor();
  }
  assert.equal(await page.locator('.pan-upcoming .pan-period').count(), 3);
  assert.equal(await page.locator('.panchang-live .panchang-element-mini').count(), 5);
  const beforeCity = await page.locator('.pan-sun').innerText();
  await page.locator('.pan-city select').selectOption('Mumbai');
  await page.locator('.panchang-preview-top p').filter({ hasText: 'Mumbai' }).waitFor();
  assert.notEqual(await page.locator('.pan-sun').innerText(), beforeCity);
  await checkMuhurat(page, '#panchang', 'Mumbai', false);
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="hi-IN"]').waitFor();
  await checkMuhurat(page, '#panchang', 'मुंबई', true);
  await page.locator('.pan-explore').click();
  await page.locator('.pan-grid [aria-current="time"]').waitFor();
  assert.equal(await page.inputValue('#panchang-city'), 'Mumbai');
  await checkMuhurat(page, '.panchang-page', 'मुंबई', true);
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="en-IN"]').waitFor();
  assert.equal(await page.locator('.pan-grid [aria-current="time"]').textContent(), await page.locator('.panchang-calendar .pan-status .pan-period').textContent());
  await page.goto('/');
  await page.locator('.faq-trigger').first().click();
  await page.locator('.faq-content.open[aria-hidden="false"]').waitFor();
  await page.locator('.faq-trigger').nth(1).click();
  assert.equal(await page.locator('.faq-content.open').count(), 1);
  await page.locator('.youtube-shorts__arrow--next').click();
  await page.locator('.youtube-shorts__arrow--previous:enabled').waitFor();

  await page.goto('/panchang');
  await page.locator('.panchang-search button:enabled').waitFor();
  await page.selectOption('#panchang-city', 'Gaya');
  await page.fill('#panchang-date', '2028-02-28');
  await page.locator('.panchang-search button').click();
  await page.getByText('Next day', { exact: false }).click();
  assert.equal(await page.inputValue('#panchang-date'), '2028-02-29');
  assert.equal(await page.inputValue('#panchang-city'), 'Gaya');
  await checkMuhurat(page, '.panchang-page', 'Gaya', false, /29 February 2028/);
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="hi-IN"]').waitFor();
  assert.equal(await page.inputValue('#panchang-date'), '2028-02-29');
  assert.equal(await page.inputValue('#panchang-city'), 'Gaya');
  await page.locator('.panchang-faq .faq-trigger').first().click();
  await checkMuhurat(page, '.panchang-page', 'गया', true, /29 फ़?रवरी 2028/);
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="en-IN"]').waitFor();

  assert.equal(await page.locator('.panchang-live').count(), 0);
  assert.equal(await page.locator('.pan-grid [aria-current="time"]').count(), 0);
  assert.equal(await page.locator('.pan-grid .pan-period').count(), 8);
  for (const name of ['Night', 'Previous night', 'Day']) {
    const tab = page.getByRole('button', { name, exact: true });
    const old = await page.locator('.pan-grid').innerText();
    await tab.click();
    assert.equal(await tab.getAttribute('aria-pressed'), 'true');
    assert.notEqual(await page.locator('.pan-grid').innerText(), old);
  }
  await page.getByText('Next day', { exact: false }).click();
  await page.locator('.pan-legend').filter({ hasText: 'Omitted on Wednesday' }).waitFor();
  await page.fill('#panchang-date', '2026-05-22');
  await page.selectOption('#panchang-city', 'New Delhi');
  await page.locator('.panchang-search button').click();
  await page.getByText('Adhika Jyeshtha').first().waitFor();
  await page.getByText('None this date').first().waitFor();
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="hi-IN"]').waitFor();
  await page.getByText('अधिक ज्येष्ठ').first().waitFor();
  await page.getByText('इस दिन नहीं').first().waitFor();
  await page.fill('#panchang-date', '2026-11-08');
  await page.getByRole('button', { name: 'पंचांग देखें', exact: true }).click();
  await page.locator('.panchang-observances').filter({ hasText: 'दीपावली' }).waitFor();
  await checkMuhurat(page, '.panchang-page', 'नई दिल्ली', true, /8 नवंबर 2026/);
  await page.locator('.astro-header__language').click();
  await page.locator('html[lang="en-IN"]').waitFor();
  await page.getByRole('button', { name: 'Gaya', exact: true }).click();
  await page.getByRole('button', { name: 'Today', exact: true }).click();
  await page.locator('.panchang-live').waitFor();
  await page.goto('/');
  await page.locator('.panchang-preview-top p').filter({ hasText: 'Gaya' }).waitFor();

  await page.goto('/under-development');
  assert.equal(new URL(page.url()).pathname, '/contact');
  const response = await page.goto('/missing-test-page');
  assert.equal(response.status(), 404);
  console.log('Passed ' + (mobile ? 'mobile' : 'desktop') + ' interactions');
}

try {
  const sitemap = await (await fetch(new URL('/sitemap.xml', baseURL))).text();
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  assert.ok(routes.includes('/') && routes.some(route => route.startsWith('/services/')) &&
    routes.some(route => route.startsWith('/blog/')), 'Expected public pages in sitemap');
  for (const mobile of [true, false]) {
    const page = await browser.newPage({
      baseURL, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce', timezoneId: 'America/Los_Angeles',
    });
    page.setDefaultTimeout(15000);
    page.on('pageerror', error => errors.push(error.message));
    // Keep tests local, including when YouTube is unavailable.
    await page.route('**/*', route => new URL(route.request().url()).origin === new URL(baseURL).origin
      ? route.continue() : route.abort());
    for (const width of mobile ? [320, 390] : [768, 1024, 1440]) {
      await checkLayouts(page, routes, width);
    }
    await checkInteractions(page, mobile);
    // Keep the browser in California to catch accidental device-local date usage.
    await page.clock.install({ time: new Date('2026-12-24T18:29:00Z') });
    await page.goto('/');
    await page.locator('time[datetime="2026-12-24"]').first().waitFor();
    const before = await page.locator('#horoscope-reading').innerText();
    await page.clock.fastForward(61000);
    await page.locator('time[datetime="2026-12-25"]').first().waitFor();
    assert.notEqual(await page.locator('#horoscope-reading').innerText(), before);
    await page.goto('/panchang');
    await page.locator('.panchang-live').waitFor();
    assert.equal(await page.inputValue('#panchang-date'), '2026-12-25');
    await page.clock.fastForward(86400000);
    await page.waitForFunction(() => document.querySelector('#panchang-date').value === '2026-12-26');
    assert.equal(await page.getByRole('button', { name: 'Previous night', exact: true }).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.pan-grid [aria-current="time"]').count(), 1);
    console.log('Passed automatic IST date changes');
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
