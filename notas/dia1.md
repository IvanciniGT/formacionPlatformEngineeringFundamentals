
# Metodologías Ágiles

Las metodologías ágiles salen para paliar las ineficiencias que llevábamos décadas sufriendo al usar metodologías tradicionales de desarrollo de software.

Una metodología ágil va mucho más allá de poner postits en un tablero en la pared o en una pantalla... o de reunirnos por las mañanas 15 minutos.
Todo este mundo sale de un documento muy simple: MANIFIESTO AGIL. 2001.

Esto de las metodologías ágiles.. y las no ágiles... Es algo de desarrolladores o de cobartillas!

CARACTERISTICA CLAVE:
    Entregar el producto de forma incremental al cliente!

Y esto entra en contraposición directa con las formas de trabajo previas: METODOLOGIAS TRADICIONALES (waterfall, espiral, V...).
En ellas, se entrega el sistema cuando se terminaba al completo su desarrollo.
Cuál era el principal problema de trabajar así? Tardaba mucho en obtener Feedback!

NO HAY METODOLOGIA MAS EFICIENTE QUE UNA METODOLOGIA EN CASCADA! Lo que pasa es que en proyectos de SOFTWARE hemos aprendido (a hostias) que no podemos aplicarlas... En otro tipo de proyectos SI... y van muy bien! 
¿Por qué en software no? El paquete de requisitos va a cambiar con el tiempo! Inexorablemente. Esto es lo que hemos aprendido. Sin excepción.
Y cambian por muchos motivos:
- Cambian porque estaban mal definidos:
  - Porque yo, como experto en desarrollo de software no he captado la idea del negocio y las necesidades del cliente
  - Porque el cliente, que es experto en negocio, no tiene ni idea de desarrollo de software y de lo que se puede hacer, o de las implicaciones que tienen muchas de sus decisiones.
- Por el paso del tiempo!

"AGILES" Adaptación a los CAMBIOS con el menor impacto posible en el desarrollo del software.
Cuando llegue un cambio, que ese cambio genere el MENOR IMPACTO posible en el desarrollo del software.
La primera idea: Entregar lo antes posible para obtener feedback rápido.
No es la única. Si la más importante!

Extraído del manifiesto ágil:
> El software funcionando es la MEDIDA principal de progreso.       *DEFINE UN INDICADOR PARA UN CUADRO DE MANDO*

 **1**

La MEDIDA principal de progreso es el "software funcionando".
   ------                            -------------------------
   NUCLEO                                Cópula o atributo 
------------------------------ -----------------------------
    SUJETO                              Predicado /Copulativo

Cómo mido qué tal voy en el proyecto? Mediante el concepto "Software funcionando".

Software funcionando? Que funciona, que hace lo que se espera de él?

> Quién dice que el sistema funciona?

 - ~~El cliente (que es el que lo prueba)~~
 - LAS PRUEBAS! En concreto un tipo de pruebas que hacemos


Me compro un coche. Quién dice que el coche funciona? El cliente? QUE COJONES??!?!??!?!
Al cliente SIEMPRE LE TIENE QUE LLEGAR UN SISTEMA FUNCIONANDO! NO TIENE SENTIDO! NINGUNO.
Que el cliente hace las pruebas? EIN!?!?!?!?
Hombre.. un poco.. si.. Yo me compro un coche y me dan 10 días de prueba.. o un clchon y me dejan probarlo 3 meses...
PERO OJO! NO PARA VER SI EL COCHE FUNCIONA O SI EL COLCHON FUNCIONA!
El colchón FUNCIONA y el COCHE TAMBIEN! cuando me llega.
Lo que pruebo es si se adecua a mis necesidades!
Dicho de otra forma, lo que pruebo son los REQUISITOS! Cosa que no tiene mucho sentido por otro lado probar al final!
Pero... como el cliente no sabe mucho de desarrollo y el desarrolaldor no sabe mucho de negocio... y estos productos suelen muchos se customizados... pues.. bueno.. probamos esos requisitos.

Ahí tiene usted.. su Lamborghini.
Y el tio viene al mes.. y dice vaya mierda de coche. Estoy incomodo para ir al Mercadona! 
Ese coche no es para ir al mercadona => PROBLEMA DE REQUISITOS... no del coche.

Si esta frase está es porque antes NO SE HACIA ASI.
Cómo se hacía antes (con met. tradicionales)... el sabe QUE TAL IBA EL PROYECTO?

    Cuándo se hacían antes las pruebas. Se planificaban al FINAL DEL PROYECTO

        TOMA DE REQUISITOS
            DISEÑO COMPLETO
                IMPLEMENTACIÓN
                    PRUEBAS AL FINAL 1 años después de haber comenzado el proyecto (si acaso)
                        ENTREGA AL CLIENTE

El jefe de proyecto definía HITOS!

HITO 1: 10 de Diciembre: **R1, R2, R3**                         ---> Esto eran puntos de control INTERNO
    Qué pasaba si el día 10 de Diciembre el R3 no estaba hecho?
        - Hostias pa to el mundo
        - Suenan las alarmas... VAMOS MAL!
        - Replanificación del HITO: Nueva fecha 20 de Diciembre. Volvemos a reunirnos a ver si hemos acabado.
HITO 2: 10 de Enero:     R4, R5, R6
HITO 3
...
HITO 50 -> PASO A PRODUCCION

---

ITERACION 1: 10 de Diciembre: R1, R2, R3                    ---> Esto implica PASO A PRODUCCION!
    Qué pasa si el día 10 de Diciembre el R3 no está hecho?
        - Hostias pa to el mundo
        - Suenan las alarmas... VAMOS MAL!
        - Se entrega a producción R1 y R2. La fecho no se mueve ni un minuto!
        - R3 se planifica para la siguiente iteración.

    Si vamos a producción... que necesito hacer?
        - PRUEBAS!... pero pruebas a nivel de producción! Aquí no hemos venido a jugar!
        - Para hacer las pruebas necesito instalar en un entorno de pruebas
        - Y si va bien lo despliego a producción. Otra instalación
   
ITERACION 2: 10 de Enero:     R3, R4, R5, R6 -> NUEVO PASO A PRODUCCION!
    - MAS PRUEBAS... Y qué pruebo aquí? Solo R3, R4, R5 y R6? Me temo que no!
      Tengo que probar también R1, R2... que he tocado código.. a ver si no he roto nada!
      Y eso implica nueva instalación en el entorno de pruebas antes de ir a producción.
      Y luego nueva instalación en producción.


ITERACION 3???? Ya se verá...

Y LO QUE GANO ES UN PUNTO DE CONTROL CLARO! 10 DE DICIEMBRE , NO HAY EXCUSAS. COMO VAMOS .. pero de verdad! PORQUE VAMOS A PRODUCCION!

Y esto es lo que no me cuentan en los cursos de SCRUM MASTER!
Con las metodologías ágiles, que no todo es bonito, las PRUEBAS Y LAS INSTALACIONES SE MULTIPLICAN!
Las metodologías ágiles han demostrado funcionar muy bien para resolver muchos de los problemas que teníamos antes.. cuando trabajábamos de forma más tradicional. Pero han venido con sus propias complicaciones.

Y la pregunta es: De dónde sale la pasta? y los recursos? y el tiempo? para tanta instalación? y tanta prueba? NO HAY PASTA... ni tiempo , ni recursos. Y entonces? Cuál es la solución?    AUTOMATIZAR!

O automatizamos o estamos muertos!


No es posible ir a una metodología ágil sin abrazar una cultura devops.



De esta lista: Algunas claramente están equivocadas... Como conceptos no están mal.. lo que pasa es que no responden al nombre Agile. Otras responden a otra pregunta... Para que sirven las met. ágiles?

- **Entrega temprana -> Feedback continuo!!!!**
 
- Buscar agilidad en el desarrollo (fragmentar tareas)
- Que los desarrollos tarden menos.
- Ir haciendo trabajos pequeños, que no haga falta tirar mucho a la basura... 
- Forma de llevar adelante la entrega de un producto/servicio, sin saber a priori la mejor forma de hacerlo inicialmente.
  Se va descubriendo de forma iterativa... nuevas necesidades.
- Una forma de resolver conflictos en el equipo. 



- Forma de automatizar procesos repetitivos -> MAS ADELANTE! DEVOPS






















# Qué es Devops?

Devops no es un perfil. Al menos no lo era originalmente.
Devops es una cultura, un movimiento, una filosofía.... en pro de la AUTOMATIZACION (de todo lo que hay entre el Dev -> Ops )

Cuando en una emprasa decimos: CHIC@S automaticemos todo lo que podamos -> Entonces podemos decir que estamos abrazando una cultura Devops.

Mucha gente dice... que es para que los desarrolladores y los de sistemas (operaciones) trabajen mejor juntos. ES UNA LOCURA... De hehco lo que busca devops es CORTAR TOTALMENTE LAS COMUNICAICONES ENTRE DESARROLLO Y OPERACIONES!... AUTOMATIZANDO LOS PROCESOS.

---

Una cosa es cómo gestiono un PROYECTO y otra como entiendo el ciclo de vida de un PRODUCTO!
Y cómo lo entendíamos antes? SDML (Software Development Life Cycle)Lo entendíamos como una secuencia de PROYECTOS gestionados mediante una metodología tradicional.
VIDA DEL PRODUCTO: 
    Tenemos la versión 1 del producto... --> LANZO UN PROYECTO: Toma de requisitos, planificación, desarrollo, pruebas, despliegue.
    Viene la versión 2:                  --> LANZO OTRO PROYECTO: Toma de requisitos, planificación, desarrollo, pruebas, despliegue.
    Y así para todas las versiones que saldrán del producto! 
![SDLC stages](https://datarob.com/content/images/2019/08/SDLC-stages.png)

Antiguamente entendíamos que el producto estaba en una FASE!
El producto está en PLANIFICACIÓN.. y esto es importante.
Mientras se planificaba que se hacía adicional? NADA!
    Hacía desarrollo? NO... hacía planificación.
    Cuando acabe la planificación comenzareé el ANALISIS del sistema... y aquí tampoco se hacía desarrollo.
    Una vez acabado el análisis comenzará el diseño del sistema... y aquí tampoco se hacía desarrollo.



En DEVOPS Cambia el cuento.
Además de introducirse los trabajos propios de operaciones (Despliegue, Operación, Monitoreo), se entiendo que el sistema está EN TODAS LAS ETAPAS DEL CICLO DE VIDA EN PARALELO.
El sistema está planificando, mientras se hacen desarrollos (de lo anterior planning) y se realizan despliegues y monitoreo en paralelo.

En devops me hablan de algunos tipos de trabajos:

                            Son automatizables?                 Herramientas?
    Plan            Poco... es complejo automatizarlo
    Code            Cada día más. 
    Build           TOTALMENTE
        (empaquetado, compilación, linkado)                     java:   MAVEN, SBT, GRADLE
                                                                c, c++: MAKE
                                                                c#:     MSBUILD, DOTNET, NUGET
                                                                js/TS:  npm, yarn, webpack

    -----------------------> Desarrollo ágil (que es distinto de haacer uso de una metodología ágil de gestión de proyectos)
    Es cuando puedo empaquetar en AUTOMATICO la última versión que los desarrolladores han dejado del código en un sistema de control de código fuente (sistemas de control de versiones: GIT, SVN...)
    Esto permite que cada vez que haya un cambio en el código, pueda generar automáticamente un nuevo paquete listo para ser probado o desplegado. Cuál es el producto de ese proceso? Un release empaqueta de un producto de software

    Test            
        Definición/Desarrollo de la prueba      Cada día más
        Ejecución de la prueba                  Totalmente (salvo pruebas muy especiales: UX)
                                                                Frameworks: JUNIT, TESTNG, MOCHA, JEST, MSTEST, PYTEST
                                                                Apps WEB: Selenium, Cypress, Webdriver, Playwright
                                                                App Mobile: Appium, Katalon
                                                                Servicios web: POSTMAN, SOAPUI, ReadyAPI, Karate
                                                                Pruebas rendimiento: JMeter, Gatling, Locust
                                                                ...
        Dónde hago esas pruebas?
        - En la máquina del desarrollador? No me valen... por qué? Su entorno está MALEAO!
        - En la máquina del tester?        No me valen... por qué? Su entorno está MALEAO!
        - En una máquina/entorno de pruyebas independiente que creo al iniciar el proyecto (en paralelo al de producción y similar él?) Tampoco!
          Antiguamente SI...
          Pero.. hoy en día estamos trabajando con metodologías AGILES!
          Y cada cuanto haré pruebas? Al menos en cada sprint... Entorno a cada mes... Y eso implica , cada mes instalar en ese entorno..
          Y después de 10 instalaciones.. sabéis como va a estar ese entorno? MALEAO!
        - Hoy en día la tendencia es usar entornos EFIMEROS! Como los kleenex... Entornos de usar y tirar.
          - Creo un entorno para hacer pruebas
          - Instalo todo lo que necesito
          - Ejecuto pruebas
          - Borro entorno
          - Y cuando sea que necesite hacer pruebas de nuevo.. empiezo.. Así tengo siempre un entorno LIMPIO! SIN MIERDEO!
                        Lo normal es tener entornos creados con :
                        - Máquinas virtuales        Vagrant, terraform, ansible
                        - Contenedores              Docker, Podman
                          Hay una tendencia creciente en la industria de llamar DEVOPS a los adminibstradores de sistema de toda la vida que ahora hacen uso de estas herramientas de autoamtización.. en especial si además operan sobre infraestructuras en cloud... Pero esto es un error de concepto.
                          Por la misma, a los testers que ahora automatizan sus pruebas o a los desarrolladores que ahora automatizan sus empaquetados podríamos llamarles DEVOPS... Un sin sentido. 
                            Lo que tendré son:
                            - Testers v2.0.   Son como los testers de toda la vida, pero que además saben de automatización de pruebas.
                            - Sysadmins v2.0    Son como los administradores de sistemas de toda la vida, pero que además saben de automatización y manejo de infraestructuras en cloud o no.
    ------------------------> INTEGRACION CONTINUA!
        Tener CONTINUAmente en el entorno de INTEGRACION la última versión del código disponible en el sistema de control de versiones, empaquetada en autoamtico y sometida a pruebas automatizadas.
        Para producir QUE? UN INFORME DE PRUEBAS EN TIEMPO REAL!
            Para qué querría yo tener un informe de pruebas en tiempo real? VER **1**
            Para saber COMO VA EL PROYECTO (Según me dicen y hemos acordado en las metodologías ágiles)


        Esto implica:
        - Crear entornos de pruebas automatizados
        - Configurar automaticamente esos entornos
        - Empaquetar mi app
        - Ejecutar pruebas automatizadas
    Release
        El acto de LIBERAR EL PRODUCTO
        Poner en manos de mi cliente la última versión de mi producto desarrollado
        Si estoy haciendo una app mobile.. que es el acto de RELEASE? Subir el apk a la tienda correspondiente (Google Play, App Store, etc.)
                            Son automatizables?
                                Totalmente  
    -------------------------> Entrega Continua (Continuous Delivery)
        Producto : Un artefacto disponible para su instalación por parte del cliente.
    Deploy
        Instalación en el entorno de producción.
                                Totalmente
                    No automatizamos solo la instalación... automatizamos la CREACION DE LOS ENTORNOS y su CONFIGURACION:
                        - Adquirir máquinas
                        - Instalarles SO
                        - Configurar red, usuarios, permisos, etc.
                        - Instalar software necesario para el entorno
                        - Aplicar parches y actualizaciones de seguridad
                        - Configurar monitoreo y alertas
                        - Realizar pruebas de validación del entorno
    ------------------------->  Despliegue Continuo (Continuous Deployment)
        Producto: Un artefacto instalado en el entorno de producción listo para ser usado por los usuarios finales.
    Operate                     Totalmente : KUBERNETES!
    Monitor                     Totalmente : Prometheus, Grafana, ELK Stack...
    ------------------------->  Devops

Cuál es el objetivo:
- Que en cuanto un desarrollador sube un código a un sistema de control de versiones y lo marca (TAG) como listo para producción:
  - Un programa que extrae ese código, 
  - lo empaqueta
  - lo monte en un entorno efímero, creado en automático.
  - ejecute sobre ese programa en ese entorno efímero todas las pruebas necesarias.
  - si todo pasa, que deje ese artefacto en un registry de artefactos.
  - que cree ,si no lo está ya (o que se actualice si existe caso que sea necesario), un entorno de producción listo para recibir el artefacto.
    - No solo una máquina: 
      - 10 máquinas, 3 BBDD, 4 volumenes en cabinas de almacenamiento
      - Claves ssh para esos servidores, usuarios /contraseñas para bbdd
      - Configuración de red, firewalls, balanceadores de carga, etc.
      - Servidores de aplicaciones was (Web Application Servers)
  - Que se despliegue automáticamente la app en ese entorno de producción.
  - Que actualice automáticamente BBDD si es necesario.
  - Que genere colas en sistemas de mensajería... si hacen falta!
  - Que ejecute PRUEBAS DE HUMO sobre el entorno de producción para verificar que todo funciona correctamente.

Y TODO ELLO SIN INTERVENCION HUMANA!
A la hora de haber hecho el desarrollador COMMIT de su código, queremos ese código en PRODUCCION! Sin mediación humana!
Si nadie que de un OK!
Sin validaciones humanas de ningún tipo!

DE ESTO ESTAMOS HABLANDO. ESTO ES DEVOPS!

Para poder hacer esto.. una de 2:
- O estoy muy volao!
- O tengo una confianza GIGANTESCA en el desarrollo/producto -> PRUEBAS!
  Las pruebas TOMAN UN PAPEL IMPORTANTISIMO EN EL MUNDO DEVOPS!

Todas esas herramienats:
- Selenium, JUnit, Ansible, Docker, Kubernetes, ....
Nos permiten AUTOMATIZAR TRABAJOS/TAREAS!

Lo que queremos como segundo PASO es automatizar PROCESOS!
> Pipelines de CI/CD: Procesos automatizados de (Continuous Integration / Continuous Delivery / Continuous Deployment)

Que son SCRIPTS! PROGRAMAS! que orquestan todas esas TAREAS!
- Primero descargamos el código fuente desde el repositorio.
- Luego compilamos el código con maven
- Ejecutamos las pruebas unitarias junit
- Construimos la imagen del contenedor docker
- ...

Hay aplicaciones expertas en AUTOMATIZAR ESOS PROCESOS! Esos PIPELINES:
- Jenkins
- GitLab CI/CD
- GitHub Actions
- Azure Devops
- Argo CD
- Tekton

Estas herramientas reciben el nombre de SERVIDORES DE AUTOMATIZACION DE PROCESOS o simplemente SERVIDORES DE CI/CD.
Y quién usa estas herramientas? Qué perfil?
Os recuerdo.. es necesario COORDINAR:
- Trabajos de desarrollo
- Trabajos de pruebas
- Trabajos de creación/configuración de entornos

El desarrollador? El tester? o el administrador de sistemas? A ninguno de esos!
Este es un trabajo NUEVO, que antes NO EXISTIA UN PERFIL PARA ELLO.
Necesito a alguien que entienda conceptos de desarrollo, de pruebas, de entornos, de monitorización....
No un experto en cada uno de ellos... Para eso ya tengo a los desarrolladores, testers y administradores de sistemas.
Pero si alguien tiene una visión global de todo el ciclo de vida del software y sabe cómo automatizar la coordinación entre desarrollo, pruebas y entornos, entonces esa persona es la indicada para usar estas herramientas de CI/CD.
Que entienda el papel de Jenkins, de MAVEN, de Sonarqube, de un cloud, de ansible.. que sepa comunicarse con todas essas herramienats y pasar datos de unas a otras... Este perfil NO EXISTIA ANTES... porque ANTES NO HACIAMOS ESTE TRABAJO... A lo sumo AUTOMATIZABAMOS ALGUNAS TAREAS AISLADAS.

Este es un perfil nuevo que ha habido que crear en la industria.. y ha habido que ponerle un NOMBRE: ESTE ES EL DEVOPS!
Aunque muchas empreass usan ese nombre para referirse a los sysadmins de autoamtizadon: BUGGGG ! ERROR!
MAL!

El DEVOPS (al menos originalmente) es alguien que entiende todo el ciclo de vida del software y sabe cómo automatizar la coordinación entre desarrollo, pruebas y entornos. Es el que monta (tiene capacidad para orquestar) los pipelines de CI/CD.

## Qué es Automatizar?

Automatizar es crear una MAQUINA ( o cambiar el comportamiento de una mediante programas) que haga lo que antes hacía un humano con sus manos.
Puedo automatizar el lavado de la ropa -> LAVADORA
Curioso que incluso a esa máquina le puedo cambiar su comportamiento mediante PROGRAMAS de lavado (frio, prendas delicadas, etc.)

En nuestro mundo, la máquina la tenemos.... LA COMPUTADORA.
Entonces llegamos a una conclusión. En nuestro mundo (mundo IT) automatizar = PROGRAMAR!
Crear programas que hagan lo que antes hacía un humano con sus manos.
Programar en muchos casos haciendo uso de herramientas que simplifican el proceso:
- Ansible
- Terraform
- Selenium
- IA (Inteligencia Artificial)

O al menos darle instrucciones a un programa para que realice él solo las tareas que yo hacía antes.

## Y aquí hay 2 conceptos separados: Automatizar TAREAS vs Automatizar PROCESOS

Yo tengo la lavadora... Con ella he automatizado el PROCESO DE LAVAR LA ROPA? NO
Hay que meterla.. hay que separar por colores/tipo de tejido, dosificar... DARLE AL PLAY! Sacar la ropa, tenderla, plancharla...

Lo que he automatizado son solo ALGUNAS TAREAS DE ESE PROCESO:
- Lavado de la ropa
- Escurrir la ropa (centrifugado)

> Ejemplo 2: Tengo una persiana, que sube y baja con una cuerdita.

Le cambio la cuerdita por un motor... y un botón.
He automatizado el proceso de subir / bajar la persiana? NO
- Hay que darle al botón
- Hay que DECIDIR CUANDO darle al botón
Puedo automatizar también eso.
Puedo montar sensores de luz... y puedo montar un programa (centralita) que decida automáticamente cuándo subir o bajar la persiana según la luz ambiental y apriete el botón por mí (mande un impulso electrico al motor)

Si hago esto, entonces SI HABRIA AUTOMATIZADO EL PROCESO DE SUBIR / BAJAR LA PERSIANA.
Ya se sube y baja sin intervención humana de ningún tipo.

Para plantearme el automatizar un proceso, primero tengo que haber automatizado cada uno de los pasos o tareas que lo componen.
Una vez que tengo automatizados esos trabajos/tareas, es cuando puedo automatizar el PROCESO COMPLETO.

# Testing

## Tipos de pruebas

### Pruebas en base al contexto de prueba
- Unitarias
- Integración
- De sistema    
  Son las que aseguran que el SISTEMA cumple con los REQUISITOS definidos. -> Y como cumple con los funcionales diremos que el sistema funciona!
- De aceptación
  Estas las hace el cliente.. para ver si el producto se adecua a SUS NECESIDADES. No son para ver si el SISTEMA FUNCIONA.


# Arquitecturas

# ...

# IaC (Infrastructure as Code)


---

# Ingeniería de Plataformas
