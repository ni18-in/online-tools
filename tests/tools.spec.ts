import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

// Slugs are read out of the catalog rather than hand-copied, so a newly added tool is smoke-tested
// automatically and the list can never drift (it previously claimed 21 while holding 23).
// Read as text — importing tools.ts would drag in its `.astro` type imports.
const CATALOG = fs.readFileSync(path.resolve('src/data/tools.ts'), 'utf8');
const TOOL_SLUGS = [...CATALOG.matchAll(/^ {4}slug: '([^']+)'/gm)].map((m) => m[1]);

test('catalog parsed for smoke coverage', () => {
  // Guards the regex above: if the catalog's formatting changes and this yields nothing,
  // every per-tool test below would silently vanish instead of failing.
  expect(TOOL_SLUGS.length).toBeGreaterThan(20);
});

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

for (const slug of TOOL_SLUGS) {
  test(`tool loads without errors: ${slug}`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(`/tools/${slug}/`);
    // shell header present (MD3 chrome rendered)
    await expect(page.locator('.site-header')).toBeVisible();
    // preserved tool island present with content
    const island = page.locator(`#tool-${slug}`);
    await expect(island).toHaveCount(1);
    await page.waitForTimeout(400); // let inline JS run
    expect(errors, `page errors on ${slug}: ${errors.join(' | ')}`).toEqual([]);
  });
}

// ---- locale tool pages ----
// Every es/fr tool ships its OWN copy of the body + script.js, so an error in a localized copy
// used to be invisible: nothing executed those 42 pages. Island ids differ per page (some reuse
// the English slug), so assert on structure rather than a specific id.
const LOCALE_SLUGS: Array<[string, string]> = [];
for (const locale of ['es', 'fr'] as const) {
  const dir = path.resolve(`src/components/legacy/${locale}`);
  for (const entry of fs.readdirSync(dir)) {
    if (entry.startsWith('tool-')) LOCALE_SLUGS.push([locale, entry.slice('tool-'.length)]);
  }
}

test('locale tool bodies discovered', () => {
  expect(LOCALE_SLUGS.length).toBeGreaterThan(30);
});

for (const [locale, slug] of LOCALE_SLUGS) {
  test(`locale tool loads without errors: ${locale}/${slug}`, async ({ page }) => {
    const errors = trackErrors(page);
    const res = await page.goto(`/${locale}/tools/${slug}/`);
    expect(res?.status(), `HTTP status for /${locale}/tools/${slug}/`).toBeLessThan(400);
    await expect(page.locator('.site-header')).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);
    const island = page.locator('.tool-island');
    await expect(island).toHaveCount(1);
    expect((await island.innerText()).trim().length, 'tool island renders text').toBeGreaterThan(0);
    await page.waitForTimeout(400); // let inline JS run
    expect(errors, `page errors on ${locale}/${slug}: ${errors.join(' | ')}`).toEqual([]);
  });
}

// ---- targeted interaction checks for representative tools ----
test('px-to-rem converts 16px -> 1rem and updates on input', async ({ page }) => {
  await page.goto('/tools/px-to-rem-converter/');
  await expect(page.locator('#result-value')).toHaveText('1rem');
  await page.fill('#px-input', '32');
  await expect(page.locator('#result-value')).toHaveText('2rem');
});

test('all-in-one-text-analyzer counts words/chars', async ({ page }) => {
  await page.goto('/tools/all-in-one-text-analyzer/');
  await page.fill('#textInput', 'Hello world this is a test');
  await expect(page.locator('#wordCount')).toHaveText('6');
});

test('mh-meter computes a fare', async ({ page }) => {
  await page.goto('/tools/mh-meter-price-calculator/');
  await page.selectOption('#vehicleType', { index: 1 });
  await page.fill('#distance', '10');
  await page.locator('#fareForm button[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Total Pay');
});

test('online-text-compare computes diff and renders highlighted spans', async ({ page }) => {
  await page.goto('/tools/online-text-compare/');
  await page.fill('#text1', 'Line 1\nLine 2 original\nLine 3');
  await page.fill('#text2', 'Line 1\nLine 2 modified\nLine 3');
  await page.click('#compareButton');
  await expect(page.locator('#diffOutput1 .removed')).toContainText('Line 2 original');
  await expect(page.locator('#diffOutput2 .added')).toContainText('Line 2 modified');
});

test('homepage search filters tool cards', async ({ page }) => {
  await page.goto('/');
  const total = await page.locator('.tool-card').count();
  expect(total).toBeGreaterThan(10);
  await page.fill('#tool-search-input', 'json');
  await expect(page.locator('.tool-card:visible').first()).toBeVisible();
  expect(await page.locator('.tool-card:visible').count()).toBeLessThan(total);
});

test('jwt-debugger decodes sample token on button click', async ({ page }) => {
  await page.goto('/tools/jwt-debugger/');
  await page.click('#btnPasteSample');
  await expect(page.locator('#headerOutput')).toContainText('HS256');
  await expect(page.locator('#payloadOutput')).toContainText('John Doe');
});

test('smart language switcher has correct alternates', async ({ page }) => {
  await page.goto('/tools/px-to-rem-converter/');
  const select = page.locator('.lang-select');
  await expect(select).toBeVisible();
  const optionEs = select.locator('option[value*="/es/tools/px-a-rem-convertidor/"]');
  await expect(optionEs).toHaveCount(1);
  const optionFr = select.locator('option[value*="/fr/tools/px-to-rem-converter/"]');
  await expect(optionFr).toHaveCount(1);
});

test('blog lists load and alternates redirect correctly', async ({ page }) => {
  const errors = trackErrors(page);
  
  // Verify English blog list
  await page.goto('/blogs/');
  await expect(page.locator('h1')).toHaveText('Blog');
  await expect(page.locator('.post-list')).toBeVisible();

  // Verify Spanish blog list
  await page.goto('/es/blogs/');
  await expect(page.locator('h1')).toHaveText('Blog');
  await expect(page.locator('.post-list')).toBeVisible();

  // Verify French blog list
  await page.goto('/fr/blogs/');
  await expect(page.locator('h1')).toHaveText('Blog');
  await expect(page.locator('.post-list')).toBeVisible();

  // Verify smart language switching on translated post
  await page.goto('/blogs/edit-images-like-pro-free-online-tool');
  const select = page.locator('.lang-select');
  await expect(select).toBeVisible();
  const optionEs = select.locator('option[value*="/es/blogs/editar-imagenes-como-un-profesional-herramienta-gratuita-online.html"]');
  await expect(optionEs).toHaveCount(1);
  const optionFr = select.locator('option[value*="/fr/blogs/edit-images-like-pro-free-online-tool.html"]');
  await expect(optionFr).toHaveCount(1);

  expect(errors).toEqual([]);
});

test('blog posts render responsively on mobile without stray markup or collapsed typography', async ({ page }) => {
  const errors = trackErrors(page);

  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });

    for (const url of [
      '/blogs/',
      '/blogs/commonmark-spec-2026-markdown-to-word.html',
      '/blogs/vtf-converter-guide.html',
      '/blogs/edit-images-like-pro-free-online-tool.html',
    ]) {
      await page.goto(url);
      await expect(page.locator('#main-content')).toHaveCount(1);
      await expect(page.locator('main, [role="main"]')).toHaveCount(1);
      const overflow = await page.evaluate(() => {
        const vw = window.innerWidth;
        for (const el of document.querySelectorAll('body *')) {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('pre')) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > vw + 2 || r.left < -2) {
            return `${el.tagName}.${el.className}: [${Math.round(r.left)}, ${Math.round(r.right)}] > ${vw}`;
          }
        }
        return null;
      });
      expect(overflow, `overflow at ${width}px on ${url}`).toBeNull();
    }
  }

  await page.goto('/blogs/commonmark-spec-2026-markdown-to-word.html');
  expect(await page.locator('body').innerText()).not.toContain('loading="eager"');
  await expect(page.locator('.post-meta')).toContainText('Nitin Kanade');
  const typo = await page.evaluate(() => {
    const p = document.querySelector('.post-full-content p');
    const ul = document.querySelector('.post-full-content ul');
    return {
      pMarginBottom: p ? parseFloat(getComputedStyle(p).marginBottom) : 0,
      ulStyle: ul ? getComputedStyle(ul).listStyleType : '',
      ulPadLeft: ul ? parseFloat(getComputedStyle(ul).paddingLeft) : 0,
    };
  });
  expect(typo.pMarginBottom).toBeGreaterThan(0);
  expect(typo.ulStyle).toBe('disc');
  expect(typo.ulPadLeft).toBeGreaterThan(0);

  expect(errors).toEqual([]);
});

test('about pages render cleanly in EN/ES/FR across viewports and dark mode', async ({ page }) => {
  const errors = trackErrors(page);

  for (const url of ['/about/', '/es/about/', '/fr/about/']) {
    for (const width of [320, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      await expect(page.locator('#main-content')).toHaveCount(1);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('i.fas')).toHaveCount(0);
      expect(await page.locator('main').innerText()).not.toContain('**');

      const overflow = await page.evaluate(() => {
        const vw = window.innerWidth;
        for (const el of document.querySelectorAll('body *')) {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > vw + 2 || r.left < -2) {
            return `${el.tagName}.${el.className}: [${Math.round(r.left)}, ${Math.round(r.right)}] > ${vw}`;
          }
        }
        return null;
      });
      expect(overflow, `overflow at ${width}px on ${url}`).toBeNull();
    }
  }

  // Verify dark mode updates surface card background instead of staying hardcoded light
  await page.goto('/about/');
  const lightBg = await page.locator('.surface-card').first().evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.click('#theme-toggle');
  const darkBg = await page.locator('.surface-card').first().evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(darkBg).not.toBe(lightBg);

  expect(errors).toEqual([]);
});

test('404 page renders search, popular links, and fits 320px mobile without overflow', async ({ page }) => {
  const errors = trackErrors(page);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/404.html');
  await expect(page.locator('#main-content')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Page not found');
  await expect(page.locator('#nf-search-input')).toBeVisible();
  expect(await page.locator('.nf-card').count()).toBeGreaterThanOrEqual(4);
  const overflow = await page.evaluate(() => {
    const vw = window.innerWidth;
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 2 || r.left < -2) return `${el.tagName}.${el.className}: ${r.right}`;
    }
    return null;
  });
  expect(overflow).toBeNull();
  expect(errors).toEqual([]);
});

test('hash-calculator computes hashes, HMAC, and validates checksum match', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/hash-calculator/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify sample data calculation
  await page.click('#btn-sample');
  await expect(page.locator('#hash-sha256')).toHaveText('d7a8fbb307d7809469ca9abcb0082e4f8d5651e46d3cdb762d02d0bf37c9e592');
  await expect(page.locator('#hash-md5')).toHaveText('9e107d9d372bb6826bd81d3542a419d6');

  // Verify checksum match status
  await expect(page.locator('#verify-status')).toBeVisible();
  await expect(page.locator('#verify-badge')).toHaveText('MATCH');

  // Test custom input string
  await page.fill('#hash-input-text', 'hello world');
  await expect(page.locator('#hash-sha256')).toHaveText('b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9');
  await expect(page.locator('#hash-md5')).toHaveText('5eb63bbbe01eeed093cb22bb8f5acdc3');

  // Test format toggles (Hex Upper -> Base64 -> Hex Lower)
  await page.click('#btn-toggle-format');
  await expect(page.locator('#hash-sha256')).toHaveText('B94D27B9934D3E08A52E52D7DA7DABFAC484EFE37A5380EE9088F7ACE2EFCDE9');
  await page.click('#btn-toggle-format');
  await expect(page.locator('#hash-sha256')).toHaveText('uU0nuZNNPgilLlLX2n2r+sSE7+N6U4DukIj3rOLvzek=');

  // Switch back to Lowercase Hex
  await page.click('#btn-toggle-format');

  // Test HMAC calculation
  await page.check('#enable-hmac');
  await page.fill('#hmac-key', 'secret');
  await expect(page.locator('#hash-sha256')).not.toHaveText('b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9');

  expect(errors).toEqual([]);
});

test('cron-expression-builder parses expressions, updates visual controls and predicts next executions', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/cron-expression-builder/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify default cron expression explanation
  const cronInput = page.locator('#cron-input');
  await expect(cronInput).toHaveValue('0 0 * * *');
  await expect(page.locator('#explanation-text')).toContainText('Runs at minute 0, at 00:00.');

  // Click preset "Workdays at 9 AM"
  await page.click('#btn-preset-workdays');
  await expect(cronInput).toHaveValue('0 9 * * 1-5');
  await expect(page.locator('#explanation-text')).toContainText('on workdays');

  // Verify next 5 executions list rendered
  const nextRuns = page.locator('#next-runs-list li');
  await expect(nextRuns).toHaveCount(5);

  // Test custom input
  await page.fill('#cron-input', '*/15 * * * *');
  await expect(page.locator('#explanation-text')).toContainText('every 15 minutes');

  expect(errors).toEqual([]);
});

test('regex-tester matches patterns, handles flag toggles, sample presets and replacements', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/regex-tester/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify default email sample loaded
  const patternInput = page.locator('#regex-pattern');
  await expect(patternInput).not.toBeEmpty();
  await expect(page.locator('#stat-count')).not.toHaveText('Matches: 0');

  // Load URL Preset
  await page.click('#btn-preset-url');
  await expect(page.locator('#stat-count')).toContainText('Matches: 2');
  await expect(page.locator('#replacement-output')).toContainText('[URL:');

  // Test custom pattern & replacement
  await page.fill('#regex-pattern', '(\\w+)@(\\w+\\.\\w+)');
  await page.fill('#test-string', 'contact user@example.com for help');
  await page.fill('#replace-string', '$1 AT $2');
  await expect(page.locator('#replacement-output')).toContainText('user AT example.com');

  // Verify capture groups table rendered $1 and $2
  const groupsTable = page.locator('#groups-table-body tr');
  await expect(groupsTable).toHaveCount(1);
  await expect(groupsTable.first()).toContainText('$1: user');
  await expect(groupsTable.first()).toContainText('$2: example.com');

  // Test invalid regex error state
  await page.fill('#regex-pattern', '([a-z');
  await expect(page.locator('#status-error')).toBeVisible();

  expect(errors).toEqual([]);
});

test('uuid-generator generates batch IDs and inspects UUID v7 timestamp', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/uuid-generator/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify default v4 batch generation
  const output = page.locator('#output-text');
  await expect(output).not.toBeEmpty();
  const text = await output.inputValue();
  const lines = text.trim().split('\n');
  expect(lines.length).toBe(10);

  // Switch to UUID v7
  await page.selectOption('#id-type', 'v7');
  await page.click('#btn-generate');
  const v7Text = await output.inputValue();
  const v7First = v7Text.trim().split('\n')[0];

  // Inspect the generated UUID v7
  await page.fill('#inspect-input', v7First);
  await expect(page.locator('#insp-format')).toHaveText('UUID v7');
  await expect(page.locator('#insp-date')).not.toHaveText('-');

  expect(errors).toEqual([]);
});



// ---- image utility: the pieces that regressed or were newly added ----
test('image utility: icons render, single landmark, target-size compression works', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/free-online-image-utility-tool/');

  // every icon must resolve to a symbol in the inline sprite (they used to be empty boxes:
  // the markup referenced a Lucide library that was never loaded on the page)
  const iconState = await page.evaluate(() => {
    const icons = [...document.querySelectorAll('.iu-icon')];
    return {
      total: icons.length,
      resolved: icons.filter((s) => {
        const href = s.querySelector('use')?.getAttribute('href');
        return href && document.querySelector(href);
      }).length,
      deadLucide: document.querySelectorAll('.lucide').length,
    };
  });
  expect(iconState.total).toBeGreaterThan(10);
  expect(iconState.resolved).toBe(iconState.total);
  expect(iconState.deadLucide).toBe(0);

  // ToolLayout owns the only <main>
  await expect(page.locator('main')).toHaveCount(1);

  // load an image, then compress it to a byte budget
  const result = await page.evaluate(async () => {
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const cv = document.createElement('canvas');
    cv.width = 600;
    cv.height = 400;
    const g = cv.getContext('2d')!;
    for (let i = 0; i < 3000; i++) {
      g.fillStyle = `hsl(${Math.random() * 360},70%,${30 + Math.random() * 50}%)`;
      g.fillRect(Math.random() * 600, Math.random() * 400, 14, 14);
    }
    const blob: Blob = await new Promise((r) => cv.toBlob((b) => r(b!), 'image/png'));
    const dt = new DataTransfer();
    dt.items.add(new File([blob], 'probe.png', { type: 'image/png' }));
    const input = document.getElementById('file-input') as HTMLInputElement;
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    await wait(1200);

    const estimateOnLoad = document.getElementById('estimated-size')!.textContent!;

    // border preview must predict the applied result (it used to stroke inside the canvas
    // while Apply grew it, so the preview showed the wrong output size)
    const canvas = document.getElementById('canvas') as HTMLCanvasElement;
    (document.querySelector('[data-tool="border"]') as HTMLElement).click();
    await wait(150);
    const bw = document.getElementById('border-width') as HTMLInputElement;
    bw.value = '20';
    bw.dispatchEvent(new Event('input', { bubbles: true }));
    await wait(400);
    const previewSize = `${canvas.width}x${canvas.height}`;
    (document.getElementById('apply-border-btn') as HTMLElement).click();
    await wait(900);
    const appliedSize = `${canvas.width}x${canvas.height}`;

    // compress to 40 KB
    (document.getElementById('target-size-enabled') as HTMLElement).click();
    (document.getElementById('target-size-kb') as HTMLInputElement).value = '40';
    (document.getElementById('find-quality-btn') as HTMLElement).click();
    await wait(3500);
    const quality = Number((document.getElementById('convert-quality') as HTMLInputElement).value);
    const format = (document.getElementById('convert-format') as HTMLSelectElement).value;
    const t = document.createElement('canvas');
    t.width = canvas.width;
    t.height = canvas.height;
    t.getContext('2d')!.drawImage(canvas, 0, 0);
    const out: Blob = await new Promise((r) => t.toBlob((b) => r(b!), format, quality / 100));
    return { estimateOnLoad, previewSize, appliedSize, quality, format, bytes: out.size };
  });

  expect(result.estimateOnLoad).not.toBe('N/A'); // estimate used to stay N/A until a control moved
  expect(result.previewSize).toBe(result.appliedSize);
  expect(result.format).toBe('image/jpeg'); // PNG can't hit a size target, so it switches
  expect(result.bytes).toBeLessThanOrEqual(40 * 1024);
  expect(errors).toEqual([]);
});

test('curl-to-code converts commands to multiple target languages', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/curl-to-code/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify initial sample code generates JS fetch
  const codeOutput = page.locator('#code-output');
  await expect(codeOutput).toContainText('fetch(');

  // Switch to Python Requests
  await page.click('button[data-lang="python-requests"]');
  await expect(codeOutput).toContainText('import requests');
  await expect(codeOutput).toContainText('requests.post');

  // Switch to Go
  await page.click('button[data-lang="go"]');
  await expect(codeOutput).toContainText('package main');
  await expect(codeOutput).toContainText('http.NewRequest');

  // Test custom cURL input
  await page.fill(
    '#curl-input',
    'curl -X PUT "https://api.example.com/items/42" -H "X-API-Key: secret123" -d \'{"status":"active"}\''
  );
  await page.click('button[data-lang="fetch"]');
  await expect(codeOutput).toContainText("method: 'PUT'");
  await expect(codeOutput).toContainText('"X-API-Key": "secret123"');
  await expect(codeOutput).toContainText('"status": "active"');

  expect(errors).toEqual([]);
});

test('compound-interest-calculator calculates future wealth and updates chart/table', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/compound-interest-calculator/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify initial calculation renders
  const futureVal = page.locator('#res-future-value');
  await expect(futureVal).toBeVisible();
  const initialText = await futureVal.innerText();
  expect(initialText).toContain('$');

  // Verify schedule table has 25 rows initially
  await expect(page.locator('#table-body tr')).toHaveCount(25);

  // Switch to HYSA preset
  await page.click('button[data-preset="hysa"]');
  await expect(page.locator('#rate-display')).toHaveText('4.5%');
  await expect(page.locator('#years-display')).toHaveText('5 Years');
  await expect(page.locator('#table-body tr')).toHaveCount(5);

  // Test custom input calculation
  await page.fill('#initial-principal', '20000');
  await page.fill('#monthly-contribution', '500');
  await page.fill('#investment-years', '10');
  await page.dispatchEvent('#investment-years', 'input');

  await expect(page.locator('#table-body tr')).toHaveCount(10);
  const updatedText = await futureVal.innerText();
  expect(updatedText).not.toBe(initialText);

  // Verify SVG chart path is rendered
  const balancePath = page.locator('#chart-line-balance');
  const pathD = await balancePath.getAttribute('d');
  expect(pathD?.length).toBeGreaterThan(10);

  expect(errors).toEqual([]);
});

test('pdf-merger-splitter loads sample files, reorders, and splits client-side', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/pdf-merger-splitter/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Click sample demo PDFs button
  await page.click('#btn-demo-pdfs');
  await page.waitForTimeout(500);

  // Verify merge list rendered with 2 documents
  const items = page.locator('#merge-file-items .file-item');
  await expect(items).toHaveCount(2);
  await expect(page.locator('#merge-file-count')).toHaveText('2');
  await expect(page.locator('#merge-total-pages')).toHaveText('3');

  // Reorder documents (move down first doc)
  await page.click('#merge-file-items .btn-move-down >> nth=0');
  const firstDocName = await page.locator('#merge-file-items .file-meta-name >> nth=0').innerText();
  expect(firstDocName).toContain('Sample-Report-Part-2.pdf');

  // Switch to Split tab
  await page.click('#tab-split');
  await expect(page.locator('#split-card-container')).toBeVisible();
  await expect(page.locator('#split-doc-name')).toContainText('Sample-Report-Part-1.pdf');
  await expect(page.locator('#split-doc-pages')).toHaveText('2');

  // Verify toast appears on test split download trigger
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#btn-split-action'),
  ]);
  expect(download.suggestedFilename()).toContain('.pdf');

  expect(errors).toEqual([]);
});

test('guess-the-logo gameplay, streak display, and all difficulty mode work cleanly', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/guess-the-logo/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Select 'all' difficulty
  await page.click('#diffAll');
  await page.click('#startGameBtn');

  // Verify game screen is active and logo image loaded
  await expect(page.locator('#gameScreen')).toHaveClass(/active/);
  const logo = page.locator('#logoImg');
  await expect(logo).toBeVisible();

  // Verify options are rendered
  const options = page.locator('#optionsContainer .btn-option');
  await expect(options).toHaveCount(4);

  // Click an option button
  await options.first().click();
  await expect(page.locator('#feedbackMessage')).toBeVisible();

  expect(errors).toEqual([]);
});

test('jee-mains-mock-test launches exam, handles CBT option selection, submits and renders solutions', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/jee-mains-mock-test-free-online/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify start screen is visible and solutions page link exists
  const startCard = page.locator('#jee-view-start');
  await expect(startCard).toBeVisible();
  const solLink = page.locator('a[href="/tools/jee-mains-mock-test-free-online/2024_mains_jan_27_s1/"]');
  await expect(solLink.first()).toBeVisible();

  // Verify Android app link is present
  const appLinks = page.locator('a[href="https://play.google.com/store/apps/details?id=in.ni18.jeemocktest"]');
  expect(await appLinks.count()).toBeGreaterThan(0);

  // Click start exam
  await page.click('#btn-start-exam');
  await expect(page.locator('#jee-view-exam')).toBeVisible();
  await expect(page.locator('#current-q-label')).toContainText('Question 1');

  // Verify option row has radio button input
  const firstOption = page.locator('.jee-option-row').first();
  const radioInput = firstOption.locator('input[type="radio"]');
  await expect(radioInput).toBeAttached();
  expect(await radioInput.isChecked()).toBe(false);

  // Select an option and check that radio becomes checked and row has .selected
  await firstOption.click();
  await expect(firstOption).toHaveClass(/selected/);
  expect(await radioInput.isChecked()).toBe(true);

  // Palette button for Q1 should now show answered (green)
  const q1PaletteBtn = page.locator('#jee-palette-grid .jee-q-btn').first();
  await expect(q1PaletteBtn).toHaveClass(/jee-p-badge--ans/);

  // Test Clear Response
  await page.click('#btn-clear-response');
  await expect(firstOption).not.toHaveClass(/selected/);
  expect(await radioInput.isChecked()).toBe(false);

  // Re-select option
  await firstOption.click();
  await expect(firstOption).toHaveClass(/selected/);

  // Click Save & Next
  await page.click('#btn-save-next');
  await expect(page.locator('#current-q-label')).toContainText('Question 2');

  // Switch to Chemistry tab
  await page.click('#tab-chem');
  await expect(page.locator('#current-q-section')).toContainText('Chemistry');

  // Switch to Mathematics tab
  await page.click('#tab-math');
  await expect(page.locator('#current-q-section')).toContainText('Mathematics');

  // Open Submit modal and confirm submit
  await page.click('#btn-submit-exam-top');
  await expect(page.locator('#jee-modal-submit')).toBeVisible();
  await page.click('#btn-confirm-submit');

  // Verify result view, scorecard and solutions rendered
  await expect(page.locator('#jee-view-result')).toBeVisible();
  await expect(page.locator('#res-total-score')).toBeVisible();
  await expect(page.locator('.jee-solution-card')).toHaveCount(90);

  expect(errors).toEqual([]);
});

test('jee-mains-solutions page loads all 90 questions with KaTeX, filters, and CTAs', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/tools/jee-mains-mock-test-free-online/2024_mains_jan_27_s1/');
  await expect(page.locator('.site-header')).toBeVisible();

  // Verify h1 and breadcrumbs
  await expect(page.locator('h1')).toContainText('JEE Mains 2024 27 Jan Shift 1 Question Paper & Solutions');
  await expect(page.locator('.jee-breadcrumbs')).toBeVisible();

  // Verify all 90 question cards exist
  const cards = page.locator('.jee-q-card');
  await expect(cards).toHaveCount(90);

  // Verify correct answers and explanations exist
  const correctBadges = page.locator('.jee-correct-badge, .jee-num-sol-val');
  expect(await correctBadges.count()).toBeGreaterThanOrEqual(90);

  // Test subject filter (Physics -> 30)
  await page.click('.jee-filter-tab[data-filter="physics"]');
  const visiblePhysics = page.locator('.jee-q-card:not(.is-hidden)');
  await expect(visiblePhysics).toHaveCount(30);

  // Test reset filter
  await page.click('.jee-filter-tab[data-filter="all"]');
  await expect(page.locator('.jee-q-card:not(.is-hidden)')).toHaveCount(90);

  // Test real-time search
  await page.fill('#sol-search-input', 'circuit');
  const visibleSearch = await page.locator('.jee-q-card:not(.is-hidden)').count();
  expect(visibleSearch).toBeGreaterThan(0);
  expect(visibleSearch).toBeLessThan(90);

  // Clear search
  await page.fill('#sol-search-input', '');

  // Verify links to CBT test and Android app
  const cbtLink = page.locator('a[href="/tools/jee-mains-mock-test-free-online/"]');
  expect(await cbtLink.count()).toBeGreaterThanOrEqual(2);

  const playStoreLink = page.locator('a[href="https://play.google.com/store/apps/details?id=in.ni18.jeemocktest"]');
  expect(await playStoreLink.count()).toBeGreaterThanOrEqual(2);

  // Ensure vendored KaTeX assets are used (no CDN dependency)
  const cdnKatexLinks = await page.locator('link[href*="cdn.jsdelivr.net"], script[src*="cdn.jsdelivr.net"]').count();
  expect(cdnKatexLinks).toBe(0);

  expect(errors).toEqual([]);
});

const INFO_ROUTES = [
  '/privacy/',
  '/terms/',
  '/contact/',
  '/es/privacy/',
  '/es/terms/',
  '/es/contact/',
  '/fr/privacy/',
  '/fr/terms/',
  '/fr/contact/',
];

for (const route of INFO_ROUTES) {
  test(`info page loads cleanly and fits mobile: ${route}`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 320, height: 640 });
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.site-footer a[href$="privacy/"]')).toBeVisible();
    await expect(page.locator('.site-footer a[href$="terms/"]')).toBeVisible();
    await expect(page.locator('.site-footer a[href$="contact/"]')).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `horizontal overflow on ${route} at 320px`).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

test('footer legal & support links are present on homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.site-footer a[href="/privacy/"]')).toBeVisible();
  await expect(page.locator('.site-footer a[href="/terms/"]')).toBeVisible();
  await expect(page.locator('.site-footer a[href="/contact/"]')).toBeVisible();
  await expect(page.locator('a[href="/tools/exam-photo-signature-maker/"]')).toBeVisible();
  await expect(page.locator('a[href="/tools/har-viewer-sanitizer/"]')).toBeVisible();
});

for (const route of [
  '/tools/exam-photo-signature-maker/',
  '/es/tools/redimensionador-foto-firma-examen/',
  '/fr/tools/redimensionneur-photo-signature-examen/',
]) {
  test(`exam-photo-signature-maker resizes sample photo & signature cleanly on 320px: ${route}`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);

    await page.click('#ep-sample-photo');
    await expect(page.locator('#ep-out-meta')).toContainText('200×230 px');
    await expect(page.locator('#ep-download-link')).toHaveAttribute('aria-disabled', 'false');

    await page.selectOption('#ep-preset', 'jee-neet-photo');
    await page.check('#ep-strip-enable');
    await page.fill('#ep-cand-name', 'TEST USER');
    await page.fill('#ep-cand-date', '29-11-2026');
    await expect(page.locator('#ep-out-meta')).toContainText('276×354 px');

    await page.click('#ep-sample-sign');
    await expect(page.locator('#ep-out-meta')).toContainText('140×60 px');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

for (const route of [
  '/tools/har-viewer-sanitizer/',
  '/es/tools/visor-sanitizador-har/',
  '/fr/tools/visionneuse-assainisseur-har/',
]) {
  test(`har-viewer-sanitizer inspects, filters, and redacts secrets cleanly on 320px: ${route}`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);

    await page.click('#har-load-sample');
    await expect(page.locator('#har-kpi-req')).toHaveText('4');
    const secCount = Number(await page.locator('#har-kpi-sec').textContent());
    expect(secCount).toBeGreaterThanOrEqual(4);
    await expect(page.locator('#har-tbody tr')).toHaveCount(4);

    // Filter to error responses (401)
    await page.selectOption('#har-status-filter', 'err');
    await expect(page.locator('#har-tbody tr')).toHaveCount(1);
    await expect(page.locator('#har-tbody')).toContainText('401');

    // Reset filter and inspect entry #2 (index 1, Authorization Bearer JWT)
    await page.selectOption('#har-status-filter', 'all');
    await page.locator('#har-tbody tr').nth(1).locator('button').click();
    await expect(page.locator('#har-inspector-body')).toContainText('[REDACTED]');

    // Verify disabling sanitizer preview reveals raw token locally
    await page.uncheck('#preview-sanitized');
    await expect(page.locator('#har-inspector-body')).toContainText('eyJhbGci');
    await page.check('#preview-sanitized');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

