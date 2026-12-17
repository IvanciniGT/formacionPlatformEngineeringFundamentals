# proyecto1-frontend

Buscador web de palabras, con Angular. Llama al servicio `proyecto1-backend` por su contrato OpenAPI.

## Dónde mirar

| Fichero | Qué se ve |
|---|---|
| `Jenkinsfile` | El pipeline: qué etapas hay y en qué contenedor corre cada una |
| `Dockerfile` y `nginx/` | La imagen: un nginx con lo ya construido, que reenvía `/api` al servicio |
| `contrato/openapi.json` | El contrato del servicio. De él se generan los tipos de `src/app/contrato/` |
| `src/**/*.spec.ts` | Las pruebas unitarias, junto al código que prueban |
| `sistema/busqueda.sistema.ts` | Las pruebas de sistema: un navegador de verdad, con Selenium |
| `pipeline.properties` | Contra qué servicio se hacen las pruebas de sistema |
| `sonar-project.properties` | Qué tiene que mirar SonarQube |
| `docs/arquitectura.md` | Cómo está organizado el código y por qué |

## Los dos tipos de prueba

| Tipo | Qué prueban | Cómo se lanzan |
|---|---|---|
| Unitarias | Cada pieza por separado, sin navegador ni servicio | `npm test` · `npm run test:ci` |
| Sistema | La web desplegada, con su servicio, en Chrome y Firefox de un grid de Selenium | `npm run test:sistema` |

## Lanzarlo sin tener Node instalado

```
docker run --rm -v cache-npm:/root/.npm -v "$PWD":/obra -w /obra node:24-trixie-slim sh -c "npm ci --no-audit --no-fund && npm run test:ci"
```
