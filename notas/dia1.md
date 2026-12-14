# 60 años atrás!

## Gran crisis del software

Esto ocurrió hace unos 60 años... Finales de los 60.
Esta crisis desembocó en la aparición/creación de la ingeniería de software.

En esos momentos llevábamos más de 2 décadas construyendo software.
Hubo un problemón enorme... los sistemas comenzaron a hacerse tan complejos que eran imposibles de mantener.

De esta época vienen grandes pensadores del mundo del software y grandes principios y conceptos que aún hoy en día seguimos aplicando.
- Cohesión
- Acoplamiento
- Modularidad
- Abstracción

- Constantine
- Parnas
- Dijkstra

- Structured programming

Una de las cosas que se empiezan a hacer es poner un poco de orden en la forma en la que se acometen los proyectos de software.

    "Un programa, por definición, es un producto sujeto a cambios y mantenimiento"

    Que un producto de software (programa) funcione es lo de menos! Se da por descontado.

    "Un coche es, por definición, un producto sujeto a mantenimientos"

Aparecen las metodologías clásicas de gestión de proyectos de software: Waterfall y sus variantes (V, espiral...)

    Arranca un proyecto:
    - Requisitos
      - Planificación Completa
        - Diseño
          - Implementación
            - Pruebas
              - Despliegue
                - Mantenimiento

Las metodologías tradicionales dieron sus frutos. Empezamos a crear software mucho más mantenible.
Evidentemente no fue solo cuestión de metodologías. También:
- Herramientas nuevas (sistemas de control de versiones)
- Arquitecturas nuevas (cliente-servidor, modularidad, ...)
- Lenguajes nuevos (orientados a objetos, ...)

Pero vinieron con sus propios problemas:
- Burocracia excesiva
- Lentitud a la hora de entregar valor al cliente
- Proyectos que seguían siendo difíciles de mantener (menos.. pero seguían siendo difíciles)

Para resolver muchos de esos problemas, hace 25 años (2001) un grupito de 17 individuos... se juntaron en una cabaña.. un finde! Al salir, llevaban bajo el brazo: EL MANIFIESTO PARA EL DESARROLLO ÁGIL DE SOFTWARE.

Una nueva forma (al menos unas nuevas ideas) acerca de cómo debía gestionarse un proyecto de software.
Son una evolución de las metodologías tradicionales, pero con un enfoque más centrado en el cliente y en la entrega continua de valor.

---

# Metodologías ágiles

## Principal característica de una metodología ágil

Entregar el producto al cliente de forma incremental para ir obteniendo feedback rápido de mi cliente.

Cada 2, 3, 4, 6 semanas hay paso a producción... y lo que subas tiene que ser 100% funcional.

- Primera instalación: 5% de la funcionalidad (100% funcional)
- Segunda instalación: +10% de la funcionalidad (100% funcional)
- Tercera instalación: +5% de la funcionalidad (100% funcional)

> Extraído del manifiesto ágil:
    NOTA (A):
        El software funcionando es la MEDIDA principal de progreso > Esta frase, define un indicador para un cuadro de mando!

                                                Atributo
                                           -------------------------
        La MEDIDA principal de progreso es el "software funcionando"
           ------
           NUCLEO DEL SUJETO
        ------------------------------- ---------------------------
        Sujeto                          Predicado Copulativo

    La forma en la que vamos a medir que tal va el proyecto (su grado de avance) es a través del concepto "software funcionando".

    Qué es eso de "software funcionando"? Un producto que hace lo que se espera de él.

    Pregunta, quién dice que el software está funcionando?
        - ~~El cliente~~ Al cliente le tiene que llegar un producto que funcione! Cómo va a ser su responsabilidad decir si aquello funciona?
        - Las pruebas! Otra cosa es que las pruebas se diseñan contra unos requisitos.
          Y el cliente ayuda (algo... poco) con la definición de esos requisitos.

          El cliente acepta o no el producto... pero no porque funcione o no! Debe de funcionar.
          Lo aceptará en base a si se adecua a lo que él esperaba o necesita.

          Quizás el cliente no ha fijado bien los requisitos... o yo no los entendí bien.

    De hecho, hoy en día, para determinar cómo va un proyecto lo que hacemos es mirar el número de pruebas que pasan o no pasan, sobre el total de pruebas que van a hacerse en ese momento. Y eso es un indicador de si el software funciona o no.

## Hitos vs Sprints

Antiguamente el jefe de proyecto, al planificar el proyecto definía un calendario de HITOS.

    Hito 1: 10 Enero. **R1, R2, R3**     ---> Interno
        - Si llegado el 10 de Enero no estaba el R3:
          - Ostias pa tos los laos!
          - Alarmas
          - Reuniones de emergencia
          - Replanificación del hito 1: Nueva fecha 20 de Enero. R1, R2, R3
    Hito 2: 10 Febrero R4, R5, R6
    Hito 3: 10 Marzo   R7, R8, R9

---
    Sprint 1: **10 Enero**. R1, R2, R3   ---> Entrega al cliente (PRODUCCION)
        - Si llegado el 10 de Enero no está el R3:
          - Ostias pa tos los laos!
          - Alarmas
          - Vamos a pro con el R1 y R2... la fecha no se mueve ni un minuto!
          - Y el R3 pasa al siguiente sprint, con el resto de requisitos que le toquen.
    Sprint 2: 10 Febrero
    Sprint 3: 10 Marzo

## Las metodologías ágiles no son la panacea

Si bien nos ayudaron mucho con muchos de los problemas que teníamos al usar las metodologías tradicionales, también trajeron sus propios problemas.

    Sprint 1: 10 Enero. 5 requisitos implementados... a pro!
        Pruebas de los 5 requisitos implementados.
    Sprint 2: 10 Febrero. Otros 6 requisitos... a pro!
        Pruebas de los 6 requisitos implementados + pruebas de los 5 requisitos anteriores.
    Sprint 3: 10 Marzo. Otros 4 requisitos... a pro!
        Pruebas de los 4 requisitos implementados + pruebas de los 6 requisitos anteriores + pruebas de los 5 requisitos anteriores.

Resultado.. Al aplicar una metodología ágil, las pruebas se multiplican como chinches!
            Al aplicar una metodología ágil, las instalaciones se multiplican (en pre, Q&A, test, pro)

En un proyecto hago 15 pases a producción en lugar de 1 que hacía antes.

Y de dónde sale la pasta? Y el tiempo? Y los recursos para tanta prueba / instalación? NO HAY NI PASTA NI TIEMPO NI RECURSOS PARA TAN MAGNA OBRA!
Solución: AUTOMATIZAR LAS PRUEBAS Y LAS INSTALACIONES!

    No es posible adoptar una metodología ágil sin abrazar una cultura devops!

---

# Qué es Automatizar?

Crear una máquina (o cambiar el comportamiento de una mediante un programa) que haga las tareas que antes hacía un humano, con sus manitas.

Puedo automatizar el lavado de la ropa: LAVADORA
Incluso esa máquina tiene (admite) PROGRAMAS de lavado: Frío, Caliente, Rápido, Delicado, etc.

En el mundo IT, la máquina ya la tenemos: COMPUTADORA.
Automatizar = CREAR PROGRAMAS que hagan las tareas que antes hacía un humano, con sus manitas.

---

# Qué es DEVOPS?

No es un perfil... al menos no lo ha sido durante muchos años.
Es una cultura, es una filosofía, un movimiento en pro de la AUTOMATIZACION.
En la empresa... Chic@s... vamos a automatizar todo lo que se pueda!!!! Vamos a hacer DEVOPS !!!

Quiero automatizar todo lo que se pueda entre el DEV -> OPS.

Parte de conceptos de ALM: Application Lifecycle Management

                                    Qué es automatizable?           Herramientas

    Plan                            poco
    Code                            cada día más (IA)
    Build                           TOTALMENTE                  JAVA:  Maven, Gradle, SBT
                                                                JS:    npm, yarn, pnpm, webpack
                                                                .Net:  MSBuild, dotnet, nuget
                                                                C/C++: make, cmake
    --------> Si consigo automatizar hasta aquí?                            DESARROLLO AGIL!
            Tener mi código en un repo de un Sistema de Control de Versiones (Git, SVN, Mercurial, CVS...)
            Y ser capaz de compilarlo / empaquetarlo en automático.
    Test                            OJO!
        Definición de las pruebas   cada día más (IA)
        Ejecución de las pruebas    TOTALMENTE
                                                                Unitarias:
                                                                Java: JUnit, TestNG
                                                                JS:   Jest, Mocha
                                                                .Net: NUnit, xUnit
                                                                Apps Web: Selenium, Cypress, Karma
                                                                Mobile: Appium
                                                                API: Postman, RestAssured, SoapUI, ReadyAPI, Karate
                                                                Performance: JMeter, Gatling, Locust
                                                                Seguridad: OWASP ZAP, Burp Suite, Nessus
                                                                Calidad de código: SonarQube, Checkstyle, PMD, ESLint

        Antes un humano hacía pruebas sobre un programa.
        Ahora un programa hace las pruebas sobre otro programa. Quién crea este programa?
            Necesitamos una versión 2.0 de los testers!
            - La v1.0 de los testers sabía hacer pruebas manuales.... y tenían los conocimientos necesarios para hacer pruebas de calidad.
            - La v2.0 de los testers, su trabajo ya no es hacer las pruebas... sino hacer programas (o configurarlos) que hagan las pruebas por ellos.

        Y dónde ejecuto esas pruebas?
            En la máquina del desarrollador? NO... Por qué? Porque no me fío.. la máquina del dev está MALEA!
            En la máquina del tester?        NO... Por qué? Porque no me fío.. la máquina del tester está MALEA!
            En un entorno de pruebas precreado para tal fin?
                                             YA NO! Esto valía con met. tradicionales.
                Ese entorno ha recibido muchos nombres.. cada empresa lo llama de una manera: Test, Pruebas, Q&A, PRE, Integración, Staging
                Con met tradicionales, cuántas veces instalaba en esos entornos? 3 veces? mal contadas.
                Pero con met. ágiles, cuántas veces tengo que instalar en esos entornos? 300 veces!
                Y después de 10 instalaciones... una sobre otra... sabéis como va a estar ese entorno? MALEAO!!!!

            Hoy en día la tendencia es tener entornos de prueba de usar y tirar! como los pañuelos de la nariz!
                Cada vez que tengo que hacer una prueba, me creo un entorno nuevo, limpio, con la configuración que necesito para esa prueba... y después de usarlo... lo destruyo.
                Y tengo pasta? Y recursos? Y tiempo? para crear tanto entorno y borrarlo? NO: Lo automatizo:
                    - Infraestructura como código:  Terraform, Pulumi, AWS CloudFormation
                    - Gestión de configuración:     Ansible, Puppet, Chef, SaltStack, Scripts de la bash, ps1...
                    - Contenedores:                 Docker, Podman, Kubernetes
                    - Máquinas virtuales:           Vagrant, Packer
                    - Cloud:                        AWS, Azure, GCP

                Y quien crea programas con esas herramientas? Los desarrolladores? Los SYSADMINS de toda la vida!.. En realidad una v2.0 de los SYSADMINS, que ya no se dedican a configurar máquinas (v1.0)... sino a crear programas (o configurarlos) que creen/configuren máquinas por ellos.

                ESTO ES LO QUE MUCHAS VECES SE MAL-LLAMA DEVOPS! Al sysadmin v2.0
                Pero sería igual de absurdo llamar devops al tester 2.0... también usa programas de automatización
                O a los desarrolladores que ahora usan maven, o npm... y ya no descargan dependencias a mano... también usan programas de automatización... llamemos devops a los desarrolladores v2.0 también!

    --------------------------> CI: Integración Continua.
                        Tener CONTINUAmente en el entorno de INTEGRACION la última versión de los desarrolladores sometida a pruebas automáticas.
                        Cuál es el producto de un proceso/programa/pipeline de CI? Un INFORME DE PRUEBAS EN TIEMPO REAL! ** VER (A)
    Release
        El acto de liberar el código...     TOTALMENTE AUTOMATIZABLE
        El ponerlo en manos de mi cliente: Google Play, App Store, Docker hub, Artifactory, Nexus
    ---------------------------> CD: Entrega Continua. Continuous Delivery

    Deploy              TOTALMENTE AUTOMATIZABLE:
                         Terraform, Ansible, Scripts de la bash, ps1...
                         Contenedores (Kubernetes, Openshift, Tanzu, EKS, GKE, AKS...)
    ---------------------------> CD: Despliegue Continuo. Continuous Deployment.

    Operate             Kubernetes, Openshift...      (reinicios, escalado, gestión de logs)
    Monitor             Nagios, Prometheus, Grafana, New Relic, ELK,...
    ---------------------------> Devops completo

## Nos falta una cosa! El segundo nivel de automatización

He creado la lavadora... YA TENGO AUTOMATIZADO EL LAVADO DE LA ROPA? En parte... quién la carga? Quién le da al play?

Monto una persiana... la subo y bajo con cuerdita: MANUAL
1º Cambio la cuerdita por un motor.
2º Con un botón que al apretarlo activa el motor. TENGO AUTOMATIZADA LA SUBIDA Y BAJADA DE LA PERSIANA? En parte... quién le da al botón? Un humano.
--- Segundo nivel de automatización --- Que solo tiene sentido si tengo ya un primer nivel de automatización.
3º Temporizador que cada día a las 8:00 sube la persiana y a las 20:00 la baja.
   Dispositivo de hogar inteligente que puedo programar desde el móvil.

Una vez que tengo hechas estas automatizaciones de PRIMER NIVEL (poner un motor en la persiana, hacer un programa que genere una infra en AWS, hacer otro programa que ejecute pruebas de rendimiento en un sistema....), puedo dar un segundo paso.
Montar un nuevo programa que llame a esos programas... de forma orquestada!

    - Quiero un programa que:
      - Genere un entorno limpio con JAVA y maven
      - Extraiga el código de mi repo
      - Compile el código                                                       1 automatización MAVEN (desarrollo)
      - Ejecute las pruebas unitarias
      - Genere un entorno limpio con un servidor de aplicaciones                1 automatización Docker (sysadmin)
      - Monte un entorno limpio con una BBDD, prepoblada con datos de prueba
      - Despliegue el producto en el servidor de aplicaciones
      - Ejecute pruebas de integración sobre el producto desplegado trabajando contra mi servidor de aplicaciones y mi BBDD
                                                                                1 automatización SELENIUM (tester)
      - Genere un informe de pruebas en tiempo real
      - Elimine los entornos de pruebas que he creado

Estos son los pipelines de CI/CD: son programas que orquestan otras automatizaciones para conseguir un objetivo concreto: entregar valor al cliente de forma continua, rápida y con calidad.

Esos pipelines los creamos usando herramientas específicas: Servidores de Automatización (CI/CD):
- Jenkins
- Bamboo (el Jenkins de Atlassian)
- Azure DevOps (antes TFS) (el Jenkins de Microsoft)
- GitLab CI/CD (el Jenkins de GitLab)
- TeamCity (el Jenkins de JetBrains)
- GitHub Actions (el Jenkins de GitHub)
- CircleCI, TravisCI
- ArgoCD (el Jenkins de Kubernetes)
- ...

## Y el perfil DEVOPS?

Estos productos son "nuevos" en la industria. Y quien configure estos programas debe tener conocimientos de:
- Desarrollo (al menos lo justo para ser capaces de hablar con maven, gradle, npm, webpack...)
- Sysadmin (al menos lo justo para ser capaces de hablar con terraform, ansible, docker...)
- Tester (al menos lo justo para ser capaces de hablar con selenium, postman, jmeter...)

Necesito alguien que tenga VISION COMPLETA del ciclo de vida del software. Antes no hacía falta.. porque cada uno de estos trabajos se hacía en su reino de taifas.

Y ESTE ME TEMO QUE ES UN PERFIL QUE NO HA EXISTIDO ANTES EN LA INDUSTRIA IT... y ahora nos hace falta.. y hay que ponerle un nombre: DEVOPS!

Lo que pasa es que lo primero que comenzó a automatizarse fue la creación de entornos... y eso lo hacían los sysadmins... y son los que empezaron a montar estos pipelines... y al final a los sysadmins que aceptaron esta labor se les llamó devops...
Y se ha malogrado el término para llamar devops a cualquier sysadmin que trabaje con terraform, ansible o clouds.

---

# Entornos de producción

Una cosa es instalar una app en mi portátil.. o en un entorno de pruebas...
Otra cosa es instalarla en un entorno de producción.

Qué características tiene un entorno de producción de las que adolecen el resto de entornos?

- HA: Alta disponibilidad.
        Tratar de garantizar que el servicio se mantendrá activo un determinado % del tiempo que debería estarlo.
        Esto se acuerda previamente (SLA).... y se mide en 9s.
        Es la carta a los reyes magos... Yo intentaré cumplirla... cuando pase el año, veremos a ver si he sido bueno.

            90%       Admito 36,5 días de caída al año      |   €                           Blog con las fotos de la boda
            99%       Admito 3,65 días de caída al año      |   €€                          Peluquería de barrio.
            99.9%     Admito 8,76 horas de caída al año     |   €€€€€€€                     Mercadona
            99.99%    Admito 52,56 minutos de caída al año  |   €€€€€€€€€€€€€€€€€€€€€€      Banco
            99.999%   Admito 5,26 minutos de caída al año   |   €€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€ Hospital
                                                            v

        Realmente los 9s solo me informan de la criticidad del sistema.
        La forma de lidiar con los problemas que podamos tener es la REDUNDANCIA: clusterización, replicación, balanceo de carga, ...

        Tolerancia a fallos (de hw, sw, humanos!). Backups

- Escalabilidad: Capacidad de ajustar la infra a las necesidades de cada momento.

    App1: App departamental
        Día 1:          100 usuarios
        Día 100:        98 usuarios         No es necesaria la escalabilidad
        Día 1000:       102 usuarios

    App2: Una app que va teniendo éxito
        Día 1:          100 usuarios
        Día 100:        1.000 usuarios      Necesito escalabilidad VERTICAL: MAS MAQUINA! (más RAM, más CPU...)
        Día 1000:       10.000 usuarios

    App3: ESTO ES LO NORMAL HOY EN DÍA: ESTO ES INTERNET
        Día N:          100 usuarios
        Día N+1:        1.000.000 usuarios
        Día N+2:        0 usuarios
        Día N+3:        100.000.000 usuarios

        Pero ni por días... por horas o minutos:

        Soy la web del telepi:
            00:00          0 estoy cerrao
            07:00          0 estoy cerrao
            10:00          2 usuarios
            12:00          10 usuarios
            14:00          1.000 usuarios   que es la hora de comer
            17:00          50 usuarios      ya han comío'
            18:30          300 usuarios     4 cumpleaños
            20:30 Madrid vs Barça           100.000.000 usuarios... agarra que nos vamos!
            23:30          0 usuarios

            A qué dimensiono aquí?
            - Si dimensiono al valle... cuando llegan los pedidos (PASTA) no atiendo
            - Si dimensiono al pico...  estoy tirando pasta la mayor parte del tiempo

        Aquí necesito escalabilidad HORIZONTAL: MAS MAQUINAS o MENOS!
        Quién me ofrece esa flexibilidad? CLOUDS!

- Seguridad algo más estricta.

---

# Clouds

Un cloud es el conjunto de servicios (mundo IT) que una empresa ofrece a sus clientes a través de internet.
- AWS es el cloud de Amazon.
- Azure es el cloud de Microsoft.
- GCP es el cloud de Google.
- OracleCloud, IBMCloud...

Esos servicios pueden ser de varios tipos:
- IaaS = Infrastructure as a Service: Si contrato hardware: máquinas virtuales, físicas, redes, almacenamiento...
- PaaS = Platform as a Service: Si contrato no solo la infra sino programas NO orientados a usuario final ya instalados y gestionados por el proveedor: bases de datos, servidores de aplicaciones, colas de mensajes, registries de contenedores, funciones serverless, clusters de kubernetes...
- SaaS = Software as a Service: Si contrato aplicaciones completas orientadas a usuario final ya instaladas y gestionadas por el proveedor: Office365, Salesforce

La gracia de los clouds es que:
- No hay intermediación humana por parte del proveedor. TODO ESTA AUTOMATIZADO
- Modelo de pago por uso (pay as you go)
- Flexibilidad en los contratos. Puedo subir y bajar recursos en función de mis necesidades.
- Evito tener que hacer inversiones iniciales gigantes.

Los clouds no son la solución a todo... De hecho muchas empresas:
- Vuelven a on premise porque no les compensa el coste de la nube.
- Si tengo un volumen de trabajo más constante y conocido de antemano... no me trae cuenta.
  - Si soy una telco, un banco... algo lo tendré en cloud... pero mucho lo quiero on prem... POR COSTES.

Esté donde esté... lo que sí querré es AUTOMATIZAR la creación de mis infras! (IaC)

# IaC: Infrastructure as Code

IaC NO ES SOLO que pueda ESPECIFICAR la infra en ficheros de código.
IaC es tratar la infra como si de código se tratase:
- Control de versiones
- Pruebas
- Integración continua
- Despliegue continuo

Tendré la v1.0 de mi sistema, que opera en una infra 1.0

Ahora monto la v2.0 de mi sistema, que añade un Redis para cache... pero para eso necesito una v1.1 de mi infra, con una máquina más... para el redis.

    v1.0.0 del software depende de la v1.0.0 de la infra
    v2.0.0 del software depende de la v1.1.0 de la infra

        v1.0.0 del software funcionaría con la v1.1.0 de la infra? SI.. solo que una máquina la tendría parada y sin usar... pero funcionaría.

## Versionado usando el esquema SemVer (esquema semántico)

vA.B.C

                        ¿Cuándo suben?

    A     MAJOR         Breaking changes (cambios que rompen la compatibilidad con versiones anteriores)
    B     MINOR         Nuevas funcionalidades
                        Funcionalidades marcadas como obsoletas (deprecated)
                        + Opcionalmente pueden venir arreglos de bugs
    C     PATCH         Arreglos de bugs

---

# Contenedores

Un contenedor es un entorno aislado dentro de un SO Linux (Windows... bueno...) donde ejecutar procesos.
Es una forma distinta de ejecutar software dentro de una computadora.

## Tradicional: Instalaciones a hierro

        App1 + App2 + App3          Esto tiene muchos problemas... el instalar así:
    ------------------------            - App1 y App2 no sean compatibles.. o tengan dependencias incompatibles
        Sistema Operativo                  o requieran configuraciones diferentes del SO.
    ------------------------            - App2 potencialmente puede ESPIAR los datos/HDD/RAM de App1... De hecho es en lo que se basan muchos virus.
            HIERRO                      - En ocasiones las Apps tienen fallos! (BUGS) y tienen comportamientos raros.
                                             App1 tiene un fallo.. y pone la CPU pa' freir huevos.. 100% ---> OFFLINE
                                             App2 y App3 van detrás.. Si no hay recursos no los hay para nadie.

## Máquinas virtuales

        App1  |  App2 + App3            Esto lo hemos usado mucho. Y nos soluciona todos los problemas que teníamos con las instalaciones a hierro.
    ------------------------            Pero... a qué coste? Qué problemas tengo aquí?
        SO 1  |     SO 2                      - La instalación global se complica mucho... y su mnto.
    ------------------------                  - Pérdida de recursos efectivos... Cada SO tiene su overhead.
        MV 1  |     MV 2                      - Merma en el rendimiento de las apps.
    ------------------------
        Hipervisor
        (VMware, Hyper-V, KVM, Xen
        Citrix, VirtualBox)
    ------------------------
        Sistema Operativo
    ------------------------
            HIERRO

## Contenedores (2013)

        App1  |  App2 + App3     Esto me resuelve los mismos problemas que las MVs con respecto a las instalaciones a hierro.
    ------------------------     Pero sin sus inconvenientes
        C 1   |     C 2             Hoy en día simplemente no tiene sentido ejecutar un software en una máquina Linux, sin que éste esté en un contenedor.
    ------------------------
      Gestor de contenedores
        (Docker, Podman
        CRI-O, ContainerD)
    ------------------------
    Sistema Operativo Linux
    ------------------------
            HIERRO

## Los contenedores se crean desde IMÁGENES DE CONTENEDOR

Un triste archivo comprimido .tar que tiene dentro:
- Un sistema de archivos compatible POSIX ( /bin /etc /var /usr ...)
- Programas ya instalados de antemano (Apache, Nginx, MySQL, PostgreSQL, Redis, MongoDB, cp, bash, mv, ls, etc)
- Configuraciones por defecto

Y lo único que hacemos es descomprimir ese archivo (es algo similar a las apps portables de windows), pero lo que se ejecuta queda aislado del resto del sistema.

Esas imágenes de contenedor las sacamos de un REGISTRY DE CONTENEDORES: Docker hub, Quay, GitHub Container Registry...
Todo el software empresarial hoy en día se distribuye en forma de imágenes de contenedor.

## El mundo de los contenedores ESTA TOTALMENTE ESTANDARIZADO

Los formatos de las imágenes de contenedor están estandarizados (OCI: Open Container Initiative)
Los metadatos de las imágenes de contenedor están estandarizados (OCI)
En esos metadatos viene incluso el comando que arranca el programa principal del contenedor.

 NGINX
            docker start nginx
            docker stop nginx
 MARIADB
            docker start mariadb
            docker stop mariadb
 JENKINS
            docker start jenkins
            docker stop jenkins

Da igual lo que haya dentro. TODO se instala, arranca, para y opera igual.

## Kubernetes es otra historia

Ese nivel de estandarización es el que ha permitido montar herramientas como Kubernetes.

Kubernetes es una herramienta para definir entornos de producción basados en contenedores.
En los que los entornos son creados y operados por el propio Kubernetes de forma automática.

Al trabajar con kubernetes, defino cómo quiero mi entorno de producción en unos archivos de texto (YAML) y se los doy a kubernetes.
Y entonces kubernetes se pone a crear y operar ese entorno de producción de forma automática 24x7.

    LENGUAJE DECLARATIVO: No digo lo que hay que hacer... digo lo que quiero tener.     <<< Mañana hablamos MUCHO de esto

---

# Arquitecturas: de MONOLITOS a componentes desacoplados (SOA, Microservicios, serverless...)

## Sistema típico de los años 2000/2010

    Sistema de animalitos Fermín!

        Frontal: Navegador WEB
        BBDD Relacional: Oracle, SQL Server, MySQL, PostgreSQL

                            App WEB JAVA
                               v
        Navegador     >   Servidor de apps (Tomcat/Weblogic/Websphere)   --> BBDD Relacional
                  <--- HTML ---

        1 aplicación. 1 repo. 2 (o 4) servidores de apps en cluster. 3 instalaciones al año.

## Sistema típico del año 2026

    Sistema de animalitos Fermín!

    Frontal:                                            Servicios HTTP REST (Microservicios)
    - App móvil Android v1.1.0
    - App móvil iOS v1.1.0                                  Trámites veterinario          <- MariaDB
    - Navegador WEB             <---- JSON ----             Compras (comida, collares...) <- MongoDB
       React/Angular/Vue                                    Gestión de usuarios
       El HTML se genera en Navegador                       Citas peluquería
       En base a los datos                                  Cobros
    - Asistente de voz (Alexa, Siri...)                     Animalitos v1.2.0 (nombre, edad, foto)
    - Chatbot (WhatsApp, Telegram, Teams...)                           v2.0.0 (nombre, videos, fecha de nacimiento)
    - IVR (llamada telefónica)

Los problemas han cambiado!

20 instalaciones al mes en producción! solo de este sistema de Animalitos Fermín.
Esto es WEB! A primeros de mes, pueden dispararse las compras de pienso.
Mientras que las citas de veterinario, se mantienen constantes a lo largo del mes.
Tengo que OPERAR ESE SISTEMA EN PRODUCCIÓN 24x7... Escalando los componentes que lo necesiten en cada momento.

Lo que antes eran 2 Weblogic en cluster (o 4), ahora son 6 tipos de aplicaciones (servicios) de los que iré generando entre 2 y 10 copias dinámicamente.
En un momento dado puedo tener 50 tomcats... y a la hora 12.

---

# Y todo eso encaja entre sí!

Las herramientas (sistemas de control de versiones,...), metodologías, arquitecturas, lenguajes, infra, todas van evolucionando en el tiempo... y van evolucionando en paralelo! Lo hacen para ir resolviendo los problemas que hay en cada momento del tiempo.

GIT <-> Arquitectura de microservicios <-> Metodologías ágiles <-> Herramientas de CI/CD <-> IaC <-> Contenedores / Kubernetes <-> Clouds
    Y todo eso encaja entre sí!

CVS/Subversion <-> Arquitectura monolítica <-> Metodologías tradicionales <-> Infra on prem <-> Sin automatización <-> Sin clouds
    Y todo eso sigue encajando entre sí!

CVS/Subversion <-> Arquitectura microservicios <-> Metodologías tradicionales <-> Infra on prem <-> Sin automatización <-> Sin clouds
    ESTO YA NO ENCAJA!

Si saco cualquier pieza de su contexto y la intento encajar en otro, probablemente no funcione:
- Usar Kubernetes para desplegar aplicaciones monolíticas... no le saco partido.
- Usar Kubernetes para una app que se desarrolla con una metodología tradicional (3 instalaciones al año)... me sale más caro que una instalación a hierro.
- Microservicios sin kubernetes... olvídate!
- Microservicios con metodologías tradicionales... olvídate!

Es el pack.. es la combinación de todo esto lo que hace que funcione.

---

# Entonces... ya lo tenemos todo resuelto?

Tenemos resueltas muchas cosas, con todo esto que hemos hablado:
- Metodologías ágiles, que nos dan una forma de trabajo donde podemos ir liberando cambios de forma frecuente.
- Devops, que nos ayuda a automatizar todo lo que se pueda.... y así poder liberar cambios de forma frecuente a bajo coste.
- Pruebas automatizadas, que nos ayudan a garantizar que los cambios que vamos liberando no rompen nada.
- Kubernetes, que crea y opera entornos de producción basados en contenedores de forma automática 24x7 (escalados, reinicios, actualizaciones, etc)
- Pipelines de CI/CD, que orquestan todo el trabajo de desarrollo, pruebas, instalación, despliegue y operación.
- Clouds, que me dan la infra que necesite en cada momento.

Esto está muy pera... pero... quién monta todo esto? Y eso, para cada proyecto? para cada sistema?

Solo para Animalitos Fermín:
- Repositorios de GIT (40)
- Pipelines de CI (80) En rama dev y en rama release
- Pipelines de CDelivery (40)
- Pipelines de CDeployment (30)
- Necesito controlar todos los microservicios (6)
- Documentarlos para que los desarrolladores sepan cómo usarlos (6)
- Ir controlando sus versiones... no solo la del código, sino también los despliegues, y su documentación (6)
  Es muy probable que en el mismo momento del tiempo tenga desplegado el mismo servicio en distintas versiones en producción, con rutas distintas.
- Hay que crear infra en kubernetes | cloud para cada uno de esos servicios (6)
- Hay que generar dockerfiles para cada uno de esos servicios (6)
- Y para las BBDD...

Cuánto tiempo me lleva configurar todo este tinglao? Me puedo pasar 1 año! antes de empezar a trabajar!

Y quién lo hace?
- Lo centralizo?
    No quiero a mi equipo abriendo petición al CAU para que le monten un servidor de BBDD mongo...
    No acabo el proyecto en la vida! Y ahora otro ticket para que...                                    = CUELLO DE BOTELLA
- Lo descentralizo? Equipos autogestionados!
    Los clouds me llevan a eso.
    Agile me lleva a eso.
    Devops me lleva a eso.

    Y ... PROBLEMON DE NARICES!

    Tengo 500 reinos de taifas.
    500 proyectos donde en cada uno se hacen las cosas de una forma diferente!
    Y QUIEN COJONES GOBIERNA ESO?
    Y cómo se mantiene?
    Y cómo muevo gente de un proyecto a otro?
    Y cómo reaprovecho trabajo entre proyectos?
    Y cuánto sabe un desarrollador de kubernetes, terraform, pipelines, seguridad...? Y tiene que saberlo?   = CAOS

Agile + DEVOPS + CLOUDS han traído cosas GUAYS!
Pero han venido con sus propios problemas... Entre ellos, el más gordo: LA FALTA DE ESTANDARIZACIÓN

Y ahí es donde entra: LA INGENIERIA DE PLATAFORMAS!

---

# Qué es eso de la Ingeniería de plataformas?

El siguiente nivel de automatización... de aplicación de devops.

    Nivel 1: Automatizo tareas                      (maven, selenium, terraform, docker...)
    Nivel 2: Orquesto esas automatizaciones         (pipelines de CI/CD)
    Nivel 3: Genero los automatismos, en automático (PLATAFORMA)

Un equipo (el equipo de plataforma) construye UN PRODUCTO, cuyos clientes son los equipos de desarrollo de la propia empresa:

    IDP = Internal Developer Platform

De forma que un equipo que arranca un proyecto pueda pedir, EN AUTOSERVICIO (sin tickets):
- Un repo, ya con su estructura, su pipeline de CI y de CD
- Un entorno donde desplegar
- Una BBDD
- Su monitorización, sus logs, su documentación...

Y que todo eso salga hecho A LA MANERA DE LA CASA: ESTANDARIZADO.

    Ni centralizo (cuello de botella) ni descentralizo a lo loco (caos):
    Descentralizo el USO... y centralizo el COMO.

Mañana:
- Qué buscamos (y qué NO buscamos) con la ingeniería de plataformas
- Las piezas en las que se apoya: git, lenguajes declarativos, idempotencia, IaC
