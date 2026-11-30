import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const chapters = [
  'JICHOC Technology Center',
  'JICHOC CONSULTORÍA S.A.S.',
  'Contexto institucional',
  'OSRF',
  'Portafolio tecnológico',
  'OSRF SHIELD',
  'OSRF INTELLIGENCE',
  'Simulation Lab',
  'Investigación y validación',
  'Ruta de desarrollo',
  'Cooperación institucional',
  'Conversemos sobre investigación',
];

test('servidor limita recursos a dist y métodos de lectura', async ({ request }) => {
  const home = await request.get('/');
  expect(home.ok()).toBe(true);
  expect(home.headers()['content-security-policy']).toContain("default-src 'self'");
  expect((await request.get('/PRODUCT.md')).status()).toBe(404);
  expect((await request.post('/')).status()).toBe(405);
  expect((await request.get('/fonts/ibm-plex-sans-latin-400-normal.woff2')).status()).toBe(200);
});

test('recorre los doce capítulos por teclado y conserva foco útil', async ({ page }) => {
  await page.goto('/#01');
  for (const [index, title] of chapters.entries()) {
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    if (index > 0) await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
    await page.keyboard.press('ArrowRight');
  }
  await expect(page).toHaveURL(/#12$/);
  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(/#11$/);
});

test('acceso directo, menú y retorno del foco', async ({ page }) => {
  await page.goto('/#04');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('OSRF');
  const menu = page.getByRole('button', { name: 'Capítulos', exact: true });
  await menu.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('dialog').getByRole('link', { name: /OSRF INTELLIGENCE/ }).click();
  await expect(page).toHaveURL(/#07$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});

test('inputs y sliders no activan navegación global', async ({ page }) => {
  await page.goto('/#07');
  const query = page.getByRole('textbox', { name: 'Consulta', exact: true });
  await query.fill('Pregunta fuera del guion');
  await query.press('ArrowLeft');
  await query.press('ArrowRight');
  await expect(page).toHaveURL(/#07$/);
  await page.goto('/#08');
  const capacity = page.getByRole('slider', { name: 'Capacidad', exact: true });
  const before = await capacity.inputValue();
  await capacity.focus();
  await capacity.press('ArrowRight');
  await expect(page).toHaveURL(/#08$/);
  await expect(capacity).not.toHaveValue(before);
});

test('SHIELD permite revisión manual, cambio de vista y reinicio', async ({ page }) => {
  await page.goto('/#06');
  await expect(page.getByText('Demostración conceptual · entorno ficticio · eventos sintéticos')).toBeVisible();
  await page.getByRole('button', { name: /^Evento 02/ }).click();
  await page.getByRole('button', { name: 'Marcar como revisado', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Evento 02 Revisado', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Reiniciar demostración', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Evento 01 Pendiente', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Evento 02 Pendiente', exact: true })).toBeVisible();
  const flatView = page.getByRole('button', { name: 'Vista 2D', exact: true });
  if (await flatView.isVisible()) {
    await flatView.click();
    await expect(page.getByRole('img', { name: 'Maqueta arquitectónica ficticia en 2D', exact: true })).toBeVisible();
  }
});

test('INTELLIGENCE ofrece respuestas preparadas y mantiene referencias correctas', async ({ page }) => {
  await page.goto('/#07');
  await page.getByRole('button', { name: '¿Cuál es el alcance?', exact: true }).click();
  await expect(page.getByText('La revisión inicial registra supuestos y preguntas abiertas.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'D02 Minuta de revisión', exact: true }).click();
  await page.getByRole('button', { name: 'Ver fuente D01', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nota de alcance', exact: true })).toBeVisible();
  const input = page.getByRole('textbox', { name: 'Consulta', exact: true });
  await input.fill('Pregunta desconocida');
  await page.getByRole('button', { name: 'Consultar', exact: true }).click();
  await expect(page.getByText('Consulta fuera del guion. Elige una consulta preparada.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Relaciones', exact: true }).click();
  await expect(page.getByRole('img', { name: 'D02 cita D01. D03 complementa D01.', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Comparar', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Comparación de extractos', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Informe', exact: true }).click();
  await expect(page.getByText('Hipótesis del guion', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Reiniciar demostración', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Consulta', exact: true })).toHaveValue('');
});

test('laboratorio muestra límites, equilibrio y restauración sin atribuirlos a OSRF', async ({ page }) => {
  await page.goto('/#08');
  const capacity = page.getByRole('slider', { name: 'Capacidad', exact: true });
  const demand = page.getByRole('slider', { name: 'Demanda', exact: true });
  await capacity.focus();
  await capacity.press('Home');
  await demand.focus();
  await demand.press('End');
  await expect(page.getByText('-100 Déficit', { exact: true })).toBeVisible();
  await demand.press('Home');
  await expect(page.getByText('0 Equilibrio', { exact: true })).toBeVisible();
  await capacity.focus();
  await capacity.press('End');
  await expect(page.getByText('+100 Excedente', { exact: true })).toBeVisible();
  await expect(page.getByText('Ejercicio ilustrativo independiente del modelo OSRF', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Reiniciar demostración', exact: true }).click();
  await expect(capacity).toHaveValue('60');
  await expect(demand).toHaveValue('48');
});

test('WebGL no disponible conserva maqueta 2D y revisión', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type.startsWith('webgl') ? null : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto('/#06');
  await expect(page.getByRole('img', { name: 'Maqueta arquitectónica ficticia en 2D', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Vista 3D', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Marcar como revisado', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Evento 01 Revisado', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Siguiente', exact: true }).click();
  await expect(page).toHaveURL(/#07$/);
  expect(errors).toEqual([]);
});

test('reinicio de presentación vuelve a apertura', async ({ page }) => {
  await page.goto('/#11');
  await page.getByRole('button', { name: 'Capítulos', exact: true }).click();
  await page.getByRole('button', { name: 'Reiniciar presentación', exact: true }).click();
  await expect(page).toHaveURL(/#01$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(chapters[0]);
});

test('pantalla completa se activa y permite continuar', async ({ page }) => {
  await page.goto('/#01');
  await page.getByRole('button', { name: 'Pantalla completa', exact: true }).click();
  await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
  await page.getByRole('button', { name: 'Siguiente', exact: true }).click();
  await expect(page).toHaveURL(/#02$/);
  await page.evaluate(() => document.exitFullscreen());
});

test('funciona desde contexto limpio bloqueando toda red externa', async ({ page, context }) => {
  const external: string[] = [];
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.protocol === 'http:' && url.hostname === '127.0.0.1' && url.port === '4173') {
      await route.continue();
    } else {
      external.push(url.href);
      await route.abort('internetdisconnected');
    }
  });
  await page.goto('/#01');
  for (let index = 0; index < chapters.length; index++) {
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(chapters[index]);
    if (index < chapters.length - 1) await page.keyboard.press('ArrowRight');
  }
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test('movimiento reducido conserva navegación y controles', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#06');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('OSRF SHIELD');
  await expect(page.getByRole('button', { name: 'Movimiento reducido', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('textbox', { name: 'Consulta', exact: true })).toBeVisible();
});

test('capturas reales y contenido sin recortes en escenas principales', async ({ page }, testInfo) => {
  for (const id of ['01', '04', '06', '07']) {
    await page.goto(`/#${id}`);
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    if (id === '06') {
      await expect.poll(() => page.evaluate(() => {
        const canvas = document.querySelector('.model-window canvas');
        const fallback = document.querySelector<HTMLButtonElement>('.model-window button:disabled');
        return Boolean(canvas?.getBoundingClientRect().height || fallback?.textContent === 'Vista 3D');
      })).toBe(true);
    }
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    const viewport = page.viewportSize()!;
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
    }));
    expect(dimensions.width).toBeLessThanOrEqual(viewport.width);
    expect(dimensions.height).toBeLessThanOrEqual(viewport.height);
    const stage = await page.locator('.stage').evaluate(element => ({
      width: element.scrollWidth, height: element.scrollHeight,
      availableWidth: element.clientWidth, availableHeight: element.clientHeight,
    }));
    expect(stage.width).toBeLessThanOrEqual(stage.availableWidth);
    expect(stage.height).toBeLessThanOrEqual(stage.availableHeight);
    for (const name of ['Capítulos', 'Anterior', 'Siguiente']) {
      const bounds = await page.getByRole('button', { name, exact: true }).boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.y).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(viewport.width);
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height);
    }
    await mkdir('artifacts/screenshots', { recursive: true });
    const path = resolve('artifacts/screenshots', `${testInfo.project.name}-chapter-${id}.png`);
    await page.screenshot({ path, animations: 'disabled', fullPage: true });
    await testInfo.attach(`chapter-${id}`, { path, contentType: 'image/png' });
  }
});
