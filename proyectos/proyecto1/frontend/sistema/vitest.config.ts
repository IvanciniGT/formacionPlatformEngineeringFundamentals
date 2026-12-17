import { defineConfig } from 'vitest/config';

// Las pruebas de sistema no son de Angular: manejan un navegador de verdad contra la web ya
// desplegada. Por eso tienen su propia configuración y no pasan por «ng test».
export default defineConfig({
  test: {
    include: ['sistema/**/*.sistema.ts'],
    // Un navegador remoto tarda en abrirse bastante más de lo que tarda una prueba unitaria
    testTimeout: 60_000,
    hookTimeout: 120_000,
    // Los navegadores del grid son pocos: de uno en uno
    fileParallelism: false,
    reporters: ['default', ['junit', { outputFile: 'informes/sistema.xml' }]],
  },
});
