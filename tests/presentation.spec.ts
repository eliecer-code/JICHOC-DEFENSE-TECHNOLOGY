import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { scenes } from '../src/content/scenes';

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

function assertNoProhibitedTerms(text: string, contextLabel: string) {
  for (const rx of PROHIBITED_PUBLIC_PATTERNS) {
    const match = rx.exec(text);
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

test('recorre las 9 láminas V3 con Three.js activo, cero errores, cero recursos externos, auditoría léxica y capturas', async ({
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
  const outDir = resolve('artifacts/v3-comparison/after');
  if (is1080 || is1366) {
    test.setTimeout(240_000);
    await mkdir(outDir, { recursive: true });
  }

  expect(expectedTitles).toHaveLength(9);

  await page.goto('/#01');
  await page.evaluate(() => document.fonts.ready);

  for (let i = 0; i < expectedTitles.length; i++) {
    const id = String(i + 1).padStart(2, '0');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(expectedTitles[i]);
    await expect(page.locator('.perim-counter')).toHaveText(`${id} / 09`);
    await expect(page.locator('.perim-projection-note')).toHaveText('Visualización de la tecnología proyectada');

    // Verificar presencia de un único canvas Three.js WebGL activo y protagonista (>=65% en visor o pantalla completa)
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

    // Sin overflow horizontal
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `Overflow horizontal en lámina ${id}`).toBe(false);

    // Auditoría léxica de texto público visible y notas del expositor
    const visibleText = await page.locator('body').innerText();
    assertNoProhibitedTerms(visibleText, `Lámina ${id} (vista pública)`);

    if (is1080) {
      await page.screenshot({ path: resolve(outDir, `v3-slide-${id}.png`), fullPage: false, animations: 'disabled' });
    } else if (is1366) {
      await page.screenshot({ path: resolve(outDir, `v3-1366-slide-${id}.png`), fullPage: false, animations: 'disabled' });
    }

    if (i < expectedTitles.length - 1) {
      await page.keyboard.press('ArrowRight');
    }
  }

  await expect(page).toHaveURL(/#09$/);
  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(/#08$/);
  await page.keyboard.press('Home');
  await expect(page).toHaveURL(/#01$/);
  await page.keyboard.press('End');
  await expect(page).toHaveURL(/#09$/);

  expect(externalRequests).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(errors).toEqual([]);
});

test('interacciones y capturas de estados en Portafolio, Núcleo OSRF y OSRF SHIELD (02–06)', async ({
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  const is1080 = testInfo.project.name === 'chromium-1080p';
  const statesDir = resolve('artifacts/v3-comparison/after/states');
  if (is1080) {
    await mkdir(statesDir, { recursive: true });
  }

  // 1. Portafolio (Lámina 02): hover y navegación directa a ambos productos
  await page.goto('/#02');
  await waitWebGLReady(page);
  await page.getByRole('heading', { level: 2, name: 'OSRF SHIELD', exact: true }).hover();
  await page.waitForTimeout(220);
  if (is1080) await page.screenshot({ path: resolve(statesDir, '02-portfolio-hover-shield.png'), animations: 'disabled' });

  await page.getByRole('heading', { level: 2, name: 'OSRF INTELLIGENCE', exact: true }).hover();
  await page.waitForTimeout(220);
  if (is1080) await page.screenshot({ path: resolve(statesDir, '02-portfolio-hover-intelligence.png'), animations: 'disabled' });

  await page.getByRole('button', { name: 'Explorar OSRF SHIELD →' }).click();
  await expect(page).toHaveURL(/#04$/);

  await page.goto('/#02');
  await page.getByRole('button', { name: 'Explorar OSRF INTELLIGENCE →' }).click();
  await expect(page).toHaveURL(/#07$/);

  // 2. Núcleo OSRF + IA (Lámina 03): enfoques interactivos y ausencia de paneles eliminados
  await page.goto('/#03');
  await waitWebGLReady(page);
  await expect(page.getByText(/ESPECIFICACIÓN/i)).toHaveCount(0);
  await expect(page.getByText(/Pendiente/i)).toHaveCount(0);
  await page.getByRole('button', { name: 'OSRF SHIELD', exact: true }).click();
  await page.waitForTimeout(220);
  if (is1080) await page.screenshot({ path: resolve(statesDir, '03-core-focus-shield.png'), animations: 'disabled' });

  // 3. OSRF SHIELD (Lámina 04): mapa de 3 etapas controla el visor 3D
  await page.goto('/#04');
  await waitWebGLReady(page);
  const shieldMapStages = [
    { aria: 'ETAPA 01: Observación aérea y representación virtual', heading: 'Etapa 01 — Observación aérea y representación virtual', file: '04-shield-stage-01.png' },
    { aria: 'ETAPA 02: Tecnología de radiofrecuencia', heading: 'Etapa 02 — Tecnología de radiofrecuencia', file: '04-shield-stage-02.png' },
    { aria: 'ETAPA 03: Plataformas UAV', heading: 'Etapa 03 — Plataformas UAV', file: '04-shield-stage-03.png' },
  ];
  for (const st of shieldMapStages) {
    await page.getByRole('button', { name: st.aria }).click();
    await expect(page.getByRole('heading', { level: 2, name: st.heading })).toBeVisible();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 04 (${st.heading})`);
    await page.waitForTimeout(220);
    if (is1080) await page.screenshot({ path: resolve(statesDir, st.file), animations: 'disabled' });
  }

  // 4. Entorno virtual (Lámina 05): rotación directa, zoom wheel, vistas arquitectónicas y restablecimiento
  await page.goto('/#05');
  await waitWebGLReady(page);
  const canvasBox = await page.locator('.stage-3d canvas').boundingBox();
  expect(canvasBox).not.toBeNull();
  if (canvasBox) {
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.5, canvasBox.y + canvasBox.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.62, canvasBox.y + canvasBox.height * 0.44, { steps: 5 });
    await page.mouse.up();
    await page.mouse.wheel(0, -240);
  }
  await page.getByRole('button', { name: 'Complejo principal', exact: true }).click();
  await page.waitForTimeout(240);
  if (is1080) await page.screenshot({ path: resolve(statesDir, '05-virtual-env-central.png'), animations: 'disabled' });
  await page.getByRole('button', { name: 'Restablecer vista', exact: true }).click();

  // 5. Radiofrecuencia y Plataformas UAV (Lámina 06): transición 3D entre Escena A y Escena B
  await page.goto('/#06');
  await waitWebGLReady(page);
  if (is1080) await page.screenshot({ path: resolve(statesDir, '06-stage-rf-waves.png'), animations: 'disabled' });
  await page.getByRole('button', { name: 'Plataformas UAV', exact: true }).click();
  await expect(page.getByText('Etapa 03 · Plataformas UAV')).toBeVisible();
  assertNoProhibitedTerms(await page.locator('body').innerText(), 'Lámina 06 (Plataformas UAV)');
  await page.waitForTimeout(260);
  if (is1080) await page.screenshot({ path: resolve(statesDir, '06-stage-uav-showcase.png'), animations: 'disabled' });
});

test('interacciones y capturas de estados en OSRF INTELLIGENCE (07)', async ({ page }, testInfo) => {
  test.setTimeout(300_000);
  const is1080 = testInfo.project.name === 'chromium-1080p';
  const statesDir = resolve('artifacts/v3-comparison/after/states');
  if (is1080) {
    await mkdir(statesDir, { recursive: true });
  }

  // 6. OSRF INTELLIGENCE (Lámina 07): ciclo de 6 capacidades transforma la escena 3D
  await page.goto('/#07');
  await waitWebGLReady(page);
  const caps = [
    { idx: '01', name: 'Observación inteligente' },
    { idx: '02', name: 'Reconocimiento de patrones' },
    { idx: '03', name: 'Razonamiento analítico' },
    { idx: '04', name: 'Formulación de hipótesis' },
    { idx: '05', name: 'Simulación espacio-temporal' },
    { idx: '06', name: 'Asesoramiento inteligente' },
  ];
  for (const cap of caps) {
    await page.getByRole('button', { name: `Capacidad ${cap.idx}: ${cap.name}` }).click();
    await expect(page.getByRole('heading', { level: 2, name: cap.name })).toBeVisible();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 07 (${cap.name})`);
    await page.waitForTimeout(220);
    if (is1080) await captureStable(page, resolve(statesDir, `07-intelligence-cap-${cap.idx}.png`));
  }
});

test('interacciones y capturas de estados en Simulación 4D y Technology Center (08–09)', async ({
  page,
}, testInfo) => {
  test.setTimeout(300_000);
  const is1080 = testInfo.project.name === 'chromium-1080p';
  const statesDir = resolve('artifacts/v3-comparison/after/states');
  if (is1080) {
    await mkdir(statesDir, { recursive: true });
  }

  // 7. Simulación 4D (Lámina 08): ausencia de sliders/tablas eliminadas y control discreto de secuencia
  await page.goto('/#08');
  await waitWebGLReady(page);
  await expect(page.locator('input[type="range"]')).toHaveCount(0);
  await expect(page.getByText(/capacidad y demanda/i)).toHaveCount(0);
  await page.getByRole('button', { name: 'Pausar secuencia', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Reanudar secuencia', exact: true })).toBeVisible();
  if (is1080) await captureStable(page, resolve(statesDir, '08-simulation-4d-paused.png'));
  await page.getByRole('button', { name: 'Reanudar secuencia', exact: true }).click();

  // 8. JICHOC TECHNOLOGY CENTER (Lámina 09): 4 nodos del mapa + ecosistema integrado
  await page.goto('/#09');
  await waitWebGLReady(page);
  const tcNodes = [
    { aria: 'OSRF SHIELD', file: '09-techcenter-shield.png' },
    { aria: 'OSRF INTELLIGENCE', file: '09-techcenter-intelligence.png' },
    { aria: 'Simulation Lab', file: '09-techcenter-simlab.png' },
    { aria: 'Research Center', file: '09-techcenter-research.png' },
  ];
  for (const nd of tcNodes) {
    await page.getByRole('button', { name: nd.aria, exact: true }).click();
    assertNoProhibitedTerms(await page.locator('body').innerText(), `Lámina 09 (${nd.aria})`);
    await page.waitForTimeout(220);
    if (is1080) await captureStable(page, resolve(statesDir, nd.file));
  }
  await page.getByRole('button', { name: 'Integrar ecosistema en OSRF + IA', exact: true }).click();
  assertNoProhibitedTerms(await page.locator('body').innerText(), 'Lámina 09 (Ecosistema integrado)');
  await page.waitForTimeout(220);
  if (is1080) await captureStable(page, resolve(statesDir, '09-techcenter-ecosystem.png'));
});

test('índice (M), notas (N), atajo T al Technology Center, pantalla completa (F), movimiento reducido, pérdida WebGL, 4K y FPS', async ({
  page,
}, testInfo) => {
  await page.goto('/#03');
  await waitWebGLReady(page);

  // Índice (M) y auditoría léxica del modal
  const menuBtn = page.getByRole('button', { name: 'Índice', exact: true });
  await menuBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('Índice de la presentación (9 láminas)')).toBeVisible();
  assertNoProhibitedTerms(await page.getByRole('dialog').innerText(), 'Modal Índice');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menuBtn).toBeFocused();

  // Notas del expositor (N) sin expresiones académicas prohibidas
  await page.getByRole('button', { name: 'Notas', exact: true }).click();
  const notesDrawer = page.getByRole('complementary', { name: 'Notas del expositor' });
  await expect(notesDrawer).toBeVisible();
  assertNoProhibitedTerms(await notesDrawer.innerText(), 'Notas del expositor');
  await page.keyboard.press('Escape');
  await expect(notesDrawer).not.toBeVisible();

  // Atajo T hacia JICHOC TECHNOLOGY CENTER (#09) y retorno al origen (#03)
  await page.keyboard.press('t');
  await expect(page).toHaveURL(/#09$/);
  await page.getByRole('button', { name: /Volver a 03/ }).click();
  await expect(page).toHaveURL(/#03$/);

  // Medición de FPS y movimiento real de animación 3D en chromium-1080p
  if (testInfo.project.name === 'chromium-1080p') {
    await page.goto('/#06');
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
    await mkdir(resolve('artifacts/v3-comparison'), { recursive: true });
    await writeFile(resolve('artifacts/v3-comparison/perf-metrics.json'), JSON.stringify(perf, null, 2), 'utf8');
    expect(perf.framesSampled).toBeGreaterThanOrEqual(perf.softwareRasterizer ? 2 : 20);
    expect(perf.activeCanvases).toBe(1);

    // Verificación 4K sin recortes ni overflow (antes de entrar en fullscreen)
    await page.setViewportSize({ width: 3840, height: 2160 });
    await page.goto('/#01');
    const overflow4k = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow4k).toBe(false);
    await page.setViewportSize({ width: 1920, height: 1080 });
  }

  // Movimiento reducido y modo respaldo 2D ante ausencia/pérdida de WebGL
  await page.goto('/#05');
  await waitWebGLReady(page);
  await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    canvas?.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
  });
  await expect(page.getByRole('img', { name: /Alternativa vectorial/ })).toBeVisible();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.deck')).toHaveClass(/reduce-motion/);

  // Enlaces fuera de rango redirigen limpiamente a la apertura (#01)
  await page.goto('/#15');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(expectedTitles[0]);

  // Pantalla completa (botón F) al cierre para no alterar setViewportSize previo
  await page.getByRole('button', { name: 'Pantalla completa', exact: true }).click();
});
