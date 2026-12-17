# proyecto1-backend

Servicio REST de consulta de diccionarios, con Spring Boot y base de datos relacional.

| Ruta | Qué devuelve |
|---|---|
| `GET /api/v1/diccionarios` | Los diccionarios que hay |
| `GET /api/v1/diccionarios/{idioma}` | Un diccionario |
| `GET /api/v1/diccionarios/{idioma}/palabras/{palabra}` | Los significados de una palabra |

## Dónde mirar

| Fichero | Qué se ve |
|---|---|
| `pom.xml` | Cómo se reparten las pruebas por tipo, la cobertura mínima y la conexión con SonarQube |
| `Jenkinsfile` | El pipeline: qué etapas hay y en qué contenedor corre cada una |
| `Dockerfile` | La imagen: empaqueta el jar ya probado, no compila |
| `app/servidor-rest-bbdd/` | La aplicación que se despliega |
| `rest/pruebas-de-sistema/src/main/resources/caracteristicas/` | Las pruebas de sistema, en Gherkin |

## Los tres tipos de prueba

Se distinguen por el nombre de la clase:

| Tipo | Nombre | Qué arranca | Cómo se lanzan |
|---|---|---|---|
| Unitarias | `*Test` | Nada | `mvn test` |
| Integración | `*IT` | Spring, una base de datos o un servidor HTTP | `mvn verify` |
| Sistema | `PruebasDeSistema` | La aplicación entera, comprobada por HTTP con Cucumber | `mvn verify -Psistema` |

`mvn verify` falla si un módulo no llega al 90 % de cobertura, en instrucciones y en ramas.

## Lanzarlo sin tener Java ni Maven instalados

Lo mismo que hace el pipeline: cada cosa, en un contenedor.

```
docker run --rm -v cache-maven:/root/.m2 -v "$PWD":/obra -w /obra maven:3.9-eclipse-temurin-17 mvn -B -ntp test
docker run --rm -v cache-maven:/root/.m2 -v "$PWD":/obra -w /obra maven:3.9-eclipse-temurin-17 mvn -B -ntp verify -Dsaltar.unitarias=true
```
