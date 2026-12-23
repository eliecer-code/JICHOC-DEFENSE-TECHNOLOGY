import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { scenes } from '../src/content/scenes';
import { virtualEnvStage01Brief } from '../src/content/shieldData';

const expectedTitles = scenes.map((s) => s.title);

const PROHIBITED_PUBLIC_PATTERNS: RegExp[] = [
  /\binvestigaci[oó]n\b/i,
  /\binvestigativ[oa]s?\b/i,
  /\binvestigador(?:es|a|as)?\b/i,
  /\bconceptual(?:es)?\b/i,
  /\bconcepto experimental\b/i,
  /\bdemostrador(?:es)?\b/i,
  /\bpropuesta preliminar\b/i,
  /\bpendiente cient[ií]fico\b/i,
  /\bespecificaci[oó]n pendiente\b/i,
  /\bespecificaci[oó]n t[eé]cnica pendiente\b/i,
  /\bhip[oó]tesis de investigaci[oó]n\b/i,
  /\bpregunta de investigaci[oó]n\b/i,
  /\banteproyecto\b/i,
  /\bvalidaci[oó]n pendiente\b/i,
  /\banalog[ií]a acotada\b/i,
  /\bel mentalista\b/i,
];

const PROHIBITED_OTHER_PRODUCT_PATTERNS: RegExp[] = [
  /\bOSRF\s+INTELLIGENCE\b/i,
  /\bportafolio\b/i,
  /\bdos\s+productos\b/i,
  /\bdos\s+plataformas\b/i,
  /\bTechnology\s+Center\b/i,
  /\bSimulation\s+Lab\b/i,
  /\breconstrucci[oó]n\s+espacio-temporal\s+4D\b/i,
];

function assertNoProhibitedTerms(text: string, contextLabel: string, allowApprovedStage01Brief = false) {
  // Ninguna mención a otros productos en ningún contexto (ni siquiera en Etapa 01)
  for (const rx of PROHIBITED_OTHER_PRODUCT_PATTERNS) {
    const match = rx.exec(text);
    expect(match, `Mención prohibida a otro producto "${match?.[0]}" detectada en ${contextLabel}`).toBeNull();
  }

  // En Lámina 04 se excluye únicamente la frase literal aprobada del brief Etapa 01
  const sanitized = allowApprovedStage01Brief
    ? text.replace(virtualEnvStage01Brief.description, '')
    : text;

  for (const rx of PROHIBITED_PUBLIC_PATTERNS) {
    const match = rx.exec(sanitized);
    expect(match, `Término prohibido "${match?.[0]}" detectado en ${contextLabel}`).toBeNull();
  }
}

async function waitWebGLReady(page: import('@playwright/test').Page) {
  await page.locator('.stage-3d canvas').first().waitFor({ state: 'attached', timeout: 30_000 });
  await page.evaluate(
    () =>
      new Promise<void>((r) => {
        requestAnimationFrame(() => requestAnimationFrame(() => r()));
      }),
  );
  await page.waitForTimeout(80);
}

async function captureStable(page: import('@playwright/test').Page, filePath: string) {
  await page.screenshot({ path: filePath, fullPage: false, animations: 'disabled' });
}

test('servidor local offline aplica CSP estricto, bloquea archivos internos y sirve fuentes locales OFL', async ({
  request,
}) => {
  const home = await request.get('/');
  expect(home.ok()).toBe(true);
  expect(home.headers()['content-security-policy']).toContain("default-src 'self'");
  expect((await request.get('/PRODUCT.md')).status()).toBe(404);
  expect((await request.post('/')).status()).toBe(405);
  expect((await request.get('/fonts/sora-latin-600-normal.woff2')).status()).toBe(200);
  expect((await request.get('/fonts/manrope-latin-400-normal.woff2')).status()).toBe(200);
  expect((await request.get('/fonts/jetbrains-mono-latin-400-normal.woff2')).status()).toBe(200);
});

test('recorre las 8 láminas OSRF SHIELD con Three.js activo, cero errores, cero recursos externos, auditoría léxica y capturas', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  const failedRequests: string[] = [];
  const externalRequests: string[] = [];

  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('request', (req) => {
    const url = req.url();
    if (!url.startsWith('http://127.0.0.1') && !url.startsWith('data:') && !url.startsWith('blob:')) {
      externalRequests.push(url);
    }
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  const is1080 = testInfo.project.name === 'chromium-1080p';
  const is1366 = testInfo.project.name === 'chromium-1366';
  const outDir = resolve('artifacts/shield-standalone');
  if (is1080 || is1366) {
    test.setTimeout(240_000);
    await mkdir(outDir, { recursive: true });
  }

  expect(expectedTitles).toHaveLength(8);

  await page.goto('/#01');
  await page.evaluate(() => document.fonts.ready);

  for (let i = 0; i < expectedTitles.length; i++) {
    const id = String(i + 1).padStart(2, '0');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(expectedTitles[i]);
    await expect(page.locator('.perim-counter')).toHaveText(`${id} / 08`);
    await expect(page.locator('.perim-projection-note')).toHaveText('Visualización de la tecnología proyectada');

    await waitWebGLReady(page);
    const canvasMetrics = await page.evaluate(() => {
      const canvases = Array.from(document.querySelectorAll('canvas'));
      const rect = canvases[0]?.getBoundingClientRect();
      const stageRect = document.querySelector('main.stage')?.getBoundingClientRect();
      return {
        count: canvases.length,
        width: rect?.width ?? 0,
        height: rect?.height ?? 0,
        stageWidth: stageRect?.width ?? 1,
      };
    });
    expect(canvasMetrics.count, `Un solo contexto WebGL activo en lámina ${id}`).toBe(1);
    expect(canvasMetrics.width, `Ancho protagonista del 3D en lámina ${id}`).toBeGreaterThanOrEqual(
      canvasMetrics.stageWidth * 0.58,
    );
    expect(canvasMetrics.height, `Alto protagonista del 3D en lámina ${id}`).toBeGreaterThan(300);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `Overflow horizontal en lámina ${id}`).toBe(false);

    const visibleText = await page.locator('body').innerText();
    assertNoProhibitedTerms(visibleText, `Lámina ${id} (vista pública)`, id === '04');

    if (is1080) {
      await captureStable(page, resolve(outDir, `shield-slide-${id}.png`));
    } else if (is1366) {
      await captureStable(page, resolve(outDir, `shield-1366-slide-${id}.png`));
    }

    if (i < expectedTitles.length - 1) {
      await page.keyboard.press('ArrowRight');
    }
  }

  await expect(page).toHaveURL(/#08$/);
  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(/#07$/);
  await page.keyboard.press('Home');
  await expect(page).toHaveURL(/#01$/);
  await page.keyboard.press('End');
  await expect(page).toHaveURL(/#08$/);

  expect(externalRequests).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(errors).toEqual([]);
});

test('interacciones y capturas de estados en Apertura, Núcleo OSRF + IA, Arquitectura y Radar (01–04)', async ({
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  const is1080 = testInfo.project.name === 'chromium-1080p';
  const statesDir = resolve('artifacts/shield-standalone/states');
  if (is1080) await mkdir(statesDir, { recursive: true });

  // 1. Portada (01) -> Explorar OSRF SHIELD -> #02
  await page.goto('/#01');
  await waitWebGLReady(page);
  await page.getByRole('button', { name: 'Explorar OSRF SHIELD →' }).click();
  await expect(page).toHaveURL(/#02$/);

  // 2. Núcleo OSRF + IA (02): 4 pilares y navegación directa
  await waitWebGLReady(page);
  for (const label of ['Radar pasivo', 'Radiofrecuencia', 'Plataformas UAV', 'Núcleo OSRF + IA']) {
    await page.getByRole('button', { name: label, exact: true }).click();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 02 (${label})`);
    await page.waitForTimeout(180);
    if (is1080 && label === 'Radar pasivo') {
      await captureStable(page, resolve(statesDir, '02-core-radar.png'));
    }
  }
  await page.getByRole('button', { name: 'Radar pasivo', exact: true }).click();
  await page.getByRole('button', { name: 'Ir a radar pasivo 3D →' }).click();
  await expect(page).toHaveURL(/#04$/);

  // 3. OSRF SHIELD mapa 3 etapas (03)
  await page.goto('/#03');
  await waitWebGLReady(page);
  const shieldMapStages = [
    { aria: 'ETAPA 01: Observación aérea y representación virtual', heading: 'Etapa 01 — Observación aérea y representación virtual', target: /#04$/ },
    { aria: 'ETAPA 02: Tecnología de radiofrecuencia', heading: 'Etapa 02 — Tecnología de radiofrecuencia', target: /#05$/ },
    { aria: 'ETAPA 03: Plataformas UAV', heading: 'Etapa 03 — Plataformas UAV', target: /#06$/ },
  ];
  for (const st of shieldMapStages) {
    await page.getByRole('button', { name: st.aria }).click();
    await expect(page.getByRole('heading', { level: 2, name: st.heading })).toBeVisible();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 03 (${st.heading})`);
  }
  await page.getByRole('button', { name: 'ETAPA 02: Tecnología de radiofrecuencia' }).click();
  await page.getByRole('button', { name: 'Ver escena de radiofrecuencia →' }).click();
  await expect(page).toHaveURL(/#05$/);

  // 4. Entorno virtual radar pasivo (04): rotación, zoom, vistas y restablecer
  await page.goto('/#04');
  await waitWebGLReady(page);
  await expect(page.getByRole('heading', { level: 2, name: virtualEnvStage01Brief.title })).toBeVisible();
  const canvasBox = await page.locator('.stage-3d canvas').boundingBox();
  expect(canvasBox).not.toBeNull();
  if (canvasBox) {
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.5, canvasBox.y + canvasBox.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.62, canvasBox.y + canvasBox.height * 0.44, { steps: 5 });
    await page.mouse.up();
    await page.mouse.wheel(0, -240);
  }
  await page.getByRole('button', { name: 'Perspectiva cenital', exact: true }).click();
  await page.waitForTimeout(220);
  if (is1080) await captureStable(page, resolve(statesDir, '04-radar-elevated.png'));
  await page.getByRole('button', { name: 'Restablecer vista', exact: true }).click();
});

test('interacciones y capturas de estados en RF (05), UAV (06), Hoja de Ruta (07) y Siguiente Paso (08)', async ({
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  const is1080 = testInfo.project.name === 'chromium-1080p';
  const statesDir = resolve('artifacts/shield-standalone/states');
  if (is1080) await mkdir(statesDir, { recursive: true });

  // 5. Etapa 02 · Radiofrecuencia (05)
  await page.goto('/#05');
  await waitWebGLReady(page);
  for (const label of ['Vista general', 'Operador e inhibidor', 'Zona de drones']) {
    await page.getByRole('button', { name: label, exact: true }).click();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 05 (${label})`);
    await page.waitForTimeout(220);
    if (is1080 && label === 'Operador e inhibidor') {
      await captureStable(page, resolve(statesDir, '05-rf-operator.png'));
    }
  }

  // 6. Etapa 03 · Plataformas UAV (06)
  await page.goto('/#06');
  await waitWebGLReady(page);
  for (const label of ['Vista de mando', 'Muro de pantallas', 'Flota UAV']) {
    await page.getByRole('button', { name: label, exact: true }).click();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 06 (${label})`);
    await page.waitForTimeout(220);
    if (is1080 && label === 'Muro de pantallas') {
      await captureStable(page, resolve(statesDir, '06-uav-screens.png'));
    }
  }

  // 7. Hoja de ruta de OSRF SHIELD (07)
  await page.goto('/#07');
  await waitWebGLReady(page);
  for (const phaseLabel of [
    'FASE 01 · Radar pasivo 3D',
    'FASE 02 · Dominio RF',
    'FASE 03 · Flota UAV y mando',
    'FASE 04 · Protección perimetral',
  ]) {
    await page.getByRole('button', { name: phaseLabel, exact: true }).click();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 07 (${phaseLabel})`);
    await page.waitForTimeout(180);
  }
  if (is1080) await captureStable(page, resolve(statesDir, '07-roadmap-phase-04.png'));

  // 8. Siguiente paso (08): 3 rutas OSRF SHIELD + botones limpios
  await page.goto('/#08');
  await waitWebGLReady(page);
  for (const routeLabel of ['Sesión técnica OSRF SHIELD', 'Evaluación de escenario', 'Ruta por etapas']) {
    await page.getByRole('button', { name: routeLabel, exact: true }).click();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 08 (${routeLabel})`);
    await page.waitForTimeout(180);
  }
  await page.getByRole('button', { name: 'Ver entorno radar 3D', exact: true }).click();
  await expect(page).toHaveURL(/#04$/);

  await page.goto('/#08');
  await page.getByRole('button', { name: 'Volver al inicio', exact: true }).click();
  await expect(page).toHaveURL(/#01$/);
});

test('índice (M), notas (N), sin atajo T, pantalla completa (F), movimiento reducido, pérdida WebGL, 4K y FPS', async ({
  page,
}, testInfo) => {
  await page.goto('/#03');
  await waitWebGLReady(page);

  // Índice (M) y auditoría léxica completa
  const menuBtn = page.getByRole('button', { name: 'Índice', exact: true });
  await menuBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('Índice de la presentación (8 láminas)')).toBeVisible();
  assertNoProhibitedTerms(await page.getByRole('dialog').innerText(), 'Modal Índice');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menuBtn).toBeFocused();

  // Notas del expositor (N)
  await page.getByRole('button', { name: 'Notas', exact: true }).click();
  const notesDrawer = page.getByRole('complementary', { name: 'Notas del expositor' });
  await expect(notesDrawer).toBeVisible();
  assertNoProhibitedTerms(await notesDrawer.innerText(), 'Notas del expositor');
  await page.keyboard.press('Escape');
  await expect(notesDrawer).not.toBeVisible();

  // Confirmar que el atajo T (antiguo Technology Center) ya no navega
  await page.keyboard.press('t');
  await expect(page).toHaveURL(/#03$/);

  // Medición de FPS en Lámina 05 (inhibidor RF)
  if (testInfo.project.name === 'chromium-1080p') {
    await page.goto('/#05');
    await waitWebGLReady(page);
    const perf = await page.evaluate(async () => {
      const canvas = document.querySelector('canvas');
      const gl = canvas?.getContext('webgl2') ?? canvas?.getContext('webgl');
      const dbg = gl?.getExtension('WEBGL_debug_renderer_info');
      const rendererName = dbg && gl ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : 'unknown';

      const t0 = performance.now();
      let frames = 0;
      await new Promise<void>((r) => {
        const step = () => {
          frames++;
          if (performance.now() - t0 < 1000) requestAnimationFrame(step);
          else r();
        };
        requestAnimationFrame(step);
      });
      const elapsedMs = performance.now() - t0;
      return {
        renderer: rendererName,
        softwareRasterizer: canvas?.dataset.softwareGl === 'true',
        measuredFps: Math.round((frames / elapsedMs) * 1000 * 10) / 10,
        framesSampled: frames,
        sampleDurationMs: Math.round(elapsedMs),
        activeCanvases: document.querySelectorAll('canvas').length,
      };
    });
    await mkdir(resolve('artifacts/shield-standalone'), { recursive: true });
    await writeFile(resolve('artifacts/shield-standalone/perf-metrics.json'), JSON.stringify(perf, null, 2), 'utf8');
    expect(perf.framesSampled).toBeGreaterThanOrEqual(perf.softwareRasterizer ? 2 : 20);
    expect(perf.activeCanvases).toBe(1);

    // Verificación 4K sin overflow
    await page.setViewportSize({ width: 3840, height: 2160 });
    await page.goto('/#01');
    const overflow4k = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow4k).toBe(false);
    await page.setViewportSize({ width: 1920, height: 1080 });
  }

  // Fallback 2D ante pérdida de contexto WebGL
  await page.goto('/#04');
  await waitWebGLReady(page);
  await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    canvas?.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
  });
  await expect(page.getByRole('img', { name: /Alternativa vectorial/ })).toBeVisible();

  // Movimiento reducido
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.deck')).toHaveClass(/reduce-motion/);

  // Enlaces fuera de rango redirigen limpiamente a apertura (#01)
  await page.goto('/#15');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(expectedTitles[0]);

  // Pantalla completa
  await page.getByRole('button', { name: 'Pantalla completa', exact: true }).click();
});
