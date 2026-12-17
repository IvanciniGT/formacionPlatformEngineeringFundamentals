# Cómo se prueba

| Tipo | Dónde están | Qué prueban | Con qué |
|---|---|---|---|
| Unitarias | `src/**/*.spec.ts`, junto al código | Cada pieza por separado, sin navegador ni servicio | Vitest |
| Sistema | `sistema/*.sistema.ts` | La web desplegada, con su servicio, desde un navegador de verdad | Selenium |

## Unitarias

```
npm test              # mientras se desarrolla: se relanzan al guardar
npm run test:ci       # una vez, con cobertura e informes: lo que hace el pipeline
```

## De sistema

El navegador no está en la máquina que lanza las pruebas: lo pone un **grid de Selenium**. La
prueba pide «un Chrome» o «un Firefox» y el grid decide dónde abrirlo. Probar en un navegador
más es añadirlo a la lista; las pruebas no cambian.

```
SELENIUM_URL=http://localhost:4444 \
URL_DE_LA_WEB=http://...             \
NAVEGADORES=chrome,firefox           \
npm run test:sistema
```

`URL_DE_LA_WEB` tiene que ser una dirección que vean **los navegadores del grid**, no solo esta
máquina. Mientras corren se pueden ver en [el grid](http://localhost:4444).
