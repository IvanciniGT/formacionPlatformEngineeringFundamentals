
# Proyecto backend

Es un proyecto JAVA 17.
Se utiliza Spring Boot para el desarrollo del backend.
Monta un Servicio HTTP REST:

El proyecto empezó como una app de consola.

c:\> buscarPalabra manzana ES
La palabra manzana existe en el diccionario de ES.
Sus significados son:
- Fruto comestible del manzano, de forma redonda y sabor dulce o ácido.
- Árbol que produce manzanas.


Cuántos repos de git... cuántos archivos pom.xml? Cuantos componentes gordos?


- 1 I               <-
- 2 III                 = MONOLITO!
  - App             <-
  - Infra
  - BBDD
  - Backend
  - Frontal


8 o 9:
- Cómo gestiono los diccionarios (BACKEND) ... por ahora en ficheros
- Necesito alguien que defina cómo esos 2 pueden hablar entre si! API de comunicaciones. OJO API (no he dicho API REST)
- Cómo interactúo con el usuario (FRONTAL) ... por ahora en consola

Frontal                 v1.0.0
API-Diccionarios        v1.0.0                                       El tener algo como ESTO!
Diccionarios-Ficheros   v1.0.0                                              CONTRATOS. Esto me permite que esos componentes QUEDEN DESACOPLADOS.
CONTRATO/API para determinar el FORMATO DE LOS FICHEROS   v1.0.0     El tener algo como ESTO!
Ficheros de Diccionarios
- Ingles                v1.0.0 -> v1.0.1 -> v1.1.0
- Español               v1.0.0 -> v1.0.1

Y planteándolo así... esto se empieza a parecer mucho A NUESTRA BICICLETA!

DECATLON crea los componentes? NO, al menos no todos
Y que hacía? Definir/Especificar los compoentes y luego INTEGRAR

- Definir/Especificar ? CREAR APIS / CONTRATOS

Cuando diseñan/conceptualizan la bici... Dicen algo asi como:
- Esta bicicleta debe montar los neumáticos MICHELIN XJ22R? NO => MONILITO! Acoplarnos a ESOS NEUMÁTICOS CONCRETOS.
- Lo que diría más bien es: 
  Mi bicicleta necesita uina rueda de 26 pulgadas de diámetro, con 2 pulgadas de ancho y compatible con frenos de disco.
  Con cubierta de montaña adecuada para terrenos irregulares.
  Compatible con el cuadro y la horquilla de la bicicleta. ESTO SI. ESTO ES UNA ESPECIFICACION. UN CONTRATO ENTRE DECATHLON Y LOS PROVEEDORES DE COMPONENTES.
    Y esto permite a DECATHLON montar en la bicicleta cualquier neumático que cumpla con estas especificaciones, sin depender de un fabricante concreto.
El paso 1 es definir CONTRATOS / APIs
Una vez tengo los contratos.. miro a ver de donde saco las IMPLEMENTACIONES de esos contratos que voy a usar.
- Algunas las buscaré en el mercado, es decir, buscaré proveedores que cumplan con los contratos definidos.
- Otras las desarrollaré internamente si no encuentro implementaciones adecuadas en el mercado.
Eso si.. una bici se monta con ESPECIFICACIONES? NO
Una bici se monta con componentes concretos... Con ruedas FISICAS QUE PUEDA TOCAR!
Una especificación es PAPEL. Con papel no monto una bici!

    APP Consola
    Esta es la app. Lo que ejecuto  
           v
        LOGICA (procesar una petición) / CONTRATO <- Implementación
                                                            -> UI (CONTRATO/API) <- UI-Consola
                                                            -> GESTION DE DICCIONARIOS (CONTRATO/API) 
                                                                    ^
                                                           Diccionarios-Ficheros -> FORMATO PARA EL FICHERO DE DICCIONARIO
                                                                                            ^                      ^
                                                                                            |                      |
                                                                                        Español                Inglés


Con el tiempo esa app se convirtió en una app WEB (Angular) -> BACKEND JAVA/SPRING MICROSERVICIO HTTP REST -> BBDD
Y PASO DE LO UNO A LO OTRO SIN MODIFICAR NI UNA SOLA LINEA DE CODIGO!
                               ---------
Hay que añadir un huevo de código. NO IMPORTA AÑADIR CODIGO.
LO MALO EN UN SISTEMA ES TENER QUE MODIFICAR CODIGO -> PUEDO ROMPER MUCHAS COSAS.. y que tendré que PROBAR MUCHAS COSAS = MUERTE!


# V1

                    Cliente
    ------------------------------------------------------------------------------------------------------------------------------
    app-cliente > logica-api < logica-impl > ui-api              < ui-consola
                                           > diccionarios-api    < diccionarios-ficheros > formato-para-el-fichero-de-diccionario
                                                                                                    < español
                                                                                                    < inglés

Esta Versión tiene problemas ENORMES:
 1. Tengo control de qué versión tiene instalada cada empleado? NO (y si quiero imponerlo... flipa!)
 2. Cuando haya una incidencia en una instalación o en el uso? FLIPAS -> TICKET AL CAU... Qué versión tienen?
 3. Dos empleados pueden tener distintos resultados dependiendo de la versión que tengan instalada y de los diccionarios que estén usando
 4. Sale una nueva verisón del diccionario de español... que tengo que hacer? DISTRIBUIRLO A TODO EL MUNDO y CONFIAR EN QUE LO INSTALEN!
 5. Quiero cambiar el compotamiento de las búsquedas... Que ahora si buscan en mayusculas o minúsculas salga la palabra. -> MISMA AVENTURA!

Ninguno de estos problemas da la cara en DESARROLLO. Esto es lo que llamos el otro día TCO = Total Cost of Ownership (Costo Total de Propiedad)

# V2
                    Cliente                                                                      Servidor
    ---------------------------------------------------------------------------                ----------------------------------------------------------------
    app-cliente > logica-api < logica-impl > ui-api              < ui-consola                     APP-SERVIDOR
                                           > diccionarios-api   < DICCIONARIOS-REST > API_REST <     CONTROLADOR-REST  >  diccionarios-api    < diccionarios-ficheros 
                                                                                                                                                    ^
                                                                                                                      formato-para-el-fichero-de-diccionario
                                                                                                                                < español
                                                                                                                                < inglés


# V3
                    Cliente                                                                      Servidor
    ---------------------------------------------------------------------------                ----------------------------------------------------------------
    app-cliente > logica-api < logica-impl > ui-api              < ui-consola                     APP-SERVIDOR
                                           > diccionarios-api   < DICCIONARIOS-REST > API_REST <     CONTROLADOR-REST  >  diccionarios-api    < DICCIONARIOS_BBDD 
                                                                                                     CARGADOR-DE-BBDD
                                                                                                            ^
                                                                                                formato-para-el-fichero-de-diccionario
                                                                                                        < español
                                                                                                        < inglés


# V4
                    Cliente                                                                      Servidor
    ---------------------------------------------------------------------------                ----------------------------------------------------------------
   app-angular                                                                    > API_REST <     CONTROLADOR-REST  >  diccionarios-api    < DICCIONARIOS_BBDD 
                                                                                                     CARGADOR-DE-BBDD
                                                                                                            ^
                                                                                                formato-para-el-fichero-de-diccionario
                                                                                                        < español
                                                                                                        < inglés


    diccionarios-ficheros = BASURA!

ESTO ES ARQUITECTURA DE SOFTWARE!
No hay mucha gente que tenga conocimientos profundos de arquitectura, de patrones, de principios....

Entonces mejor el que si sabe.. que haga una plantilla que los demas puedan usar!


PIPELINES DE CI
 - Compilen
 - Ejecuten tests
 - Miren cobertura.
 - Manden a un sonarqube
 - Generen un informe!

---

Metodologías <> Herramientas <> Lenguajes <> Principios <> Patrones <> Arquitecturas <> Culturas
    scrum           git          java 27                                MONOLITO    
    agile           maven        ts                                     COMPONENTES DESACOPLADOSç




---

# Cloud

Conjunto de Servicios (relacionados con el mundi IT) que una empresa ofrece vía INTERNET, en un modelo de:
- Pago por uso
- AUTOSERVICIO

Esos servicios pueden ser de distinta naturaleza:
- Infraestructura como Servicio (IaaS) Alquilo máquinas, almacenamiento, redes.
- Plataforma como Servicio (PaaS) Alquilo BBDD, SISTEMAS DE MENSAJERIA, KUBERNETES (esto tiene infra por debajo)
      - Alquilando la infra, los programas y la administración.
- Software como Servicio (SaaS) Alquilo aplicaciones listas para usar.
  - Alquilo programas listos para usuario final

El modelo de autoservicio es o que ha permitido evolucionar de:
- Departamento de TI hipercentralizados
- Reinos de taifas (AGILE/DEVOPS...)
- Modelo Federado (ingeniería de plataformas)

Antes, para tener una Servidor en la empresa (servidor virtual), hacía una petición a Sistemas y esperaba a que lo aprobasen y lo configuraran y me lo dieran... 3 semanas.
   Se creaban con herramienta tipo VMWare.. que son herramientas manejadas por seres humanos, que crean la VM.

    HUMANO -> PETICION -> SISTEMAS -> HUMANO -> CONFIGURACION -> ENTREGA
    cliente                           proveedor

Hoy en día estamos en modelos de AUTOSERVICIO

    HUMANO -> PETICION -> PROGRAMA -> CONFIGURACION -> ENTREGA
    cliente                       
    No hay humanos de por medio!

    Los clouds nos dan esto, Kubernetes nos da eso, IDP nos da eso. AUTOSERVICIO

    Directamente el cliente pide su máquina y un programa se encarga de configurarla y entregarla.
    Es como ir al supermercado.. Tengo la carne en bandejitas.. no tengo a un carnicero cortandome bajo demanda los filetes para mi. Yo llego, cojo mi bandejita, pago (si puedo po la caja rapida, que no hay humanos tampoco, y me piro).. y 5 min tengo mi carne lista para cocinar.


---

# Somos un equipo que me piden montar un microservicio
# Dia 1

HAY QUE MONTAR LA HUEVA DE COSAS!
- Crear repo de git
- Configurar en ese repo a todo mi equipo (10 usuarios)
- Bloquear ramas main, desa...

- Dar de alta el proyecto en SonarQube
- Dar de alta el proyecto en Jenkins
- Dar de alta el proyecto en un registry de artefactos: NEXUS / ARTIFACTORY

- Necesitaré usuarios. El Jenkins, o a sonar o a NEXUS no suben las cosas mis usuarios humanos... Creo cuentas de servicio,que asigno a programas.. que son los que pueden acceder a subir cosas.

- Necesito infra:
  - Entorno de producción
  - Entorno de staging
  - Entorno de desarrollo
  Componentes:
    - BBDD
    - Sistemas de mensajería
    - Sistema de cache: Redis
    - Balanceador de carga
    - Proxy
    - Firewall
    - ...

- Necesito certificado SSL (uno en cada entorno)

- Necesitamos empezar a escribir código... 500 librerías:
  - Pruebas unitarias
  - Pruebas de integración
  - Pruebas de extremo a extremo (E2E)
  - Pruebas de rendimiento (JMETER)
  - ...
  - Configurando esos proyectos: pom.xml (JAVA) , package.json (Node.js), build.gradle (Gradle), 
  - Configurar Cucumber para pruebas de sistema, aceptación
  - Configurar librerias para cobertura de código
  - Configurar herramientas de prettier para formateo de código
  - ...

- Montar los pipelines DEVOPS.
  - Montar pipelines de CI (varios.. por ramas: pruebas unitarias, pruebas de integración, pruebas de extremo a extremo)
    - Que llamen al sonar
    - Cobertura
    - Que gener informes de pruebas
  - Montar pipelines de CD (despliegue continuo)
  - Que desplieguen en los distintos entornos (dev, staging, prod)
  - Que incluyan pasos de validación y rollback en caso de fallo
  

Si mi proyecto es muy muy muy espacial y único... BUENO
Pero es que al final el 90% de los proyectos son todos muy similares entre si! Hay grupos/tipos:
- Microservicio BBDD relacionales
- Microservicio BBDD NOSQL (MONGO)
- Microservicio BBDD relacionales y SISTEMA DE MENSAJERIA
- App frontal WEB Angular
- App mobile Android

---

# No siempre compensa montar un IDP.

Solo si hacemos muchos proyectos, y esosproyectos tienen ciertas similitudes entre sí, entonces compensa montar un IDP.
Si soy una consultora y tengo muchos proyectos, con muchos clientes... Posiblemente me traiga cuenta... enfrascarme en un tinglao como este... A ver si en 1 año o 2 tenemos algo.. que la gente pueda empezar a usar!
Y Cuando lo usen.. a los 6 meses / 1 año empezaré a ver rédito de todo el esfuerzo invertido.

Estos son proyectos a medio/LARGO plazo.

Esto implica crear un DPTO NUEVO EN LA EMPRESA! Esto implica cambios organizativos.
- ROLES/RESPONSABILIDADES
- Necesito gente con MUCHO CONOCIMIENTO

Trae cuenta.. Donde la trae SI! Y MUCHA!

Gano mucho:
- Dejo de reinventar la rueda
- Empiezo a trabajar el día 0
- Consigo estandarización en los proyectos
- No necesito tener a tanta gente formada en todas las herramientas y procesos desde cero
- Puedo centrarme en el valor del negocio desde el primer día
- Reduzco el riesgo de errores humanos al tener procesos estandarizados
- Mejoro la calidad del software entregado
- Facilito la incorporación de nuevos miembros al equipo
- ...

Necesita una inversión importante y dependo mucho del EQUIPO!


El proyecto lo haremos poco a poco.. y será incremental! ESTO ES LO QUE APORTA VALOR!

No me planteosacar el sistema cuando tengo 100 plantillas cojonudas.
El sistema lo saco cuando tengo 1 plantilla a medias/iniciada!

Quizás solo tengo una para microservicios (he identificado que es el tipo de proyectos que más comenzamos)
Solo empiezo creando el repo de git!