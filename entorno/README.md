# El entorno de integración continua

Todo lo que hemos ido nombrando en el curso, funcionando en tu máquina: un Jenkins que lanza
cada etapa en su contenedor, un SonarQube, un grid de Selenium, un registry de imágenes y un
portal Backstage con dos plantillas que crean proyectos que usan todo lo anterior desde el
primer commit.

Esta guía va desde cero: de una máquina con Docker a tener un microservicio y su frontal
creados desde el portal, con sus pipelines en verde.

## Lo que necesitas

### Memoria

Es lo que más limita. Medido con todo arrancado y sin ningún pipeline en marcha:

| Contenedor | Memoria en reposo |
|---|---|
| SonarQube | 3,7 GB |
| Jenkins | 1,4 GB |
| Grid de Selenium (concentrador + Chromium + Firefox) | 1,1 GB |
| Backstage | 0,4 GB |
| PostgreSQL | 0,25 GB |
| Registry | 0,05 GB |
| **Total en reposo** | **unos 7 GB** |

A eso se suma lo que gasta cada pipeline mientras corre (un contenedor de Maven o de Node,
más la aplicación y su base de datos en las pruebas de sistema) y, la primera vez, la
construcción de la imagen de Backstage.

| Memoria asignada a Docker | Qué tal va |
|---|---|
| 8 GB | No llega: SonarQube o las construcciones acaban muriendo |
| **12 GB** | Lo mínimo razonable, con un pipeline a la vez |
| **16 GB o más** | Holgado, con varios pipelines a la vez |

En Docker Desktop se cambia en *Settings → Resources → Memory*. Viene con 8 GB o menos.
En una máquina en la nube, una de 4 núcleos y 16 GB va bien; con 8 núcleos y 32 GB, sobrada.

### Lo demás

- **Docker** con Compose v2 (`docker compose version`). Vale Docker Desktop.
- **Unos 15 GB de disco** para imágenes y volúmenes.
- **Una cuenta de GitHub.** Las plantillas crean ahí los repositorios.
- Los puertos **7007, 8080, 9000, 4444 y 5001** libres, y el **8081 y 8082** para el despliegue del paso 8.
- Solo en Linux: SonarQube pide subir un límite del núcleo.
  ```
  sudo sysctl -w vm.max_map_count=262144
  ```

Está pensado para usarse **en la misma máquina en la que se abre el navegador**: las
direcciones son `localhost`. Si lo arrancas en una máquina remota, lo más simple es un túnel
SSH con esos cinco puertos.

## Paso 1. El código

```
git clone https://github.com/IvanciniGT/formacionPlatformEngineeringFundamentals.git
cd formacionPlatformEngineeringFundamentals/entorno
cp .env.ejemplo .env
```

Todo lo que sigue se hace en esa carpeta `entorno`. El fichero `.env` es tuyo: no se sube al
repositorio.

## Paso 2. Un token de GitHub

Con él Backstage crea los repositorios y Jenkins los lee.

1. Abre https://github.com/settings/tokens → *Generate new token (classic)*.
2. Marca el permiso **`repo`**.
3. Copia el token al `.env`, junto con tu usuario:

```
GITHUB_USUARIO=tu-usuario
GITHUB_TOKEN=ghp_...
```

Si usas la CLI de GitHub, `gh auth token` te da uno que ya tienes.

## Paso 3. Entrar en Backstage con tu cuenta de GitHub (opcional)

Sin este paso se entra igual, como invitado. Para entrar con tu cuenta hay que dar de alta
una *OAuth App*:

1. Abre https://github.com/settings/developers → *New OAuth App*.
2. Rellena:

   | Campo | Valor |
   |---|---|
   | Application name | El que quieras |
   | Homepage URL | `http://localhost:7007` |
   | Authorization callback URL | `http://localhost:7007/api/auth/github/handler/frame` |

3. Pulsa *Generate a new client secret* y copia los dos valores al `.env`:

```
GITHUB_CLIENT_ID=Ov23...
GITHUB_CLIENT_SECRET=...
```

El puerto es el 7007 en los dos sitios: aquí Backstage sirve la web y el backend por el mismo.

## Paso 4. Arrancar

```
docker compose up -d --build
```

La primera vez construye las imágenes de Jenkins y de Backstage y descarga las demás: entre
5 y 15 minutos según la máquina y la conexión. Las siguientes veces, un par de minutos, que
es lo que tarda SonarQube en estar listo.

Comprueba que ha arrancado todo:

```
docker compose ps -a
```

Tiene que salir todo `running` (SonarQube y PostgreSQL, además, `healthy`) y `preparar-sonar`
como `exited (0)`: es un trabajo de un solo uso que deja SonarQube listo para Jenkins.

| Herramienta | Dirección | Usuario |
|---|---|---|
| Backstage | http://localhost:7007 | Tu cuenta de GitHub, o invitado |
| Jenkins | http://localhost:8080 | `admin` / `admin` |
| SonarQube | http://localhost:9000 | `admin` / `Curso-Plataformas-1` |
| Grid de Selenium | http://localhost:4444 | — |
| Registry | http://localhost:5001/v2/_catalog | — |

En Jenkins verás un único trabajo, `alta-de-proyecto`. Es normal: los demás los crea Backstage.

## Paso 5. El primer microservicio

1. Abre Backstage y entra.
2. En el menú, **Create** → *Microservicio Java con Spring Boot*.
3. Rellena:
   - **Nombre**: `diccionarios` (en minúsculas y con guiones).
   - **Para qué sirve**: una frase.
   - **Equipo responsable**: `desarrollo`.
   - **Repositorio**: tu usuario de GitHub como *owner* y el mismo nombre como repositorio.
4. Pulsa *Create*. En menos de un minuto la plantilla:
   - crea el repositorio en GitHub con un proyecto completo,
   - da de alta el pipeline en Jenkins y lanza la primera construcción,
   - registra el servicio en el catálogo.

Ahora mira lo que ha pasado en cada sitio:

- **Jenkins** → trabajo `diccionarios`. Tarda unos 6 minutos la primera vez. Verás las etapas
  una a una; dentro de la construcción, los resultados de las pruebas, la cobertura y el
  informe *Pruebas de sistema* con los escenarios de Cucumber.
- **SonarQube** → proyecto `diccionarios`, con su cobertura y el veredicto del umbral de calidad.
- **Registry** → http://localhost:5001/v2/diccionarios/tags/list
- **Backstage** → *Catalog* → `diccionarios`. La pestaña *Docs* tiene la documentación del
  proyecto, generada a partir de su repositorio. La primera vez tarda unos segundos.

Y la imagen ya se puede arrancar:

```
docker run --rm -p 8081:8080 localhost:5001/diccionarios:latest
# http://localhost:8081/api/v1/diccionarios/ES/palabras/melón
# http://localhost:8081/swagger-ui.html
```

## Paso 6. Su frontal

Espera a que el pipeline del microservicio haya terminado: el frontal se prueba contra la
imagen que ese pipeline publica.

1. **Create** → *Frontal web con Angular*.
2. Nombre `diccionarios-web`, y en **Servicio de diccionarios que usa**, `diccionarios`.
3. *Create*.

Su pipeline tarda unos 3 minutos. En la etapa *Pruebas de sistema* arranca la web y el
servicio y los prueba desde Chrome y desde Firefox. Si abres http://localhost:4444 mientras
corre, verás las sesiones de los navegadores.

```
docker run --rm -p 8082:80 -e URL_DEL_SERVICIO=http://host.docker.internal:8081 localhost:5001/diccionarios-web:latest
# http://localhost:8082   (con el microservicio del paso anterior arrancado)
```

## Paso 7. Un cambio

Clona uno de los dos repositorios, cambia algo y haz `git push` a `main`. En menos de 2
minutos Jenkins lo ve y relanza el pipeline. (Pregunta él cada 2 minutos: a un Jenkins en
`localhost` GitHub no puede avisarle.)

Dos pruebas que merece la pena hacer:

- **Rompe una prueba.** El pipeline se para en esa etapa y no publica imagen.
- **Añade código sin pruebas** al microservicio. Se para en *Pruebas de integración*: la
  cobertura del módulo baja del 90 %.

## Paso 8. Desplegarlo

Las imágenes que publican los pipelines se arrancan con el `docker-compose.yaml` de la carpeta
[despliegue](despliegue/README.md): el servicio con su PostgreSQL y la web delante. Allí está
también cómo operarlo: ver registros, desplegar una versión nueva y volver a la anterior.

```
cd despliegue
cp .env.ejemplo .env
docker compose up -d       # http://localhost:8082
```

## Qué hay en cada carpeta

| Carpeta | Qué es |
|---|---|
| `docker-compose.yaml` | El entorno entero. Empieza a leer por aquí |
| `jenkins/` | La imagen de Jenkins: sus plugins y **toda** su configuración, como código |
| `sonar/` | El script que deja SonarQube listo para Jenkins al arrancar |
| `postgres/` | Las bases de datos que se crean la primera vez |
| `backstage/portal/` | La aplicación Backstage: se construye, no se descarga |
| `backstage/plantillas/` | Las dos plantillas. Se leen en caliente: se cambian sin reconstruir nada |
| `backstage/catalogo/` | Los equipos |
| `despliegue/` | Aparte del entorno: arranca las imágenes que publican los pipelines |

Cada plantilla tiene tres partes:

| | |
|---|---|
| `template.yaml` | Qué se pregunta y qué pasos se dan con las respuestas |
| `codigo/` | El proyecto de partida, tal cual: compila y pasa sus pruebas aquí mismo |
| `esqueleto/` | Lo que cambia en cada proyecto: su ficha del catálogo y su documentación |

## Cómo encajan las piezas

```
 Backstage ──crea──▶ repositorio en GitHub ◀──lee cada 2 min── Jenkins
     │                                                           │
     └──pide el alta del pipeline (trabajo «alta-de-proyecto»)──▶│
                                                                 │ cada etapa, un contenedor
                    ┌────────────────┬───────────────┬───────────┴──┐
                    ▼                ▼               ▼              ▼
               Maven / Node      PostgreSQL       Selenium       SonarQube ──veredicto──▶ Jenkins
                                de usar y tirar     grid                                     │
                                                                                             ▼
                                                                                         Registry
```

Tres decisiones que conviene saber:

- **Jenkins no tiene instalado ni Java, ni Maven, ni Node.** Usa el Docker de la máquina para
  lanzar un contenedor por etapa. Qué versión de cada herramienta se usa lo dice el
  `Jenkinsfile` de cada proyecto.
- **En Jenkins no se crea nada a mano.** Su único trabajo de serie es `alta-de-proyecto`, que
  es al que llama Backstage. Si se borra el volumen de Jenkins, vuelve a arrancar igual.
- **Qué hace el pipeline de un proyecto está en su repositorio**, en el `Jenkinsfile` que
  trajo la plantilla. El equipo puede cambiarlo; el entorno no hay que tocarlo.

## Si algo no va

| Qué pasa | Por qué | Qué hacer |
|---|---|---|
| SonarQube no pasa de `starting` o se reinicia | Falta memoria, o en Linux falta el `vm.max_map_count` | Subir la memoria de Docker; ejecutar el `sysctl` de arriba |
| Jenkins no arranca y `preparar-sonar` no es `exited (0)` | Jenkins espera a que SonarQube esté preparado | `docker compose logs preparar-sonar` |
| La plantilla falla en *Crear el repositorio en GitHub* | El token no tiene permiso `repo`, o el repositorio ya existe | Revisar `GITHUB_TOKEN`; elegir otro nombre |
| El pipeline falla al clonar | `GITHUB_USUARIO` o `GITHUB_TOKEN` vacíos al arrancar Jenkins | Corregir el `.env` y `docker compose up -d jenkins` |
| El frontal falla en *Pruebas de sistema* al descargar una imagen | El microservicio que usa todavía no ha publicado la suya | Esperar a su pipeline y relanzar el del frontal |
| El puerto 5000 está ocupado | No se usa: el registry va en el 5001 porque en macOS el 5000 es de AirPlay | — |
| He cambiado el `.env` y no se nota | Las variables se leen al crear el contenedor | `docker compose up -d` |

En el registro de la etapa *Cobertura* del microservicio salen avisos `Source file ... not
found`. No afectan: las cifras de cobertura se publican igual.

## Lo que este entorno no es

Está hecho para entenderlo y trastear en un portátil. Antes de llevar algo así a una empresa:

- Jenkins corre como `root` y con el socket de Docker de la máquina: quien pueda lanzar un
  pipeline manda en la máquina entera. En serio se usan agentes aparte.
- Una sola base de datos PostgreSQL para todas las herramientas, sin copias de seguridad.
- Contraseñas de ejemplo, y en un fichero.
- Jenkins pregunta a GitHub cada 2 minutos en vez de recibir avisos.
- La rama `main` de los repositorios que se crean no queda protegida.
- En Backstage puede entrar cualquiera con cuenta de GitHub, y también como invitado.
- Solo hay integración continua: nada se despliega en ningún entorno.

## Parar y borrar

```
docker compose down         # para; los datos se conservan
docker compose down -v      # para y borra los datos: la próxima vez empieza de cero
```

Los repositorios creados en GitHub no se borran solos. Tampoco las cachés de Maven y npm de
los pipelines, que están en dos volúmenes aparte:

```
docker volume rm cache-maven cache-npm
```
