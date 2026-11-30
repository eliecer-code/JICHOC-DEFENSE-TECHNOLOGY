import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { scenes } from '../src/content/scenes';

const expectedTitles = scenes.map((s) => s.title);

test('servidor local offline aplica CSP estricto y entrega fuentes locales Sora, Manrope y JetBrains Mono', async ({ request }) => {
  const home = await request.get('/');
  expect(home.ok()).toBe(true);
  expect(home.headers()['content-security-policy']).toContain("default-src 'self'");
  expect((await request.get('/PRODUCT.md')).status()).toBe(404);
  expect((await request.post('/')).status()).toBe(405);
  expect((await request.get('/fonts/sora-latin-600-normal.woff2')).status()).toBe(200);
  expect((await request.get('/fonts/manrope-latin-400-normal.woff2')).status()).toBe(200);
  expect((await request.get('/fonts/jetbrains-mono-latin-400-normal.woff2')).status()).toBe(200);
});

test('recorre las 15 escenas V2 por teclado sin errores ni desbordamiento horizontal', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  const is1080 = testInfo.project.name === 'chromium-1080p';
  const is1366 = testInfo.project.name === 'chromium-1366';
  const outDir = resolve('artifacts/v2-final');
  const capture1366 = new Set([1, 4, 6, 9, 10, 11, 15]);
  if (is1080 || is1366) {
    test.setTimeout(240_000);
    await mkdir(outDir, { recursive: true });
  }

  await page.goto('/#01');
  await page.evaluate(() => document.fonts.ready);

  for (let i = 0; i < expectedTitles.length; i++) {
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(expectedTitles[i]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `Overflow horizontal en escena ${i + 1}`).toBe(false);

    if (is1080 || is1366) {
      const metrics = await page.evaluate(() => {
        const top = document.querySelector('.perim-top')?.getBoundingClientRect();
        const stage = document.querySelector('main.stage')?.getBoundingClientRect();
        const bottom = document.querySelector('.perim-bottom')?.getBoundingClientRect();
        const dock = document.querySelector('.micro-dock')?.getBoundingClientRect();
        const lead = document.querySelector('.scene-lead, .scene-subtitle, .t-body');
        const leadSize = lead ? Number.parseFloat(getComputedStyle(lead).fontSize) : 0;
        return { top, stage, bottom, dock, leadSize };
      });
      expect(metrics.top && metrics.stage && metrics.bottom && metrics.dock, `Estructura 3-filas presente en escena ${i + 1}`).toBeTruthy();
      expect(metrics.top!.bottom, `Solapamiento perim-top/stage en escena ${i + 1}`).toBeLessThanOrEqual(metrics.stage!.top + 1);
      expect(metrics.bottom!.top, `Solapamiento stage/perim-bottom en escena ${i + 1}`).toBeGreaterThanOrEqual(metrics.stage!.bottom - 1);
      expect(metrics.dock!.top, `Solapamiento stage/micro-dock en escena ${i + 1}`).toBeGreaterThanOrEqual(metrics.stage!.bottom - 1);
      expect(metrics.leadSize, `Tipografía virtual .scene-lead en escena ${i + 1}`).toBeGreaterThanOrEqual(is1080 ? 16 : 15);
    }

    if (is1080) {
      await page.waitForTimeout(80);
      const id = String(i + 1).padStart(2, '0');
      await page.screenshot({ path: resolve(outDir, `v2-scene-${id}.png`), fullPage: false, animations: 'disabled' });
    } else if (is1366 && capture1366.has(i + 1)) {
      await page.waitForTimeout(80);
      const id = String(i + 1).padStart(2, '0');
      await page.screenshot({ path: resolve(outDir, `v2-1366-scene-${id}.png`), fullPage: false, animations: 'disabled' });
    }

    if (i < expectedTitles.length - 1) {
      await page.keyboard.press('ArrowRight');
    }
  }

  await expect(page).toHaveURL(/#15$/);
  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(/#14$/);
  await page.keyboard.press('Home');
  await expect(page).toHaveURL(/#01$/);
  await page.keyboard.press('End');
  await expect(page).toHaveURL(/#15$/);
  expect(errors).toEqual([]);
});

test('micro-dock, índice (M), notas (N), Technology Center (T) y retorno al origen', async ({ page }) => {
  await page.goto('/#04');
  const menuBtn = page.getByRole('button', { name: 'Índice', exact: true });
  await menuBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('Índice de bloques y escenas (15)')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menuBtn).toBeFocused();

  await expect(page.getByRole('complementary', { name: 'Notas de ensayo del expositor' })).not.toBeVisible();
  await page.getByRole('button', { name: 'Notas', exact: true }).click();
  await expect(page.getByRole('complementary', { name: 'Notas de ensayo del expositor' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('complementary', { name: 'Notas de ensayo del expositor' })).not.toBeVisible();

  await page.getByRole('button', { name: 'Technology Center', exact: true }).click();
  await expect(page).toHaveURL(/#12$/);
  await page.getByRole('button', { name: /Simulation Lab/ }).click();
  await expect(page.getByRole('button', { name: /Abrir Simulation Lab/ })).toBeVisible();
  await page.getByRole('button', { name: /Abrir Simulation Lab/ }).click();
  await expect(page).toHaveURL(/#11$/);
  await page.getByRole('button', { name: /Volver a 12/ }).click();
  await expect(page).toHaveURL(/#12$/);
});

test('inputs y sliders no disparan navegación global ni Espacio', async ({ page }) => {
  await page.goto('/#10');
  const queryInput = page.getByRole('textbox', { name: 'Consulta al expediente ficticio' });
  await queryInput.fill('Pregunta libre de prueba');
  await queryInput.press('ArrowLeft');
  await queryInput.press('ArrowRight');
  await queryInput.press('Space');
  await expect(page).toHaveURL(/#10$/);

  await page.goto('/#11');
  const slider = page.getByRole('slider', { name: /Capacidad disponible/ });
  const before = await slider.inputValue();
  await slider.focus();
  await slider.press('ArrowRight');
  await expect(page).toHaveURL(/#11$/);
  await expect(slider).not.toHaveValue(before);
});

test('interacciones de bloques: Flip, OSRF+IA, SHIELD Etapa 1-3, INTELLIGENCE caso continuo y 4D', async ({ page }) => {
  // Escena 02 Flip
  await page.goto('/#02');
  await page.getByRole('button', { name: '2. Estructurar por eje investigativo' }).click();
  await expect(page.getByRole('region', { name: 'Entorno aéreo y territorio' })).toBeVisible();

  // Escena 04 Núcleo OSRF+IA
  await page.goto('/#04');
  await expect(page.getByText(/ESPECIFICACIÓN TÉCNICA PENDIENTE/)).toBeVisible();
  await page.getByRole('button', { name: 'Inteligencia Artificial', exact: true }).click();
  await expect(page.getByText(/Interpretación contextual/)).toBeVisible();

  // Escena 06 SHIELD Diorama + bitácora
  await page.goto('/#06');
  await page.getByRole('button', { name: 'EV-02', exact: true }).click();
  await expect(page.getByText(/Corredor Valle/)).toBeVisible();
  await page.locator('#shield-human-note').fill('Observación de prueba conceptual');
  await page.getByRole('button', { name: 'Anotar', exact: true }).click();
  await expect(page.getByText(/\[EV-02\] Observación de prueba conceptual/)).toBeVisible();

  // Escena 07 Etapas 2 y 3
  await page.goto('/#07');
  await expect(page.getByText(/ausencia de respuesta de un UAV/)).toBeVisible();
  await page.getByRole('button', { name: /Etapa 3/ }).click();
  await expect(page.getByText(/plataformas aéreas propias bajo supervisión humana/)).toBeVisible();

  // Escena 09 Capacidades + El Mentalista
  await page.goto('/#09');
  await expect(page.getByText(/El Mentalista \(acotada\)/)).toBeVisible();
  await page.getByRole('button', { name: /04 · Formulación de hipótesis/ }).click();
  await expect(page.getByText(/Fallo técnico \(A\), Sobrecarga \(B\)/)).toBeVisible();

  // Escena 10 Caso continuo
  await page.goto('/#10');
  await page.getByRole('button', { name: 'DOC-03', exact: true }).click();
  await expect(page.getByText(/Pérdida de muestreo durante 18 minutos críticos/)).toBeVisible();
  await page.getByRole('button', { name: 'Hipótesis C', exact: true }).click();
  await expect(page.getByText(/Información insuficiente/)).toBeVisible();

  // Escena 11 4D + Capacidad/Demanda
  await page.goto('/#11');
  await page.getByRole('button', { name: 'Vista 2D Planta', exact: true }).click();
  await page.getByRole('button', { name: /T0 08:30/ }).click();
  await expect(page.getByText(/Operación nominal registrada/)).toBeVisible();
  await page.getByRole('slider', { name: /Demanda del servicio/ }).fill('0');
  await expect(page.getByText(/No aplica/)).toBeVisible();
});

test('soporta modo 2D, movimiento reducido, enlaces inválidos y resolución 4K', async ({ page }, testInfo) => {
  await page.goto('/#99');
  await expect(page).toHaveURL(/#99$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(expectedTitles[0]);

  // Modo 2D conserva diagrama SVG equivalente en SHIELD
  await page.goto('/#06');
  await page.getByRole('button', { name: 'Cambiar a modo 2D', exact: true }).click();
  await expect(page.getByLabel('Planta conceptual de terreno y complejo ficticio')).toBeVisible();

  // Movimiento reducido desde el diálogo Índice
  await page.getByRole('button', { name: 'Índice', exact: true }).click();
  await page.getByRole('button', { name: 'Movimiento reducido', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.deck')).toHaveClass(/reduce-motion/);

  // Verificación 4K en el proyecto desktop principal
  if (testInfo.project.name === 'chromium-1080p') {
    await page.setViewportSize({ width: 3840, height: 2160 });
    await page.goto('/#01');
    const overflow4k = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow4k).toBe(false);
    await page.goto('/#14');
    const overflow4k14 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow4k14).toBe(false);
  }
});
