import { execFileSync, spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const PORT = 4174;
const TOTAL_SCENES = 12;
const VIEWPORT = { width: 1920, height: 1080 };

const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDir, '..');
const serveScript = resolve(scriptDir, 'serve.mjs');
const distEntry = resolve(projectRoot, 'dist/index.html');

function parseCliArgs() {
  const compact = process.argv.includes('--compact');
  const outIdx = process.argv.indexOf('--out');
  const previewIdx = process.argv.indexOf('--preview-dir');

  const outPath =
    outIdx >= 0 && process.argv[outIdx + 1]
      ? resolve(process.cwd(), process.argv[outIdx + 1])
      : resolve(projectRoot, 'JICHOC_Presentacion_OSRF_SHIELD_INTELLIGENCE_V3.pdf');

  const previewDir =
    previewIdx >= 0 && process.argv[previewIdx + 1]
      ? resolve(process.cwd(), process.argv[previewIdx + 1])
      : null;

  return { compact, outPath, previewDir };
}

function getSceneViews(sceneNum, compact) {
  if (compact) {
    return [{ label: 'Vista principal', apply: async () => {} }];
  }

  switch (sceneNum) {
    case 1:
      return [
        {
          label: 'Portada institucional',
          apply: async (page) => {
            await page.mouse.move(10, 10);
          },
        },
      ];
    case 2:
      return [
        {
          label: 'Vista general del portafolio',
          apply: async (page) => {
            await page.mouse.move(10, 10);
          },
        },
        {
          label: 'OSRF SHIELD',
          // ponytail: hover sobre el ancla (nunca click, para permanecer en lámina 02)
          apply: async (page) => {
            await page.locator('.portfolio-anchor').nth(0).hover();
          },
        },
        {
          label: 'OSRF INTELLIGENCE',
          apply: async (page) => {
            await page.locator('.portfolio-anchor').nth(1).hover();
          },
        },
      ];
    case 3:
      return ['Núcleo OSRF + IA', 'OSRF SHIELD', 'OSRF INTELLIGENCE'].map((label) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: label, exact: true }).click();
        },
      }));
    case 4:
      return [
        {
          label: 'ETAPA 01 · Observación aérea y representación virtual',
          aria: 'ETAPA 01: Observación aérea y representación virtual',
        },
        {
          label: 'ETAPA 02 · Tecnología de radiofrecuencia',
          aria: 'ETAPA 02: Tecnología de radiofrecuencia',
        },
        {
          label: 'ETAPA 03 · Plataformas UAV',
          aria: 'ETAPA 03: Plataformas UAV',
        },
      ].map(({ label, aria }) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: aria, exact: true }).click();
        },
      }));
    case 5:
      return ['Vista panorámica', 'Complejo principal', 'Corredor topográfico', 'Perspectiva cenital'].map((label) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: label, exact: true }).click();
        },
      }));
    case 6:
      return [
        {
          label: 'Tecnología de radiofrecuencia',
          apply: async (page) => {
            await page.getByRole('button', { name: 'Tecnología de radiofrecuencia', exact: true }).click();
          },
        },
        {
          label: 'Plataformas UAV',
          apply: async (page) => {
            await page.getByRole('button', { name: 'Plataformas UAV', exact: true }).click();
          },
        },
      ];
    case 7:
      return [
        '01 · Observación inteligente',
        '02 · Reconocimiento de patrones',
        '03 · Razonamiento analítico',
        '04 · Formulación de hipótesis',
        '05 · Simulación espacio-temporal',
        '06 · Asesoramiento inteligente',
      ].map((label, idx) => ({
        label,
        apply: async (page) => {
          await page.locator('.pill-row .pill-btn').nth(idx).click();
        },
      }));
    case 8:
      return [
        '01 · Composición integrada',
        '02 · Separación de capas',
        '03 · Estructura tridimensional',
        '04 · Evolución temporal T',
        '05 · Reorganización espacial',
        '06 · Unidad espacio-temporal',
      ].map((label, idx) => ({
        label,
        apply: async (page) => {
          await page.locator('.pill-row .pill-btn').nth(idx).click();
        },
      }));
    case 9:
      return [
        { label: 'OSRF + IA · Ecosistema integrado', aria: 'Integrar ecosistema en OSRF + IA' },
        { label: 'OSRF SHIELD', aria: 'OSRF SHIELD' },
        { label: 'OSRF INTELLIGENCE', aria: 'OSRF INTELLIGENCE' },
        { label: 'Simulation Lab', aria: 'Simulation Lab' },
        { label: 'Research Center', aria: 'Research Center' },
      ].map(({ label, aria }) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: aria, exact: true }).click();
        },
      }));
    case 10:
      return ['Arquitectura modular', 'Supervisión humana', 'Escalabilidad institucional'].map((label) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: label, exact: true }).click();
        },
      }));
    case 11:
      return [
        'FASE 01 · Entorno virtual interactivo',
        'FASE 02 · RF e inteligencia analítica',
        'FASE 03 · UAV y simulación 4D',
        'FASE 04 · Technology Center',
      ].map((label) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: label, exact: true }).click();
        },
      }));
    case 12:
      return ['Sesión técnica ejecutiva', 'Alianza de desarrollo', 'Adopción modular temprana'].map((label) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: label, exact: true }).click();
        },
      }));
    default:
      return [{ label: 'Vista principal', apply: async () => {} }];
  }
}

async function waitForServer(url, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.status === 200) return;
    } catch {
      // Starting up
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`El servidor local no respondió en ${url} antes de ${timeoutMs} ms.`);
}

async function waitForAnimationFrames(page, frames = 2) {
  await page.evaluate(
    (count) =>
      new Promise((resolveFrames) => {
        let remaining = count;
        const step = () => {
          remaining -= 1;
          if (remaining <= 0) resolveFrames();
          else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    frames,
  );
}

async function applyPdfPresentationMode(page) {
  await page.addStyleTag({
    content: `
      .micro-dock, .notice-toast { display: none !important; }
      .pdf-view-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: var(--font-mono);
        font-size: var(--text-meta);
        color: var(--muted);
        letter-spacing: 0.06em;
        white-space: nowrap;
      }
      .pdf-view-badge strong {
        color: var(--accent);
        font-weight: 500;
      }
      .pdf-view-badge:empty { display: none; }
    `,
  });
}

async function syncPdfViewBadge(page, idx, total, label) {
  await page.evaluate(
    ({ viewIndex, viewTotal, viewLabel }) => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      const footer = document.querySelector('.perim-bottom');
      if (!footer) return;
      let badge = footer.querySelector('.pdf-view-badge');
      if (!badge) {
        badge = document.createElement('div');
        badge.className = 'pdf-view-badge tabular';
        footer.appendChild(badge);
      }
      if (viewTotal <= 1) {
        badge.textContent = '';
        return;
      }
      badge.replaceChildren();
      const counter = document.createElement('strong');
      counter.textContent = `${String(viewIndex).padStart(2, '0')} / ${String(viewTotal).padStart(2, '0')}`;
      const text = document.createElement('span');
      text.textContent = `· ${viewLabel}`;
      badge.append(counter, text);
    },
    { viewIndex: idx + 1, viewTotal: total, viewLabel: label },
  );
}

async function main() {
  try {
    await stat(distEntry);
  } catch {
    console.error('No se encontró dist/index.html. Ejecute `npm run build` primero.');
    process.exit(1);
  }

  const { compact, outPath, previewDir } = parseCliArgs();
  if (previewDir) {
    await mkdir(previewDir, { recursive: true });
  }

  const baseUrl = `http://127.0.0.1:${PORT}`;
  const server = spawn(process.execPath, [serveScript, '--port', String(PORT)], {
    cwd: projectRoot,
    stdio: ['ignore', 'ignore', 'pipe'],
  });

  const tempDir = await mkdtemp(resolve(tmpdir(), 'jichoc-v3-pdf-'));
  let browser;

  try {
    await waitForServer(baseUrl);
    browser = await chromium.launch({
      headless: true,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
    });
    const context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });

    const slidesImgs = [];
    const outlineScenes = [];

    for (let sceneNum = 1; sceneNum <= TOTAL_SCENES; sceneNum++) {
      const id = String(sceneNum).padStart(2, '0');
      const page = await context.newPage();
      try {
        await page.goto(`${baseUrl}/#${id}`, { waitUntil: 'domcontentloaded' });
        const h1 = page.getByRole('heading', { level: 1 });
        await h1.waitFor({ state: 'visible', timeout: 30_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.locator('.stage-3d canvas').first().waitFor({ state: 'visible', timeout: 30_000 });
        await applyPdfPresentationMode(page);
        await page.waitForTimeout(180);
        await waitForAnimationFrames(page, 2);

        const sceneTitle = (await h1.innerText()).replace(/\s+/g, ' ').trim();
        const views = getSceneViews(sceneNum, compact);
        console.log(`[${id}/${TOTAL_SCENES}] ${sceneTitle} (${views.length} ${views.length === 1 ? 'apartado' : 'apartados'})`);
        const firstPageIdx = slidesImgs.length;
        const viewEntries = [];

        for (let vIdx = 0; vIdx < views.length; vIdx++) {
          const view = views[vIdx];
          await view.apply(page);
          await syncPdfViewBadge(page, vIdx, views.length, view.label);
          await page.waitForTimeout(180);
          await waitForAnimationFrames(page, 2);

          const buf = await page.screenshot({
            type: 'jpeg',
            quality: 94,
            animations: 'disabled',
            timeout: 120_000,
          });
          if (previewDir) {
            const pNum = String(slidesImgs.length + 1).padStart(2, '0');
            const vNum = String(vIdx + 1).padStart(2, '0');
            await writeFile(resolve(previewDir, `p${pNum}-s${id}-v${vNum}.jpg`), buf);
          }

          slidesImgs.push(`data:image/jpeg;base64,${buf.toString('base64')}`);
          viewEntries.push({
            label: `${vIdx + 1}/${views.length} · ${view.label}`,
            pageIndex: slidesImgs.length - 1,
          });
        }

        outlineScenes.push({
          title: `${id} · ${sceneTitle}`,
          firstPageIdx,
          views: viewEntries,
        });
      } finally {
        await page.close();
      }
    }

    const pdfPage = await context.newPage();
    const rawPdfPath = resolve(tempDir, 'raw.pdf');
    try {
      await pdfPage.setContent(
        `<!doctype html><html><head><style>
          @page { size: 1920px 1080px; margin: 0; }
          html, body { margin: 0; padding: 0; background: #080F1C; }
          .p { width: 1920px; height: 1080px; page-break-after: always; break-after: page; overflow: hidden; }
          .p:last-child { page-break-after: auto; break-after: auto; }
          img { display: block; width: 1920px; height: 1080px; }
        </style></head><body>${slidesImgs.map((src) => `<div class="p"><img src="${src}"/></div>`).join('')}</body></html>`,
        { waitUntil: 'load' },
      );

      await pdfPage.pdf({
        path: rawPdfPath,
        width: '1920px',
        height: '1080px',
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
        timeout: 120_000,
      });
    } finally {
      await pdfPage.close();
    }

    const manifestPath = resolve(tempDir, 'manifest.json');
    await writeFile(manifestPath, JSON.stringify({ rawPdfPath, outPath, outlineScenes }), 'utf8');

    const finalizePy = [
      'import json, os, sys',
      'from PyPDF2 import PdfReader, PdfWriter',
      'with open(sys.argv[1], "r", encoding="utf-8") as f: m = json.load(f)',
      'os.makedirs(os.path.dirname(m["outPath"]), exist_ok=True)',
      'r = PdfReader(m["rawPdfPath"]); w = PdfWriter(); w.append(r, import_outline=False)',
      'for sc in m["outlineScenes"]:',
      '    p = w.add_outline_item(sc["title"], sc["firstPageIdx"])',
      '    if len(sc["views"]) > 1:',
      '        for vw in sc["views"]: w.add_outline_item(vw["label"], vw["pageIndex"], parent=p)',
      'w.add_metadata({"/Title": "JICHOC DEFENSE TECHNOLOGY - Presentacion Completa V3", "/Author": "JICHOC CONSULTORIA S.A.S."})',
      'with open(m["outPath"], "wb") as f: w.write(f)',
    ].join('\n');

    execFileSync('python', ['-c', finalizePy, manifestPath], { stdio: 'inherit' });
    console.log(`PDF V3 exportado en: ${outPath} (${slidesImgs.length} páginas)`);
  } finally {
    await browser?.close();
    server.kill();
    await rm(tempDir, { recursive: true, force: true });
  }
}

await main();
