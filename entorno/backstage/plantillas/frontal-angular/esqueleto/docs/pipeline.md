# El pipeline

Está en el `Jenkinsfile` de la raíz. Jenkins lo ejecuta con cada cambio en `main`; cada etapa
corre en un contenedor que se crea para ella.

| Etapa | Qué hace | Si falla |
|---|---|---|
| Instalar dependencias | `npm ci` | `package.json` y `package-lock.json` no cuadran |
| Contrato | Comprueba que los tipos corresponden al OpenAPI de `contrato/` | Alguien cambió uno sin regenerar los otros |
| Pruebas unitarias | Vitest, con cobertura | Alguna prueba no pasa |
| Construir | `ng build` | No compila |
| Calidad del código | Manda el código y la cobertura a SonarQube | — |
| Umbral de calidad | Espera el veredicto de SonarQube | El código nuevo no supera el umbral |
| Construir la imagen | Un nginx con lo ya construido | — |
| Pruebas de sistema | Arranca esa imagen y el servicio, y la prueba en Chrome y Firefox | Algo no funciona en algún navegador |
| Publicar la imagen | La sube al registry | — |

Solo llega al registry una imagen que ha pasado las pruebas de sistema.

## De qué depende

Las pruebas de sistema usan la imagen `localhost:5001/${{ values.servicio }}:latest`, que
publica el pipeline de ese servicio. Está apuntado en `pipeline.properties`. Si ese servicio
todavía no ha publicado ninguna imagen, la etapa falla.

## Dónde mirar

- **Jenkins**: [el pipeline](http://localhost:8080/job/${{ values.nombre }}/).
- **SonarQube**: [el proyecto](http://localhost:9000/dashboard?id=${{ values.nombre }}).
- **La imagen**: `localhost:5001/${{ values.nombre }}`.

```
docker run --rm -p 8082:80 -e URL_DEL_SERVICIO=http://host.docker.internal:8080 localhost:5001/${{ values.nombre }}:latest
```
