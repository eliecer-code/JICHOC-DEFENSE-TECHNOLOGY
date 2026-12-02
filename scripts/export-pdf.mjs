import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const PORT = 4174;
const TOTAL_SCENES = 9;
const VIEWPORT = { width: 1920, height: 1080 };

const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDir, '..');
const serveScript = resolve(scriptDir, 'serve.mjs');
const distEntry = resolve(projectRoot, 'dist/index.html');

function parseCliArgs() {
  const compact = process.argv.includes('--compact');
  const outIdx = process.argv.indexOf('--out');
  const outPath =
    outIdx >= 0 && process.argv[outIdx + 1]
      ? resolve(process.cwd(), process.argv[outIdx + 1])
      : resolve(projectRoot, 'artifacts/v3-comparison/JICHOC_Presentacion_Inmersiva_V3.pdf');
  return { compact, outPath };
}

function getSceneViews(sceneNum, compact) {
  if (compact) {
    return [{ label: 'Vista principal', apply: async () => {} }];
  }

  switch (sceneNum) {
    case 1:
      return [{ label: 'Apertura JICHOC DEFENSE TECHNOLOGY', apply: async () => {} }];
    case 2:
      return [
        { label: 'Portafolio tecnológico', apply: async () => {} },
        {
          label: 'Destacado OSRF SHIELD',
          apply: async (page) => {
            await page.getByRole('heading', { level: 2, name: 'OSRF SHIELD', exact: true }).hover();
          },
        },
        {
          label: 'Destacado OSRF INTELLIGENCE',
          apply: async (page) => {
            await page.getByRole('heading', { level: 2, name: 'OSRF INTELLIGENCE', exact: true }).hover();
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
        { code: 'ETAPA 01', aria: 'ETAPA 01: Observación aérea y representación virtual' },
        { code: 'ETAPA 02', aria: 'ETAPA 02: Tecnología de radiofrecuencia' },
        { code: 'ETAPA 03', aria: 'ETAPA 03: Plataformas UAV' },
      ].map(({ code, aria }) => ({
        label: `OSRF SHIELD · ${code}`,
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
      return ['Tecnología de radiofrecuencia', 'Plataformas UAV'].map((label) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: label, exact: true }).click();
        },
      }));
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
      return [{ label: 'Simulación y reconstrucción espacio-temporal 4D (X · Y · Z · T)', apply: async () => {} }];
    case 9:
      return [
        { label: 'Unidad del ecosistema', aria: 'Integrar ecosistema en OSRF + IA' },
        { label: 'OSRF SHIELD', aria: 'OSRF SHIELD' },
        { label: 'OSRF INTELLIGENCE', aria: 'OSRF INTELLIGENCE' },
        { label: 'Simulation Lab', aria: 'Simulation Lab' },
        { label: 'Research Center', aria: 'Research Center' },
      ].map(({ label, aria }) => ({
        label: `JICHOC TECHNOLOGY CENTER · ${label}`,
        apply: async (page) => {
          await page.getByRole('button', { name: aria, exact: true }).click();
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

async function main() {
  try {
    await stat(distEntry);
  } catch {
    console.error('No se encontró dist/index.html. Ejecute `npm run build` primero.');
    process.exit(1);
  }

  const { compact, outPath } = parseCliArgs();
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
    const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1 });
    const page = await context.newPage();

    const slidesImgs = [];
    const outlineScenes = [];

    for (let sceneNum = 1; sceneNum <= TOTAL_SCENES; sceneNum++) {
      const id = String(sceneNum).padStart(2, '0');
      await page.goto(`${baseUrl}/#${id}`, { waitUntil: 'networkidle' });
      const h1 = page.getByRole('heading', { level: 1 });
      await h1.waitFor({ state: 'visible', timeout: 10_000 });
      await page.evaluate(() => document.fonts.ready);
      await page.locator('.stage-3d canvas').first().waitFor({ state: 'visible', timeout: 8_000 });

      const sceneTitle = (await h1.innerText()).replace(/\s+/g, ' ').trim();
      const views = getSceneViews(sceneNum, compact);
      const firstPageIdx = slidesImgs.length;
      const viewEntries = [];

      for (let vIdx = 0; vIdx < views.length; vIdx++) {
        const view = views[vIdx];
        await view.apply(page);
        await page.waitForTimeout(260);
        const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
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
      await page.goto('about:blank');
    }

    await page.setContent(
      `<!doctype html><html><head><style>
        @page { size: 1920px 1080px; margin: 0; }
        html, body { margin: 0; padding: 0; background: #080F1C; }
        .p { width: 1920px; height: 1080px; page-break-after: always; break-after: page; overflow: hidden; }
        .p:last-child { page-break-after: auto; break-after: auto; }
        img { display: block; width: 1920px; height: 1080px; }
      </style></head><body>${slidesImgs.map((src) => `<div class="p"><img src="${src}"/></div>`).join('')}</body></html>`,
      { waitUntil: 'load' },
    );

    const rawPdfPath = resolve(tempDir, 'raw.pdf');
    await page.pdf({
      path: rawPdfPath,
      width: '1920px',
      height: '1080px',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    });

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
      'w.add_metadata({"/Title": "JICHOC DEFENSE TECHNOLOGY - V3", "/Author": "JICHOC CONSULTORIA S.A.S."})',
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
