import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { scenes } from '../src/content/scenes';

const expectedTitles = scenes.map((s) => s.title);

test('servidor local restringe archivos a dist y aplica CSP estricto', async ({ request }) => {
  const home = await request.get('/');
  expect(home.ok()).toBe(true);
  expect(home.headers()['content-security-policy']).toContain("default-src 'self'");
  expect((await request.get('/PRODUCT.md')).status()).toBe(404);
  expect((await request.post('/')).status()).toBe(405);
  expect((await request.get('/fonts/space-grotesk-latin-600-normal.woff2')).status()).toBe(200);
  expect((await request.get('/fonts/inter-latin-400-normal.woff2')).status()).toBe(200);
  expect((await request.get('/fonts/ibm-plex-mono-latin-400-normal.woff2')).status()).toBe(200);
});

test('recorre las 28 escenas por teclado sin errores ni desbordamiento horizontal', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('/#01');
  for (let i = 0; i < expectedTitles.length; i++) {
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(expectedTitles[i]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `Overflow horizontal en escena ${i + 1}`).toBe(false);
    if (i < expectedTitles.length - 1) {
      await page.keyboard.press('ArrowRight');
    }
  }
  await expect(page).toHaveURL(/#28$/);
  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(/#27$/);
  await page.keyboard.press('Home');
  await expect(page).toHaveURL(/#01$/);
  await page.keyboard.press('End');
  await expect(page).toHaveURL(/#28$/);
  expect(errors).toEqual([]);
});

test('índice, atajos M/N/T, notas de ensayo y retorno al origen', async ({ page }) => {
  await page.goto('/#06');
  const menuBtn = page.getByRole('button', { name: 'Índice', exact: true });
  await menuBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menuBtn).toBeFocused();

  // Notes drawer hidden by default, toggleable via button or N
  await expect(page.getByRole('complementary', { name: 'Notas de ensayo del expositor' })).not.toBeVisible();
  await page.getByRole('button', { name: 'Notas de ensayo', exact: true }).click();
  await expect(page.getByRole('complementary', { name: 'Notas de ensayo del expositor' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('complementary', { name: 'Notas de ensayo del expositor' })).not.toBeVisible();

  // Technology Center station jump & return
  await page.getByRole('button', { name: 'Ir al Technology Center', exact: true }).click();
  await expect(page).toHaveURL(/#21$/);
  await page.getByRole('button', { name: /Simulation Lab/ }).click();
  await expect(page).toHaveURL(/#19$/);
  await page.getByRole('button', { name: /Volver a escena 21/ }).click();
  await expect(page).toHaveURL(/#21$/);
});

test('inputs, textarea y sliders no disparan navegación global ni Espacio', async ({ page }) => {
  await page.goto('/#16');
  const queryInput = page.getByRole('textbox', { name: 'Consulta al expediente ficticio' });
  await queryInput.fill('Pregunta libre de prueba');
  await queryInput.press('ArrowLeft');
  await queryInput.press('ArrowRight');
  await queryInput.press('Space');
  await expect(page).toHaveURL(/#16$/);

  await page.goto('/#20');
  const slider = page.getByRole('slider', { name: /Capacidad disponible/ });
  const before = await slider.inputValue();
  await slider.focus();
  await slider.press('ArrowRight');
  await expect(page).toHaveURL(/#20$/);
  await expect(slider).not.toHaveValue(before);
});

test('experiencias interactivas: Sc03 capas, Sc04 Flip, Sc06 OSRF, Sc10/11 SHIELD', async ({ page }) => {
  // Sc03 layers
  await page.goto('/#03');
  const infraBtn = page.getByRole('button', { name: /Infraestructura civil ficticia/ });
  await expect(infraBtn).toHaveAttribute('aria-pressed', 'true');
  await infraBtn.click();
  await expect(infraBtn).toHaveAttribute('aria-pressed', 'false');

  // Sc04 Flip
  await page.goto('/#04');
  await page.getByRole('button', { name: '2. Organizar por estructura investigativa' }).click();
  await expect(page.getByRole('region', { name: 'Cronologías' })).toBeVisible();

  // Sc06 OSRF sculpture concepts & restriction
  await page.goto('/#06');
  await expect(page.getByText(/exclusivamente una metáfora visual/)).toBeVisible();
  await page.getByRole('button', { name: 'Inteligencia artificial', exact: true }).click();
  await expect(page.getByText(/Herramientas propuestas para complementar/)).toBeVisible();

  // Sc10 SHIELD explorer wireframe & building info
  await page.goto('/#10');
  await page.getByRole('button', { name: 'Wireframe', exact: true }).click();
  await page.getByRole('button', { name: 'TORRE-OBS', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Torre Central de Estudio (Ficticia)' })).toBeVisible();
  await page.getByRole('button', { name: 'Restablecer maqueta', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Pabellón Norte (Ficticio)' })).toBeVisible();

  // Sc11 SHIELD center review & permanent disclaimer
  await page.goto('/#11');
  await expect(page.getByText(/Demostración conceptual — datos sintéticos — sin conexión a sensores reales/)).toBeVisible();
  await page.getByRole('button', { name: 'Marcar como revisado', exact: true }).click();
  await expect(page.getByText('Estado de verificación: Revisado en demostración')).toBeVisible();
});

test('las rutas de producto revelan el detalle y enlazan a los demostradores', async ({ page }) => {
  await page.goto('/#01');
  await page.getByRole('button', { name: 'OSRF SHIELD', exact: true }).click();
  await expect(page).toHaveURL(/#08$/);
  await page.getByRole('button', { name: 'Ver ruta de tres etapas' }).click();
  const futureStage = page.getByRole('button', { name: /Etapa 02.*radiofrecuencia/ });
  await futureStage.click();
  await expect(futureStage).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(/Fuera del demostrador inicial/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Abrir explorador interactivo' })).toHaveCount(0);
  await page.getByRole('button', { name: /Etapa 01.*Observación/ }).click();
  await page.getByRole('button', { name: 'Abrir explorador interactivo' }).click();
  await expect(page).toHaveURL(/#10$/);

  await page.goto('/#13');
  await page.getByRole('button', { name: /Etapa 02.*Contrastar hipótesis/ }).click();
  await expect(page.getByText(/revisaría explicaciones al recibir nueva evidencia/)).toBeVisible();
  await page.getByRole('button', { name: 'Comparar hipótesis', exact: true }).click();
  await expect(page).toHaveURL(/#18$/);
  await page.goto('/#13');
  await page.getByRole('button', { name: /Etapa 03.*Reconstruir y simular/ }).click();
  await page.getByRole('button', { name: 'Explorar reconstrucción 4D' }).click();
  await expect(page).toHaveURL(/#19$/);
});

test('OSRF INTELLIGENCE: Sc15 dossiers, Sc16 4 consultas + fuera de guion, Sc17 grafo, Sc18 hipótesis', async ({ page }) => {
  // Sc15
  await page.goto('/#15');
  await page.getByRole('button', { name: 'Abrir DOC-02', exact: true }).click();
  await expect(page.getByText(/sin firma de verificación/)).toBeVisible();

  // Sc16
  await page.goto('/#16');
  const qList = [
    ['¿Qué información tenemos disponible?', /contiene registros de disponibilidad, mantenimiento y demanda/],
    ['¿Qué hipótesis pueden formularse?', /fallo técnico, sobrecarga del servicio o información insuficiente/],
    ['¿Qué información hace falta?', /ampliar la revisión de los registros de mantenimiento y demanda/],
    ['¿Cuál es la conclusión?', /no permite establecer una causa definitiva/],
  ] as const;
  for (const [q, expected] of qList) {
    await page.getByRole('button', { name: q, exact: true }).click();
    await expect(page.getByText(expected)).toBeVisible();
  }
  await page.getByRole('button', { name: 'Abrir DOC-03', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Registro ficticio de demanda' })).toBeVisible();

  const input = page.getByRole('textbox', { name: 'Consulta al expediente ficticio' });
  await input.fill('¿Cuál es el culpable?');
  await page.getByRole('button', { name: 'Consultar', exact: true }).click();
  await expect(page.getByText(/Consulta fuera del guion demostrativo local/)).toBeVisible();
  await page.getByRole('button', { name: 'Reiniciar caso', exact: true }).click();
  await expect(input).toHaveValue('');

  // Sc17 Graph
  await page.goto('/#17');
  await page.getByRole('button', { name: 'DOC-02 Mantenimiento', exact: true }).click();
  await expect(page.getByText('Referencia asociada: Registro ficticio de mantenimiento')).toBeVisible();
  await page.getByRole('button', { name: 'Restablecer grafo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Corte simulado 09:18' })).toBeVisible();

  // Sc18 Matrix
  await page.goto('/#18');
  await page.getByRole('button', { name: /Estado alternativo C/ }).click();
  await expect(page.getByText(/La evidencia disponible no permite establecer una explicación/).first()).toBeVisible();
});

test('Simulation Lab: Sc19 4D vistas/tiempo y Sc20 80/50/100%/30, demanda=0 y reinicio', async ({ page }) => {
  await page.goto('/#19');
  await page.getByRole('button', { name: 'Vista por niveles', exact: true }).click();
  await page.getByRole('button', { name: /T2/ }).click();
  await expect(page.getByText(/Nivel 3 permanecen con datos parciales o desconocidos/)).toBeVisible();

  await page.goto('/#20');
  await expect(page.getByText('50 u', { exact: true })).toBeVisible();
  await expect(page.getByText('100 %', { exact: true })).toBeVisible();
  await expect(page.getByText('30 u', { exact: true })).toBeVisible();

  const demand = page.getByRole('slider', { name: /Demanda del servicio/ });
  await demand.focus();
  await demand.press('Home');
  await expect(page.getByText('No aplica (demanda = 0)')).toBeVisible();
  await page.getByRole('button', { name: /Reiniciar valores iniciales/ }).click();
  await expect(page.getByText('100 %')).toBeVisible();
});

test('modo exploración por scroll, pantalla completa, WebGL deshabilitado, reduced motion y offline estricto', async ({ page, context }, testInfo) => {
  const external: string[] = [];
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === 'http:' && url.hostname === '127.0.0.1' && url.port === '4173') {
      await route.continue();
    } else {
      external.push(url.href);
      await route.abort('internetdisconnected');
    }
  });

  // 1. Reduced motion + exploration mode
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#01');
  await expect(page.getByRole('button', { name: 'Movimiento reducido', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Exploración', exact: true }).click();
  await expect(page.getByRole('navigation', { name: 'Navegación rápida de capítulos' })).toBeVisible();
  await page.getByRole('button', { name: 'Presentación', exact: true }).click();

  // 2. Fullscreen on desktop viewports
  if (testInfo.project.name !== 'chromium-mobile') {
    await page.getByRole('button', { name: 'Pantalla completa', exact: true }).click();
    await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
    await page.evaluate(() => document.exitFullscreen());
  }

  // 3. WebGL unavailable fallback preserves 2D SVG & interaction (new context page so initScript runs before mount)
  const fallbackPage = await context.newPage();
  await fallbackPage.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type.startsWith('webgl') ? null : Reflect.apply(orig, this, [type, ...args]);
      },
    });
  });
  await fallbackPage.goto('/#10');
  await expect(fallbackPage.getByRole('img', { name: 'Maqueta arquitectónica ficticia en 2D' })).toBeVisible();
  await fallbackPage.close();
  expect(external).toEqual([]);
});

test('capturas reales y medición de carga/frame en escenas clave', async ({ page }, testInfo) => {
  const keyScenes = ['01', '03', '06', '08', '10', '11', '14', '16', '17', '18', '19', '20', '21', '25', '28'];
  await mkdir('artifacts/screenshots', { recursive: true });
  const timings: Record<string, number> = {};

  for (const id of keyScenes) {
    const t0 = Date.now();
    await page.goto(`/#${id}`);
    await page.getByRole('heading', { level: 1 }).waitFor({ state: 'visible' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(
      () => new Promise<void>((res) => requestAnimationFrame(() => requestAnimationFrame(() => res()))),
    );
    timings[id] = Date.now() - t0;

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `Overflow en captura ${testInfo.project.name} escena ${id}`).toBe(false);

    if (testInfo.project.name === 'chromium-1080p' || testInfo.project.name === 'chromium-720p' || testInfo.project.name === 'chromium-mobile') {
      const shotPath = resolve('artifacts/screenshots', `${testInfo.project.name}-scene-${id}.png`);
      await page.screenshot({ path: shotPath, animations: 'disabled' });
    }
  }

  // Sample actual rAF frame cadence on scene 06 for 400ms on 1080p
  if (testInfo.project.name === 'chromium-1080p') {
    await page.goto('/#06');
    const perfStats = await page.evaluate(async () => {
      const deltas: number[] = [];
      let last = performance.now();
      await new Promise<void>((resolveRun) => {
        const start = last;
        const step = (now: number) => {
          deltas.push(now - last);
          last = now;
          if (now - start < 500) requestAnimationFrame(step);
          else resolveRun();
        };
        requestAnimationFrame(step);
      });
      const avgMs = deltas.reduce((a, b) => a + b, 0) / Math.max(1, deltas.length);
      return { frames: deltas.length, avgFrameMs: Number(avgMs.toFixed(2)), sceneLoadMs: null };
    });
    await writeFile(
      resolve('artifacts/perf-sample.json'),
      JSON.stringify({ viewport: testInfo.project.name, timingsMs: timings, rafSample: perfStats }, null, 2),
    );
  }
});
