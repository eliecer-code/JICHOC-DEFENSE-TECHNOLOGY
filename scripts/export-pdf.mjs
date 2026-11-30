import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const PORT = 4174;
const TOTAL_SCENES = 15;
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
      : resolve(projectRoot, 'JICHOC_Presentacion_OSRF_SHIELD_INTELLIGENCE_V2.pdf');
  return { compact, outPath };
}

function getSceneViews(sceneNum, compact) {
  if (compact) {
    return [{ label: 'Vista principal', apply: async () => {} }];
  }

  switch (sceneNum) {
    case 1:
      return [{ label: 'Portada institucional', apply: async () => {} }];
    case 2:
      return [
        {
          label: 'Registros dispersos',
          apply: async (page) => {
            await page.getByRole('button', { name: '1. Registros dispersos', exact: true }).click();
          },
        },
        {
          label: 'Estructurado por eje investigativo',
          apply: async (page) => {
            await page.getByRole('button', { name: '2. Estructurar por eje investigativo', exact: true }).click();
          },
        },
      ];
    case 3:
      return ['OE-01 · OSRF SHIELD', 'OE-02 · OSRF SHIELD', 'OE-03 · OSRF INTELLIGENCE', 'OE-04 · OSRF INTELLIGENCE', 'OE-05 · Cooperación CEDE6'].map(
        (label, idx) => ({
          label,
          apply: async (page) => {
            await page.locator('.objective-step').nth(idx).click();
          },
        }),
      );
    case 4:
      return ['Núcleo OSRF', 'Inteligencia Artificial', 'OSRF SHIELD', 'OSRF INTELLIGENCE', 'Pendiente científico'].map(
        (label) => ({
          label,
          apply: async (page) => {
            await page.getByRole('button', { name: label, exact: true }).click();
          },
        }),
      );
    case 5:
      return ['Etapa 01 · Observación', 'Etapa 02 · Protección RF', 'Etapa 03 · Plataformas UAV'].map((label, idx) => ({
        label,
        apply: async (page) => {
          await page.locator('.scene-content .pill-btn').nth(idx).click();
        },
      }));
    case 6:
      return [
        { id: 'EV-01', label: 'EV-01 · Sector Norte (Observado sintético)' },
        { id: 'EV-02', label: 'EV-02 · Corredor Valle (Simulado ilustrativo)' },
        { id: 'EV-03', label: 'EV-03 · Flanco Sur (Zona desconocida)' },
      ].map(({ id, label }) => ({
        label,
        apply: async (page) => {
          await page.getByRole('button', { name: id, exact: true }).click();
        },
      }));
    case 7:
      return [
        {
          label: 'Etapa 2 · Radiofrecuencia (RF)',
          apply: async (page) => {
            await page.getByRole('button', { name: 'Etapa 2 · Radiofrecuencia (RF)', exact: true }).click();
          },
        },
        {
          label: 'Etapa 3 · Plataformas UAV',
          apply: async (page) => {
            await page.getByRole('button', { name: 'Etapa 3 · Plataformas UAV', exact: true }).click();
          },
        },
      ];
    case 8:
      return [{ label: 'Validación y supervisión humana', apply: async () => {} }];
    case 9:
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
          await page.locator('.scene-content .pill-btn').nth(idx).click();
        },
      }));
    case 10:
      return [
        {
          label: 'DOC-01 + Consulta disponibilidad + Hipótesis A',
          apply: async (page) => {
            await page.getByRole('button', { name: 'DOC-01', exact: true }).click();
            await page.getByRole('button', { name: '¿Qué información tenemos disponible?', exact: true }).click();
            await page.getByRole('button', { name: 'Hipótesis A', exact: true }).click();
          },
        },
        {
          label: 'DOC-02 + Consulta hipótesis + Hipótesis B',
          apply: async (page) => {
            await page.getByRole('button', { name: 'DOC-02', exact: true }).click();
            await page.getByRole('button', { name: '¿Qué hipótesis pueden formularse?', exact: true }).click();
            await page.getByRole('button', { name: 'Hipótesis B', exact: true }).click();
          },
        },
        {
          label: 'DOC-03 + Consulta faltantes + Hipótesis C',
          apply: async (page) => {
            await page.getByRole('button', { name: 'DOC-03', exact: true }).click();
            await page.getByRole('button', { name: '¿Qué información hace falta?', exact: true }).click();
            await page.getByRole('button', { name: 'Hipótesis C', exact: true }).click();
          },
        },
        {
          label: 'DOC-01 + Recomendación del agente + Hipótesis C',
          apply: async (page) => {
            await page.getByRole('button', { name: 'DOC-01', exact: true }).click();
            await page.getByRole('button', { name: '¿Cuál es la recomendación del agente?', exact: true }).click();
            await page.getByRole('button', { name: 'Hipótesis C', exact: true }).click();
          },
        },
      ];
    case 11:
      return [
        ...['T0 08:30', 'T1 09:00', 'T2 09:18', 'T3 09:40', 'T4 10:00'].map((tLabel) => ({
          label: `Vista 3D · ${tLabel}`,
          apply: async (page) => {
            await page.getByRole('button', { name: 'Vista 3D (X, Y, Z)', exact: true }).click();
            await page.getByRole('button', { name: tLabel, exact: true }).click();
          },
        })),
        {
          label: 'Vista 2D Planta · Demanda 110 u / Capacidad 80 u',
          apply: async (page) => {
            await page.getByRole('button', { name: 'Vista 2D Planta', exact: true }).click();
            await page.getByRole('button', { name: 'T2 09:18', exact: true }).click();
            await page.getByLabel('Demanda del servicio').fill('110');
          },
        },
      ];
    case 12:
      return [{ label: 'Cuatro estaciones del Technology Center', apply: async () => {} }];
    case 13:
      return ['F1 · Requisitos y riesgos', 'F2 · Especificación y diseño', 'F3 · Demostradores', 'F4 · Pruebas comparadas', 'F5 · Decisión de continuidad'].map(
        (label, idx) => ({
          label,
          apply: async (page) => {
            await page.locator('.scene-content svg g circle').nth(idx).click({ force: true });
            await page.locator('.panel-float .t-h2').filter({ hasText: `F${idx + 1} ·` }).waitFor({ state: 'visible', timeout: 5_000 });
          },
        }),
      );
    case 14:
      return [
        'Meses 1–3 · Requisitos y riesgos',
        'Meses 4–6 · Especificación y diseño',
        'Meses 7–10 · Demostradores',
        'Meses 11–14 · Evaluación controlada',
        'Meses 15–18 · Revisión y cierre',
      ].map((label, idx) => ({
        label,
        apply: async (page) => {
          await page.locator('.timeline-node').nth(idx).click();
        },
      }));
    case 15:
      return [{ label: 'Mesa técnica exploratoria y cierre', apply: async () => {} }];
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
      // Server starting up
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`El servidor local no respondió en ${url} antes de ${timeoutMs} ms.`);
}

async function waitForWebGLSettle(page) {
  await page.evaluate(
    () =>
      new Promise((resolveFrame) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolveFrame(undefined)));
      }),
  );
  await page.waitForTimeout(200);
}

async function main() {
  try {
    await stat(distEntry);
  } catch {
    console.error('No se encontró dist/index.html. Ejecute `npm run build` antes de exportar el PDF.');
    process.exit(1);
  }

  const { compact, outPath } = parseCliArgs();
  const baseUrl = `http://127.0.0.1:${PORT}`;
  const server = spawn(process.execPath, [serveScript, '--port', String(PORT)], {
    cwd: projectRoot,
    stdio: ['ignore', 'ignore', 'pipe'],
  });

  let serverStderr = '';
  server.stderr.on('data', (chunk) => {
    serverStderr += chunk.toString();
  });

  const tempDir = await mkdtemp(resolve(tmpdir(), 'jichoc-pdf-'));
  let browser;

  try {
    await waitForServer(baseUrl);

    browser = await chromium.launch({
      headless: true,
      args: [
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-webgl',
        '--ignore-gpu-blocklist',
      ],
    });

    const context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });

    const slidesHtml = [];
    const outlineScenes = [];

    for (let sceneNum = 1; sceneNum <= TOTAL_SCENES; sceneNum++) {
      const id = String(sceneNum).padStart(2, '0');
      await page.goto(`${baseUrl}/#${id}`, { waitUntil: 'networkidle' });
      const h1 = page.getByRole('heading', { level: 1 });
      await h1.waitFor({ state: 'visible', timeout: 10_000 });
      await page.evaluate(() => document.fonts.ready);

      const sceneTitle = (await h1.innerText()).replace(/\s+/g, ' ').trim();
      const hasBgCanvas = (await page.locator('.scene-bg-canvas').count()) > 0;
      let hasWebGLCanvas = false;

      if (hasBgCanvas) {
        try {
          await page.locator('.scene-bg-canvas .stage-3d canvas').first().waitFor({
            state: 'attached',
            timeout: 4_000,
          });
          hasWebGLCanvas = true;
        } catch {
          hasWebGLCanvas = false;
        }
      }

      const views = getSceneViews(sceneNum, compact);
      const firstPageIdx = slidesHtml.length;
      const viewEntries = [];

      for (let vIdx = 0; vIdx < views.length; vIdx++) {
        const view = views[vIdx];
        await view.apply(page);
        await page.waitForTimeout(80);

        let bgDataUri = null;
        if (hasWebGLCanvas) {
          await waitForWebGLSettle(page);
          await page.evaluate(() => {
            const style = document.createElement('style');
            style.id = '__pdf-bg-only';
            style.textContent =
              '.perim-top, .perim-bottom, .scene-content, .micro-progress-track { display: none !important; }';
            document.head.appendChild(style);
          });
          await page.evaluate(
            () =>
              new Promise((resolveFrame) => {
                const bg = document.querySelector('.scene-bg-canvas');
                if (!bg) return resolveFrame(undefined);
                bg.style.width = '1919px';
                requestAnimationFrame(() => {
                  bg.style.width = '100vw';
                  requestAnimationFrame(() => resolveFrame(undefined));
                });
              }),
          );

          const bgJpeg = await page.screenshot({ type: 'jpeg', quality: 92, timeout: 60_000 });
          bgDataUri = `data:image/jpeg;base64,${bgJpeg.toString('base64')}`;
          await page.evaluate(() => {
            document.getElementById('__pdf-bg-only')?.remove();
            const bg = document.querySelector('.scene-bg-canvas');
            if (bg) bg.style.width = '';
          });
        }

        const subLabel = views.length > 1 ? `Vista ${vIdx + 1}/${views.length} · ${view.label}` : null;
        const slideHtml = await page.evaluate(
          ({ bgSrc, badgeText }) => {
            const deck = document.querySelector('.deck');
            if (!deck) return '';
            const clone = deck.cloneNode(true);

            // Preserve live input and range slider values across innerHTML serialization.
            const liveInputs = deck.querySelectorAll('input');
            const clonedInputs = clone.querySelectorAll('input');
            clonedInputs.forEach((el, idx) => {
              const live = liveInputs[idx];
              if (live) el.setAttribute('value', live.value);
            });

            clone.querySelector('.micro-dock')?.remove();

            if (bgSrc) {
              clone.querySelector('.scene-bg-canvas')?.remove();
              const img = document.createElement('img');
              img.className = '__pdf-bg-img';
              img.alt = '';
              img.src = bgSrc;
              clone.prepend(img);
            }

            if (badgeText) {
              const meta = clone.querySelector('.perim-meta');
              if (meta) {
                const badge = document.createElement('span');
                badge.className = '__pdf-view-badge';
                badge.textContent = badgeText;
                badge.style.color = 'var(--accent)';
                meta.appendChild(badge);
              }
            }

            return `<div class="pdf-slide">${clone.outerHTML}</div>`;
          },
          { bgSrc: bgDataUri, badgeText: subLabel },
        );

        viewEntries.push({
          label: `${vIdx + 1}/${views.length} · ${view.label}`,
          pageIndex: slidesHtml.length,
        });
        slidesHtml.push(slideHtml);
      }

      outlineScenes.push({
        title: `${id} · ${sceneTitle}`,
        firstPageIdx,
        views: viewEntries,
      });
      console.log(`Capturada escena ${id}/${TOTAL_SCENES} (${views.length} ${views.length === 1 ? 'página' : 'páginas'})`);

      await page.goto('about:blank');
    }

    // Load the built stylesheet and fonts on the same offline origin, then print once cleanly.
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    await page.evaluate((deckMarkup) => {
      document.body.innerHTML = `<div id="pdf-deck">${deckMarkup}</div>`;
      const style = document.createElement('style');
      style.id = '__pdf-print-deck';
      style.textContent = `
        @page { size: 1920px 1080px; margin: 0; }
        html, body {
          width: 1920px !important;
          height: auto !important;
          min-height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow: visible !important;
          background: #050C14 !important;
        }
        .pdf-slide {
          position: relative;
          width: 1920px;
          height: 1080px;
          overflow: hidden;
          break-after: page;
          page-break-after: always;
        }
        .pdf-slide:last-child {
          break-after: auto;
          page-break-after: auto;
        }
        .pdf-slide .deck {
          width: 1920px !important;
          height: 1080px !important;
          position: relative !important;
          overflow: hidden !important;
        }
        .pdf-slide .__pdf-bg-img {
          position: absolute !important;
          inset: 0 !important;
          width: 1920px !important;
          height: 1080px !important;
          object-fit: cover !important;
          z-index: 0 !important;
          pointer-events: none !important;
        }
        .pdf-slide .micro-progress-track {
          position: absolute !important;
        }
        .pdf-slide .perim-bottom {
          min-height: 62px !important;
        }
      `;
      document.head.appendChild(style);
    }, slidesHtml.join(''));

    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll('#pdf-deck img'));
      await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
    });

    const rawPdfPath = resolve(tempDir, 'deck-raw.pdf');
    await page.pdf({
      path: rawPdfPath,
      width: `${VIEWPORT.width}px`,
      height: `${VIEWPORT.height}px`,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    });

    const manifestPath = resolve(tempDir, 'manifest.json');
    await writeFile(manifestPath, JSON.stringify({ rawPdfPath, outPath, outlineScenes }), 'utf8');

    const finalizePy = [
      'import json, sys',
      'from PyPDF2 import PdfReader, PdfWriter',
      'with open(sys.argv[1], "r", encoding="utf-8") as f:',
      '    manifest = json.load(f)',
      'reader = PdfReader(manifest["rawPdfPath"])',
      'writer = PdfWriter()',
      'writer.append(reader, import_outline=False)',
      'assert len(writer.pages) == len(reader.pages), f"Page mismatch: {len(writer.pages)} vs {len(reader.pages)}"',
      'for scene in manifest["outlineScenes"]:',
      '    parent = writer.add_outline_item(scene["title"], scene["firstPageIdx"])',
      '    if len(scene["views"]) > 1:',
      '        for view in scene["views"]:',
      '            writer.add_outline_item(view["label"], view["pageIndex"], parent=parent)',
      'writer.add_metadata({',
      '    "/Title": "JICHOC DEFENSE TECHNOLOGY - OSRF SHIELD y OSRF INTELLIGENCE (V2)",',
      '    "/Author": "JICHOC CONSULTORIA S.A.S. - Jimmy Charles Oviedo Cueto",',
      '    "/Subject": "Presentacion conceptual extendida OSRF + IA - Prototipo V2",',
      '})',
      'with open(manifest["outPath"], "wb") as f:',
      '    writer.write(f)',
    ].join('\n');

    execFileSync('python', ['-c', finalizePy, manifestPath], { stdio: 'inherit' });
    console.log(`PDF extendido generado en: ${outPath} (${slidesHtml.length} páginas)`);
  } catch (err) {
    if (serverStderr.trim()) {
      console.error(serverStderr.trim());
    }
    throw err;
  } finally {
    await browser?.close();
    server.kill();
    await rm(tempDir, { recursive: true, force: true });
  }
}

await main();
