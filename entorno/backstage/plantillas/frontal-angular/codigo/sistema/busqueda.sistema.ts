import { Builder, By, until, type WebDriver } from 'selenium-webdriver';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

/**
 * Pruebas de SISTEMA: la web desplegada, con su servicio detrás, usada desde un navegador de
 * verdad como la usaría una persona.
 *
 * El navegador no está en esta máquina: lo pone un grid de Selenium. Aquí se pide «un Chrome»
 * o «un Firefox» y el grid decide en qué nodo lo abre. Probar en un navegador más es añadirlo
 * a NAVEGADORES; las pruebas no cambian.
 *
 * Dónde está cada cosa lo dice el entorno, no la prueba: las mismas valen para el portátil de
 * quien desarrolla y para el pipeline.
 */
const GRID = process.env['SELENIUM_URL'] ?? 'http://localhost:4444';
const WEB = process.env['URL_DE_LA_WEB'] ?? 'http://localhost:4200';
const NAVEGADORES = (process.env['NAVEGADORES'] ?? 'chrome,firefox').split(',');

describe.each(NAVEGADORES)('Buscar palabras en los diccionarios, con %s', (navegador) => {
  let web: WebDriver;

  beforeAll(async () => {
    web = await new Builder().usingServer(GRID).forBrowser(navegador).build();
  });

  afterAll(async () => {
    // Si no se cierra, el navegador se queda ocupando un hueco del grid
    await web?.quit();
  });

  async function abrirElBuscador(): Promise<void> {
    await web.get(WEB);
    // Los diccionarios se piden al servicio al abrir: hasta que llegan no hay dónde elegir
    await web.wait(until.elementLocated(By.css('select#idioma option')), 20_000);
  }

  async function buscar(palabra: string, idioma: string): Promise<void> {
    await abrirElBuscador();
    await web.findElement(By.id('palabra')).sendKeys(palabra);
    await web.findElement(By.css(`select#idioma option[value="${idioma}"]`)).click();
    await web.findElement(By.css('button[type="submit"]')).click();
  }

  async function textoDe(selector: string): Promise<string> {
    const elemento = await web.wait(until.elementLocated(By.css(selector)), 20_000);
    return elemento.getText();
  }

  it('ofrece los diccionarios que tiene el servicio', async () => {
    await abrirElBuscador();

    const opciones = await web.findElements(By.css('select#idioma option'));
    const idiomas = await Promise.all(opciones.map((opcion) => opcion.getAttribute('value')));

    expect(idiomas).toEqual(expect.arrayContaining(['ES', 'EN']));
  });

  it('dice qué significa una palabra que está en el diccionario', async () => {
    await buscar('melón', 'ES');

    expect(await textoDe('section.encontrada')).toContain('«melón» existe en el diccionario');
    const significados = await web.findElements(By.css('section.encontrada ol li'));
    expect(significados.length).toBeGreaterThan(0);
  });

  it('avisa de que una palabra no está en el diccionario', async () => {
    await buscar('archilococo', 'ES');

    expect(await textoDe('section.no-encontrada')).toContain('«archilococo» no existe');
  });

  it('cada diccionario da sus propios significados', async () => {
    await buscar('apple', 'EN');

    expect(await textoDe('section.encontrada')).toContain('«apple» existe en el diccionario');
  });

  it('una búsqueda se puede enlazar: abrir su dirección la repite', async () => {
    await web.get(`${WEB}/?idioma=ES&palabra=${encodeURIComponent('melón')}`);

    expect(await textoDe('section.encontrada')).toContain('«melón»');
  });

  it('pide la palabra si se busca sin haber escrito ninguna', async () => {
    await abrirElBuscador();
    await web.findElement(By.css('button[type="submit"]')).click();

    expect(await textoDe('p.aviso.error[role="alert"]')).toContain('Escribe la palabra');
  });
});
