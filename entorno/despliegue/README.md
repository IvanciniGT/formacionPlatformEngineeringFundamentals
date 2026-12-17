# El proyecto de ejemplo, desplegado

El entorno de CI construye, prueba y publica imágenes. Esta carpeta arranca esas imágenes:
el servicio de diccionarios con su PostgreSQL y la web delante.

| Qué | Dirección |
|---|---|
| La web | http://localhost:8082 |
| El API, con su documentación interactiva | http://localhost:8081/swagger-ui.html |
| Una consulta directa | http://localhost:8081/api/v1/diccionarios/ES/palabras/melón |

```
navegador ──▶ web (nginx, 8082) ──/api──▶ servicio (Spring Boot, 8081) ──▶ bbdd (PostgreSQL)
```

Va aparte del entorno de CI, con su propio `docker-compose.yaml`: se puede parar y borrar
sin tocar Jenkins ni SonarQube. Lo único que comparten es el registry, de donde salen las imágenes.

## Arrancarlo

Hace falta el registry del entorno arrancado y que los pipelines de los dos proyectos hayan
publicado su imagen.

```
cp .env.ejemplo .env      # y poner los nombres de tus dos proyectos
docker compose up -d
docker compose ps
```

El servicio tarda unos 20 segundos: al arrancar carga los diccionarios en la base de datos.

## Operarlo

### Ver qué está pasando

```
docker compose ps                      # qué hay arrancado y con qué imagen
docker compose logs -f servicio        # el registro del servicio, en vivo
docker compose logs --tail 50 web      # las últimas peticiones que ha atendido la web
docker stats --no-stream               # memoria y CPU de cada contenedor
```

### Desplegar una versión nueva

Cuando un pipeline termina en verde deja en el registry una imagen nueva con dos etiquetas:
el número de la construcción y `latest`.

```
docker compose pull                    # trae lo último de cada imagen
docker compose up -d                   # recrea solo los contenedores cuya imagen ha cambiado
```

El ciclo completo: cambio en el código → `git push` → Jenkins lo ve en menos de 2 minutos →
pipeline en verde → estos dos comandos.

### Desplegar una versión concreta, o volver a la anterior

Qué versiones hay:

```
curl http://localhost:5001/v2/_catalog
curl http://localhost:5001/v2/NOMBRE-DEL-PROYECTO/tags/list
```

Se fija en el `.env` y se vuelve a levantar:

```
VERSION_DEL_SERVICIO=3
```

```
docker compose up -d
```

Volver atrás es lo mismo con el número anterior. Por eso en un entorno serio no se despliega
`latest`: con un número se sabe qué hay puesto y a qué volver.

### Reiniciar o parar una pieza

```
docker compose restart servicio
docker compose stop web
docker compose start web
```

### Mirar la base de datos

```
docker compose exec bbdd psql -U diccionarios -d diccionarios
```

```sql
\dt
select idioma, count(*) from palabras p join diccionarios d on d.id = p.diccionario_id group by idioma;
```

El servicio **vuelve a crear las tablas y a cargar los diccionarios cada vez que arranca**
(`spring.jpa.hibernate.ddl-auto=create`). Vale para este ejemplo, que es de solo lectura; con
datos de verdad sería lo primero que cambiar.

### Comprobar que funciona, sin navegador

```
curl http://localhost:8082/api/v1/diccionarios          # pasando por la web
curl http://localhost:8081/api/v1/diccionarios          # directo al servicio
```

Si la primera falla y la segunda no, el problema está en la web o en cómo llega al servicio.

## Parar y borrar

```
docker compose down          # para; la base de datos se conserva
docker compose down -v       # para y borra también la base de datos
```
