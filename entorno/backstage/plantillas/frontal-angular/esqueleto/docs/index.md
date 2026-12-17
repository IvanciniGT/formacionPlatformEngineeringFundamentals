# ${{ values.nombre }}

${{ values.descripcion }}

## Qué trae de partida

Un buscador de palabras en diccionarios, completo y funcionando: sirve de ejemplo de cómo se
organiza el código y de dónde va cada cosa. Lo normal es ir sustituyéndolo por lo propio.

Usa el servicio **${{ values.servicio }}**, al que llama por su contrato OpenAPI.

## Cómo está organizado

| Carpeta | Qué hay |
|---|---|
| `contrato/` | El documento OpenAPI del servicio. De él se generan los tipos de TypeScript |
| `src/app/contrato/` | Esos tipos. **Generados**, no se escriben a mano |
| `src/app/servicio/` | El cliente HTTP: una función por operación del contrato |
| `src/app/logica/` | Qué significa cada respuesta del servicio |
| `src/app/busqueda/` | Las pantallas |
| `sistema/` | Las pruebas de sistema, con Selenium |

## El contrato

El frontal no conoce el código del servicio, solo su contrato. Cuando el servicio lo cambia:

```
# 1. Traer el openapi.json nuevo a contrato/
# 2. Regenerar los tipos
npm run contrato
```

Si lo que ha cambiado afecta a algo que el frontal usa, deja de compilar: se entera uno al
construir y no en producción.

## Arrancarlo

```
npm ci
npm start
```

Necesita el servicio en `http://localhost:8080`; se puede arrancar la imagen que publica su pipeline:

```
docker run --rm -p 8080:8080 localhost:5001/${{ values.servicio }}:latest
```
