
# Repaso día 1

## Metodologías ágiles

Por qué aparecen? Lidiar con las dificultades de gestionar proyectos de software de manera tradicional:
- Falta de feedback por parte del cliente
- Medir que tal va el proyecto

Los proyectos salían... pero buff! Nos costaba.. siempre con retrasos en las entregas... baja calidad de las entregas (el cliente se comía mucha mierda!)

Que cambié en las metodologías ágiles? 
- Ir entregando el producto de forma INCREMENTAL al cliente
- Darle mucha más importancia a las pruebas -> Entre otras cosas para saber qué tal va el proyecto (MEDIDA OBJETIVA DEL GRADO DE AVANCE)
- Reducir burocracia, documentación, procedimientos rígidos.
- Hacemos el MINIMO necesario para cumplir con los Objetivos/Requisitos (planificación adelantada, por si acaso)
- ...

Hay cosas que no me cuentan cuando me "venden" las metodologías ágiles:
- Las pruebas se multiplican!
- Las instalaciones se multiplican!
Y de donde sale la pasta y los recursos y el tiempo para hacer todo eso? NO HAY NI PASTA NI RECURSOS NI TIEMPO!

La única opción es AUTOMATIZAR!
AUTOMATIZAR ES CARO! Me compensará al medio / largo plazo... nunca al corto.

## Automatizar!

Crear programas que hagan lo que antes hacía un humano con sus manos.

Hay 2 niveles de automatización:
- Automatización de tareas: Trabajos concretos que podemos hacer sin intervención humana.
- Automatización de procesos: Orquestar varias tareas automatizadas para que un flujo de trabajo completo se ejecute sin intervención humana.

No tiene sentido plantearnos el automatizar un proceso si previamente no hemos automatizado las tareas individuales que lo componen.

## Devops

Lo que busca es PROMOVER LA AUTOMATIZACION en todos los pasos del ciclo de vida de un producto de software!

Y otra cosa que define es CUAL o COMO entendemos el ciclo de vida de un producto de Software...
Antes nos centrábamos en el DESARROLLO exclusivamente. Nos perdíamos más de la mitad del partido.

El coste de desarrollo de una solución es MENOR que el coste de mantenerla y operarla a lo largo del tiempo.
Me llevo 1 años desarrollando un sistema.. un equipo de 5 pax.
Luego viene la fase de operación y mantenimiento.. y ahí necesito 5-6 sysadmin en turnos 24h (con buscas metidoen el bolsillo) durante 5-10-15 años... + Infraestructura + Herramientas + Etc.+ Formación de usuarios + Resolución de incidencias de usuarios

Antes nos fijábamos solo en el coste del desarrollo. Hoy en día PRIMAMOS EL TCO (Total Cost of Ownership), que incluye todos los costes asociados a la operación y mantenimiento de la solución a lo largo de su vida útil.

Y prefiero gastar más en desarrollo si consigo bajar el coste total de propiedad (TCO) a lo largo de la vida útil del sistema.

Lo primero que hace DEVOP es tener en cuenta la fase de operación de un sistema.
Pero además da un enfoque especial. Nos ayuda a entender que Las fases de desarrollo y operaciones no son secuenciales...
De hecho ni siquiera las subfases de desarrollo y operación son secuenciales.
Las vivimos todas en paralelo.

- Hay gente planificando
- Mientras otros desarrollan (lo anterior que se ha planificado)
- Mientras otros hacen pruebas (de lo que se ha desarrollado)
- Mientras otros despliegan (lo que se ha probado)
- Mientras otros operan y mantienen (lo que se ha desplegado)
- ...

            Automatizar todo lo que pueda y para ello o creo programas o configuro programas ya existentes
PLAN                ~           
CODE                ++              
BUILD               +++++           maven, gradle, npm, yarn...
TEST                +++             junit, selenium, appium, jmeter, sonar,...
RELEASE             +++++           
DEPLOY              +++++           kubernetes, terraform, ansible...
OPERATE             +++++           
MONITOR             +++++           prometheus, grafana, newrelic... elk (ElasticSearch)

Con esas herramientas automatizamos TAREAS!
Y cuando tengo esas tareas AUTOMATIZADAS, me planteo el automatizar PROCESOS:

PLAN -> CODE -> BUILD -> TEST -> RELEASE -> DEPLOY -> OPERATE -> MONITOR
-----------------------> Desarrollo ágil
-------------------------------> Integración continua
------------------------------------------> Entrega continua
----------------------------------------------------> Despliegue continuo
------------------------------------------------------------------------> Devops

Para automatizar esos procesos (pipelines) utilizamos herramientas de integración y entrega continua, como Jenkins, GitLab CI, GitHub Actions, CircleCI, travis, teamcity, bamboo...

Eso si.. estas herramientas necesitaban de un nuevo perfil... Alguien que tenga una visión global de todo el ciclo de vida del software y de cómo automatizarlo de manera eficiente: Este perfil es el que comenzó llamándose "Devops Engineer".
Ese término decíamos que con el tiempo se ha malogrado.. y hoy en día a cualquier SysAdmin que trabaja con herramientas de automatización se le llama "Devops Engineer", aunque no necesariamente tenga la visión global del ciclo de vida del software ni la experiencia en automatización de procesos.

El moverse a una cultura Devops a una empresa le cuesta AÑOS!
Requiere cambios en la mentalidad, en los procesos, en las herramientas y en la forma en que los equipos colaboran. Cambios ESTRUCTURALES en la empresa (nuevos departamentos, roles y responsabilidades). Formar a un huevo de gente en un huevo de tecnologías y prácticas Devops.
Y luego hacer el trabajo... automatizar todas las tareas, los procesos...

Y es un proceso INCREMENTAL...
- Vamos formando a los testers en automatización de pruebas y van autoamtizando cositas
- Vamos formando a los sysadmins en automatización de infraestructura y van automatizando cositas
- Vamos adquiriendo nuevo software y tecnologías en la empresa que hay que poner a punto y aprender: Kubernetes, Ansible, Selenium,... Clouds

Estos programas no los hacemos de cualquier forma... Y es importante, sobre todo para SysAdmins y Testers, aprender de los desarrolladores, que llevan DECADAS lidiando con los problemas del desarrollo de software, que son complejos.. y se han dado muchas hostias!

Antiguamente nos gustaba mucho montar MONOLITOS! Y vaya hostias! No había quien mantuviera esos sistemas.. Y en su momento los consideábamos GUAYS y buenas prácticas!
Y esos pipelines y esas tareas automatizadas podemos "monolitorizarlas" muy rápido.. y ha habido muchos problemas ... y se va a prendiendo.. a lechazos... Esto es triste! Y luchmos contra ello... Ese aprendisaje lo podríamos haber heredado.


---

IAs:
Las IAs, engloban multitud de tipos de algoritmos.
Y parece que hoy en día solo pensamos en IAs como en algoritmos GENERATIVOS.
De hecho las IAs que más aportan y más baratas de implementar son las de CLASIFICACION Y PREDICCION.

Las puedo usar para 2 cosas (especialmente el el mundo IT):
- Dentro de sistemas: Para automatizar muchas tareas que antes no podíamos automatizar.. o las automatizábamos con baja calidad.
   Generar en automático un mensaje de respuesta a un cliente (antes era una cutre plantilla) 
   ...
- Para ayudar a los profesionales a crear esos sistemas:
  - IAs generativas para ayudar a lo:
   - Desarrolladores a escribir código más rápido
   - Testers a generar casos de prueba más eficaces y automatizados
   - Sysadmins a automatizar la infraestructura y tareas repetitivas

Pero hay un problema... que no se está contando.
Desarrollar software no es solo conocer un lenguaje de programación, ni 4 algoritmos, ni conocer de estructuras de datos.
En tomar decisiones, SOSTENIBLES A MEDIO Y LARGO PLAZO... basadas en mi contexto particular.. Y UNA IA , al menos a día de hoy, ESTA MUY LEJOS DE ESTO! Simplemente porque no tiene la información.

Lo del vibe coding es un rollito!
Oye IA, hazme un programa que haga no se que!
Y te lo hace.. Y muy rápido.. y funciona GENIAL!
PERO ESE NO ES EL PROBLEMA. NUNCA LO HA SIDO!
Y esto es algo que poca gente entiende... y mira que nos hemos dado de HOSTIAS!
Pero los humanos tenemos una gran capacidad para olvidar el pasado.


---

# GRAN CRISIS DEL SOFTWARE

Finales de los años 60.
Después de más de 2 décadas creando software... el sistema COLAPSO!
Los sistemas se volvieron INMANTENIBLES.
Era imposible hacerles cambios.
Se retrasaban por ordenes de magnitud los proyectos... aquellos que conseguian acabar!
ESTO FUE UN CAOS.

Teníamos a cada vez más gente creando programas...
Sin patrones, sin arquitectura definida, sin metodologías claras... Cada uno a su bola... REINABA LA ANARQUIA!

Hubo una reacción enorme: INGENIERIA DE SISTEMAS!
Ingeniería de desarrollo de software aparece como una disciplina a principios de los 70 para intentar controlar el caos.
Grandes pensadores y desarrolladores de la época permitieron asentar las bases de la ingeniería de software como disciplina formal:
- Edsger W. Dijkstra: Contribuyó a la programación estructurada y a la teoría de la programación.
- Fred Brooks: Autor de "The Mythical Man-Month", que analiza los problemas de gestión en proyectos de software.
- Barry Boehm: Desarrolló el modelo de ciclo de vida de software y el concepto de ingeniería de software basada en costos y riesgos.
- Tom DeMarco y Timothy Lister: Promotores de la ingeniería de software centrada en la gestión de proyectos y la productividad del equipo.
- Constantine L. Papadimitriou: Contribuyó a la teoría de la complejidad computacional y su relación con la ingeniería de software.

Que un programa funcione NO ES NADA ESPECIAL! Se da por descontado!
Esto es algo que a los juniors y los neófitos les cuesta entender... Solo están preocupados de que lo que hacen funcione... y es normal...
Pero por algo hay gente con mucha más experiencia y cualificación por encima.

Llevarlo a otra industría:
> Que un coche ande es algo especial o se da por descontado? Se da por da contado
Si no anda: NO ES UN COCHE... será una escultura de hierro con ruedas!

En el software:
> Que un programa funcione es algo que se da por descontado. 
Si no funciona: NO ES UN PROGRAMA... Tendrás un archivo de texto con pretensiones!

Lo principal cuando hago coche no es que ande... es que sea mantenible a lo largo del tiempo.
De hecho esto es una de las cosas que más miramos cuando compramos un coche.

Todo el mundo entiende que un coche es un producto sujeto a mentenimiento!
Pero a mucha gente se le olvida que por defeinición:
Un producto de software es también un producto sujeto a cambios y mantenimiento.

Y además... hay que garantizar esos mantenimientos.
Es decir.. me da igual que una IA haya hecho un programa qu efuncioone, si lo ha hecho en un lenguaje de programación, o con una estructura que MI EQUIPO DE DESARROLLO NO ENTIENDE y no es capaz de mantener en el tiempo.. durante los próximos 10 años.
Eso a laIA sela traeal peiro.. La IA trabaja por objetivos... pero no garantiza la mantenibilidad ni la comprensión del código por parte de mi equipo.

Hay muchas decisiones: ARQUITECTURA, HERRAMIENTAS, PROCESOS... que la IA no puede tomar.. no porque sea tonta... que es más lista que nosotros... Sino porque no tiene los datos.. Y pasarle todos los datos necesitaría:
- Me pase 4 meses escribiendo acerca de mi empresa, equipo, experiencias....
- Me enchufe un cable al cerebro para pasarle toda esa información.

Cuando comenzamos en el mundo de la Ingeniería de software lo que dimos fue en bandazo... Esto también es untípico en la historia de la humanidad: LEY DEL PENDULO

   ANARQUIA -> HIPERCONTROL/BUROCRACIA EXCESIVA
                    Metodologías tradicionales
                    Monolitos
                    Documentación pesada -> ITIL
                    MegaDepartamentos de IT centralizados
                    Con procedimiento RIGIDOS para cualquier cosa

Y qué paso?Que llegamos a la misma mierda pero por otro camino:
- Sistemas que no acababan , que se retrasaban
- Sistemas hipercomplejos...

Que necesitaba una clave o una IP... y me pasaba esperando IP una o dos semanas:
- Abre petición al CAU
- ....
- Semanas!

Las metodologías ágiles y el movimiento DEVOPS lo que tratadon de de centrar un poco el péndulo.
Tratan de encontrar un equilibrio entre la anarquía y el hipercontrol, permitiendo flexibilidad y adaptabilidad sin caer en la burocracia excesiva.
PERO... FRACASARON! ESTAN FRACASANDO!

Que hemos conseguido con AGILE y DEVOPS: Ir a otro modelo POLITICO: REINOS DE TAIFAS!
Donde tengo montón de equipos... todos usando las mismas herramientas, pero cada uno a su bola... 
haciendo una y otra vez las mismas mierdas! Y cada uno de una forma diferente, sin coordinación ni estandarización.

Se están rompiendo los megadepartamentos IT.. y esto es genial!
Antes conseguir una máquina... uff!!!!

Ahora... entro en mi cloud... con la cuenta de mi proyecto y en media hora tengo mi máquina! Y no dependo de nadie!

Este es el modelo de hoy en día...
Máquina que configuro YO! con mi ansible! para mi equipo!

Y aquí es donde ahora estamos haciendo nuevo movimiento: Queremos ir a ESTADOS FEDERADOS! >> Esto es lo que hoy en día estamos probando!
Quiero equipos autogestionados... con libertad... pero trabajando basados en unas directrices comunes y estándares compartidos.
Esas directrices son proporcionadas por un MINI DEPARTAMENTO IT, que actúa como guía y garante de los estándares comunes, asegurando que los equipos puedan operar de manera autónoma sin perder la coherencia global.

Está muy de moda hoy en día el montar un CoE (Centro de Excelencia) dentro de las organizaciones, que actúe como ese MINI DEPARTAMENTO IT, proporcionando directrices, estándares y buenas prácticas para los equipos federados.

Quiero que la gente sea libre de montar sus pipelines en Jenkins.
- Pero no a su bola... Siguiendo unas directrices
Quiero que la gente pueda definir sus propios flujos de trabajo con GIT
- Pero siguiendo unas directrices y estándares comunes.

Para ello, definiré plantillas, gías de buenas prácticas, que proporcionaré a los equipos federados para que puedan seguirlas y mantener la coherencia con los estándares comunes.

El objetivo del CoE es dar:
- Trabajo base del que partir... y no tener que estar reinventando la rueda cada vez.
- Hoy en día, cada vez que se monta un pipelinede CI/CD, se vuelve a reinventar la rueda, perdiendo tiempo y esfuerzo en tareas que podrían estar estandarizadas y reutilizables. Se cometen los mismos errores por distintos equipos... Se repiten las mismas tareas por distintos equipos.

    Si en todos los microservicios de mi mpresa, que los hacemos con JAVA y SPRING, compilamos, los pasamos por el sonarqube, miro la cobertura de código... publico en un ARTIFACTORY o en un NEXUS.. Eso en todos...
    Lo voy a plantillizar.... Luego que cambien las 4 cosas que necesitan.. si es que necesitan cambiarlas!


## Sobre las IAs

Son herramientas increibles!
Hay un problema con los AGENTES de IA.
No puedo usarlos como los tipos LISTOS... los tengo que usar como a los JUNIORS.
Las puedo especificar e ir controlando mucho todo lo que hacen.. y me ahorran un huevo de trabajo. PERO LAS DECISIONES SON MIAS!
Yo soy el que pone la cara!

---

## Infraestructura como código: IaC

¿Qué es esto?
No es tener la infra definida en archivos de código... ES TRATAR LA INFRA COMO CODIGO, lo primero sometiéndola a CONTROL DE VERSIONES y gestionándola como cualquier otro código fuente.

Si acaso, si se ha ido creando un CHANGELOG de los cambios en la infraestructura. Eso más o menos si se ha ido haciendo.
Pero nunca hemos dado a la infra el tratamiento de código fuente, con control de versiones, revisiones, pruebas y despliegues automatizados. Distintos Entornos: Desarrollo, Staging y Producción.

Ojo... este es paralelo a AUTOMATIZAR LA INFRAESTRUCTURA.
Puedo tratarla como código aunque la gestione de forma manual. Lo importante es que tenga control de versiones, revisiones, pruebas y despliegues automatizados, igual que cualquier otro código fuente.
Lo que pasa es que no me compensa... Y ya puestos doy el salto completo:
- AUTOMATIZO LA GESTION DE LA INFRAESTRUCTURA
- LA TRATO COMO CÓDIGO, CON CONTROL DE VERSIONES, REVISIÓN, PRUEBAS Y DESPLIEGUES AUTOMATIZADOS.

---

# Versionado de software

Hay varias formas de versionar software.. pero la más usada con diferencia es el versionado Semántico: Semver.

vA.B.C

                    Cuándo cambian?
A   Major           Breaking changes: Cambios que rompen compatibilidad hacía atrás
B   Minor           Nuevas funcionalidades + Funcionalidades que se marcan como OBSOLETAS (Deprecated)!
                    + Potencialmente pueden venir arreglos de bugs.
C   Patch           Arreglo de Bugs / Defectos. Bugfix.

---

> Imaginad un sistema que he desarrollado

Ese sistema gestiona expedientes.

Necesita 2 servidores , donde instale sendos servidores de aplicaciones (Websphere).
Necesita un servidor de BBDD (Oracle)
Necesita un balanceador de carga (HAProxy)
Necesito un proxy reverso (Nginx)
Necesito claves ssh para acceder a los servidores de forma segura.
Necesito IPs
Necesito fqdns resolubles vía DNS interno de la empresa...

Saco el sistema... v1.0.0 de mi sistema.
Ese sistema va a funcionar en una infra v1.0.0.

Arreglo un defecto en la app... una query que no estaba respondiendo bien -> v1.0.1
Añado una pantalla nueva, para generar informes                           -> v1.1.0

Cambia el servidor de email de la empresa.
Necesito cambiar la aplicación? NO
Necesito cambiar la infra?      NO
Necesito cambiar la CONFIGURACIÓN DE DESPLIEGUE!
 Al desplegar ese sistema en mi infra, habrá cierta configuración que debo aplicar.
 Esta aplicando una configuración v1.0.0                                  -> v1.0.1
 Tendré un archivo de configuración que diga:
    email.server= mail.empresa.local

En mi sistema de gestión de expedientes, para que vaya más rápido, implemento una cache de resultados de consultas a BBDD.
Eso si.. necesito montar ese sistema de cache para poder usarlo en mi app.
Esto implica en la infra:
- Nuevo servidor o 3: REDIS
- Balanceador nuevo para la cache

El sistema, pasa a v2.0.0 (He metido un breaking change... Mi sistema ahora NO FUNCIONA CON LA MISMA INFRA QUE LA VERSION ANTERIOR)
Que pasa con la infra.. a que versión pasa? v1.1.0 Esto no es un breaking change...
    De hecho la v1.1.0 que tenía antes del sistema funcionaría con esta nueva versión de la infra? 
Habría que modificar la configuración del despliegue:   v1.1.0


Mirad la que tenemos:
- Versión del sistema
- Versión de la infraestructura
- Versión del despliegue

Y son 3 versiones que van en paralelo... aunque guardan relaciones entre si, de dependencias.
Tal versión del sistema requiere al menos tal versión de la infra y tal otra version del despliegue.
- CONTROL DE CONFIGURACION DE UN DESPLIEGUE

No estamos acostumbrados a esto. PERO ES CRITICO.

A desarrollo siempre le hemos exigido versionar correctamente el software. De hecho aunque no lo exigamos, lo hacíamos, por las ventajas que implica:
- Poder hacer un rollback a una versión anterior.
Lo que pasa es que ese rollback, puede implicar hacer un rollback en la infraestructura y en la configuración del despliegue también.
Y necesito controlar todas las versiones involucradas: la del sistema, la de la infraestructura y la del despliegue.

Esto es algo que hemos aprendido con el tiempo!
Con esto tiene que ver el concepto de IaC (Infrastructure as Code)

Esto es especialmente relevante cuando trabajo con infraestructuras virtualizadas.
Y a veces tenemos más versiones.... muchas más! y se vuelve más complejo... mucho más complejo!
Pero es que los entornos son cada día más complejos.

---

# Kubernetes

Un orquestador de contenedores... Muy pobre.

Kubernetes es una herramienta para definir y OPERAR entornos de producción (basados en contenedores) haciendo uso de un lenguaje DECLARATIVO.

Kubernetes me permite definir un entorno de producción completo. Le pido cosas como:
Oye kubernetes:
- Quiero tener 3 entornos con 8 Gbs de ram y 4 cores donde tenga corriendo un Websphere
  - Cada 5 segundos quiero que llames a la ruta https://localhost:7001/health de los websphere
  - Si no contestan 3 veces quiero que sean reiniciados
- Quiero tener otro entorno con 16 Gbs de ram y 8 cores donde tenga corriendo un Oracle database
- Quiero tener un volumen de almacenamiento en la cabina buena (la de fibra) de 500Gbs paralos datos del oracle
- Quiero tener un balanceador de carga para distribuir el tráfico entre los websphere
- Quiero un proxy reverso , que cuando alguien llame con la dirección miapp.miempresa.com, redirija el tráfico al balanceador de los websphere
- A la bbdd quiero que solo se pueda acceder desde los webservers (reglas de firewall)
- Oye.. que lo de los 3 websphere.. que era un dato inicial,... realmente quiero tener entre 3 y 10... en base al uso de cpu y ram.
  - Si pasa el uso compartido de los Websphere del 70% de CPU escala!
  - Si pasa el uso compartido de los Websphere del 70% de RAM escala!

LITERALMENTE ASI HABLAMOS CON UN KUBERNETES.
En lugar de español, usaré otro lenguaje... pero que dirá exavctamente ESO que acabo de poner ahí.

Yo no creo el entorno de producción... Lo va a crear kubernetes, de acuerdo a mi definición.
Yo no voy a operar el entorno de producción. Lo hará kubernetes, siguiendo las reglas y definiciones que yo le haya dado.

TODOS LOS ENTORNOS DE PRODUCCION DE TODAS LAS EMPRESAS SE ESTAN MOVIENDO A KUBERNETES.

De quién es el proyecto? Hoy en día lo lleva una fundación: Cloud Native Computing Foundation (CNCF).
El proyecto original era de GOOGLE... que lo monta para automatizar el despliegue y la operación de sus entornos de producción basados en contenedores.

Es un proyecto Opensource y gratuito.
Luego hay distribuciones de Kubernetes:
- Openshift (Redhat)
- Rancher (SUSE)
- AKS (Azure)
- EKS (AWS)
- GKE (Google Cloud)
- Tanzu (VMware)
- Karbon (Nutanix)
- ...

---

# Que es esto?
- Quiero tener 3 entornos con 12 Gbs de ram y 4 cores donde tenga corriendo un Websphere
  - Cada 5 segundos quiero que llames a la ruta https://localhost:7001/health de los websphere
  - Si no contestan 3 veces quiero que sean reiniciados
- Quiero tener otro entorno con 16 Gbs de ram y 8 cores donde tenga corriendo un Oracle database
- Quiero tener un volumen de almacenamiento en la cabina buena (la de fibra) de 500Gbs paralos datos del oracle
- Quiero tener un balanceador de carga para distribuir el tráfico entre los websphere
- Quiero un proxy reverso , que cuando alguien llame con la dirección miapp.miempresa.com, redirija el tráfico al balanceador de los websphere
- A la bbdd quiero que solo se pueda acceder desde los webservers (reglas de firewall)
- Oye.. que lo de los 3 websphere.. que era un dato inicial,... realmente quiero tener entre 3 y 10... en base al uso de cpu y ram.
  - Si pasa el uso compartido de los Websphere del 70% de CPU escala!
  - Si pasa el uso compartido de los Websphere del 70% de RAM escala!

Una especificación... Realmente es un PROGRAMA es rito en lenguaje declarativo = REQUISITOS/ESPECIFICACION del entorno!
Lo que pasa es que es un programa usando un paradigma de programación al que hemos estado poco acostumbrados: PARADIGMA DECLARATIVO.

Tradicionalmente hemos hablado con las computadoras mediante un paradigma imperativo.
Estamos muy acostumbrados al paradigma imperativo.. y cada día lo odiamos más! Es una castaña!

## Paradigma

Es solo un nombre HORTERA que los desarrolladores le damos a la forma en la que usamos un lenguaje para expresar unas ideas / trabajos que queremos que la computadora haga.

Pero no es algo propio de los lenguajes de programación... En los lenguajes naturales (los que hablamos los humanos) tenemos el mismo concepto:

> Felipe, pon una silla debajo de la ventana!     Imperativo

Y el lenguaje imperativo tiene un problemón!

> Felipe (CONDICIONAL) IF hay algo que no sea una silla debajo de la ventana, 
>       quítalo!                                  Imperativo
> Felipe if not silla (silla == False) debajo de la ventana:    
>       Felipe, IF NOT SILLA in habitación:
>           GOTO IKEA:
>           Compra silla!
>       Felipe, pon una silla debajo de la ventana!     Imperativo

El problema es conseguir programas IDEMPOTENTES Y CONVERGENTES
- IDEMPOTENCIA: Que si aplico el programa más de una vez, no cambie el resultado
- CONVERGENCIA: Que el programa llegue a un estado deseado aunque parta de un estado inicial distinto
  - Que de igual si hay muebles, hay silla, no hay silla.. que siempre acabe con una silla debajo de la ventana

Cuál es el objetivo del programa que acabo de crear (usando lenguaje imperativo)?
EL OBJETIVO ES QUE HAYA UNA SILLA DEBAJO DE LA VENTANA

Hemos explicitado ese objetivo en el programa? NO

> Felipe, debajo de la ventana tiene que haber una silla. Es tu responsabilidad.       Esto es imperativo? NO

Eso es DECLARATIVO!
En el paradigma declarativo, nos centramos en el "qué" queremos lograr, no en el "cómo" lograrlo.
El cómo lo delego en FELIPE!
Felipe, si hay sillas, si no hay sillas, si ya está la silla.. ES TU PUÑETERO PROBLEMA. No me cuentes tu vida!
> Quiero una silla debajo de la ventana!

Lo que acabo de montar es un programa que obtiene el mismo resultado al ejecutarse que el de arriba (la forma imperativa).

La diferencia grande entre una IA y los sistemas que hablan lenguaje declarativo (Ansible, Terraform, Kubernetes, Spring, Angular) es que mientras que las IAs (generativas) son programas NO DETERMINISTAS, los programas que usan lenguaje declarativo SI LO SON (están basados en reglas expertas)

Felipe ya lleva los IF por dentro...

El lenguaje declarativo tiene una cosa bonita... De forma innata me ofrece IDEMPOTENCIA y CONVERGENCIA!

Kubernetes me permite montar esos entornos, pero les da nombres HORTERAS:

- Quiero tener 3 entornos con 8 Gbs de ram y 4 cores donde tenga corriendo un Websphere                     DEPLOYMENT
  - Cada 5 segundos quiero que llames a la ruta https://localhost:7001/health de los websphere              READINESSPROBE
  - Si no contestan 3 veces quiero que sean reiniciados
- Quiero tener otro entorno con 16 Gbs de ram y 8 cores donde tenga corriendo un Oracle database            POD
- Quiero tener un volumen de almacenamiento en la cabina buena (la de fibra) de 500Gbs paralos datos del oracle PVC: VOLUMECLAIM
- Quiero tener un balanceador de carga para distribuir el tráfico entre los websphere                       SERVICE
- Quiero un proxy reverso , que cuando alguien llame con la dirección miapp.miempresa.com, redirija el tráfico al balanceador de los websphere                       INGRESS
- A la bbdd quiero que solo se pueda acceder desde los webservers (reglas de firewall)                       NETWORKPOLICY
- Oye.. que lo de los 3 websphere.. que era un dato inicial,... realmente quiero tener entre 3 y 10... en base al uso de cpu y ram.
- Hago que los websphere escalen automáticamente en base al uso de CPU y RAM                       HORIZONTALPODAUTOSCALER
  - Si pasa el uso compartido de los Websphere del 70% de CPU escala!
  - Si pasa el uso compartido de los Websphere del 70% de RAM escala!

Quien crea el entorno es Kubernetes.
Quién crea más o menos websphere en tiempo real (24h/7días) es Kubernetes.
Ya no necesito HUMANOS operando el entorno de producción. Solo necesito UN humano DEFINIENDO el entorno de producción y COO OPERAR ese entorno.


Kubernetes, tiene su versión
Esa especificación / programa (MANIFIESTO) tiene su versión también. <--- INFRA + CONFIGURACIONES
La APP que suelte en los webservers también tendrá su versión. <--- CÓDIGO DE LA APP
El programa que use para hacer ese despliegue también tendrá su versión. <--- HERRAMIENTA DE DESPLIEGUE

Kubernetes, Terraform, son herramientas que aplican los conceptos de Infraestructura como Código (IaC).
Esto significa que la infraestructura y las configuraciones se definen mediante código, lo que permite versionado, reproducibilidad y automatización.


---


# Pruebas

## Vocabulario

- Causa Raíz  Es el motivo fundamental por el cual se produjo un error.
- Error     Los humanos cometemos errores (errar es humano). Las máquinas cometen errores? Hasta hace poco no (Las IAs si... no deterministas)
- Defecto   Un humano, al cometer un error puede introducir un defecto en un producto
   (bug)    El defecto es la cicatriz que queda (PERDURA) en el producto como consecuencia de un error humano 
- Fallo     Es la manifestación del defecto al usar el producto, lo podemos ver como una desviación con respecto al comportamiento esperado.

## Para qué sirven?

- Asegurar el cumplimiento de los requisitos (funcionales o no funcionales) - (al hacer el sistema de cero o al aplicar cambios)
- Para tratar de cazar la mayor parte de defectos que existe en el producto antes de su liberación. DEBUGGING (quitar los defectos)
  Para esto hay 2 estrategias posibles:
    - Tratar de identificar defecto directamente en el producto. REVISION (inspección del código, revisiones de diseño, etc.)
      - PRUEBAS ESTATICAS
        Son aquellas que no requieren usar el producto, como la revisión de código, análisis estático, etc.
    - Tratar de provocar un fallo... Si identifico un fallo, después busco el defecto que lo causó.
      Recopilar toda la información posible que ayude a identificar rápidamente defectos cuando se produzcan fallos.
        - PRUEBAS DINÁMICAS
          Son aquellas que requieren usar el producto para detectar fallos, como pruebas funcionales, de integración, de sistema, etc.
- De cuando en cuando... me parare y tratare de analizar los errores que han dado lugar a esos fallos.
  Y hará un análisis de causa raíz para entender por qué se produjeron esos errores y cómo prevenirlos en el futuro.
  Si identifico esas causas raices, podré implementar medidas para prevenir nuevos errores > defectos > fallos a futuro.
- Para saber qué tal va el proyecto (de forma OBJETIVA) <- MET. AGILES!
- Para aprender del producto... y extraer conocimiento que quizás ni siquiera aplique en este producto.. pero pasa a formar parte de mi know-how
- ...

## Tipos de pruebas

Hay muchas formas de clasificar las pruebas... muchas taxonomías/criterios.. paralelos entre si.

### En base al procedmiento de ejecución:
- Dinámicas
- Estáticas

### En base al objetivo de la prueba:
- Funcionales           Si atacan requisitos funcionales.
- No funcionales        Si atacan requisitos no funcionales.
  - Pruebas de rendimiento
  - Pruebas de carga
  - Pruebas de estres
  - Pruebas de seguridad
  - Pruebas de usabilidad
  - ...

### Pruebas en base al contexto de prueba

- Unitarias         Son pruebas que se centran en una característica de un componente AISLADO del sistema.

> Soy un fabricante de bicis: DECATHLON: BTWIN

Voy a fabricar yo los neumáticos?           NO
Voy a fabricar yo el sistema de frenos?     NO
Voy a fabricar el cambio?                   NO
Y que pinto yo en todo esto?                ESPECIFICA LOS COMPONENTES e INTEGRARLOS!

Me llegan los sillines, que me los ha hecho otra empresa (o yo mismo)... que hago con ellos?

> Probaré si los sillines cumplen con las especificaciones y requisitos definidos para ellos.
Cómo los pruebo?

    Monto un sillín en un BASTIDOR DE PRUEBAS (4 hierros mal solados).
    Y 
    > Siento a una persona de 150Kgs a ver si aguanta (PRUEBA DE CARGA)
    > Lo froto con una lija 24 horas  (simulando muchas horas de culo rozado.. a ver si el curer aguanta) (PRUEBA DE ESTRES)
    > ME siento 4 horas.. a ver si el culo me duele o no (PRUEBA DE EXPERIENCIA DE USUARIO)

    Todo esto son pruebas unitarias! Las hago sobre el sillín aislado!

> Me llega el sistema de frenos:    
   Lo monto sobre un bastidor:
   Aprieto la palanca de freno:          sistemaDeFenos.apretarPalanca();
   Miro si la pinza de frenos cierra.
   Y eso si, debo ver si cierra con la fuerza suficiente: Monto un sensor de presión entre las pinzas de freno.

Hago todas estas pruebas... Me garantizan que ta bici va a funcionar? QUE BICI??? SI NO HAY BICI!
Entonces para que las hago? SABER COMO VOY! Voy bien... CONFIANZA+1

- Integración        Se centran en la comunicación entre 2 componentes concretos

> Ruedas + Sistema de frenos

    Monto el sistema de frenos y la rueda en un bastidor.. con la rueda en medio de las pinzas de freno
    Le pego un viaje a la rueda (que gire)
    y    Aprieto la palanca de freno:          sistemaDeFenos.apretarPalanca();
    Que miro? 
    Lo que tengo que mirar es si la rueda se para.. y mira que NO!
    Resulta que las pinza s ierran y lo hacen con mucha fuerza... pero no lo sificiente como para tocar llanta!
    Está mal la rueda? Es defectuosa? NO
    Está mal el sstema de frenos. Es defectuoso? NO
    Es uin problema de la integración entre ello. Lse sistema de frenos no es capaz de COMUNICAR ENERGIA DE ROPZAMIENTO a esa rueda.

Hago todas estas pruebas... Me garantizan que ta bici va a funcionar? QUE BICI??? SI NO HAY BICI!
Entonces para que las hago? SABER COMO VOY! Voy bien... CONFIANZA+1

- De sistema            Comprueban el sistema en su conjunto

    Cojo a un tio, le monto en la BICI, le pongo a 50Kms por hora
    Y: Aprieto la palanca de freno:          sistemaDeFenos.apretarPalanca();
    Y miro si la bicicleta frena en menos de 20 metros

Hago TODAS estas pruebas... Me garantizan que ta bici va a funcionar? SI.. para eso las hago!
Son las que aseguran que el SISTEMA cumple con los REQUISITOS definidos. -> Y como cumple con los funcionales diremos que el sistema funciona!

- De aceptación
    Le paso la bici a mi cliente
    Y mi cliente:           sistemaDeFenos.apretarPalanca();
    Y dice.. ummm... que durito se siente esto. no me gusta el tacto.
    Pues a devolver. Esta bici así como está no es para él.. Pero no porque la bici tenga defectos.. Si no porque no encaja con sus preferencia, necesidades, requisitos!

  Estas las hace el cliente.. para ver si el producto se adecua a SUS NECESIDADES. No son para ver si el SISTEMA FUNCIONA.

---

# Sistemas de control de versiones: GIT

Flujos de trabajo en SCM: GIT <<< CRITICO
Y hemos aprendido que guarda una relación FUNDAMENTAL con las PRUEBAS!

# Definir a un pipeline DEVOPS -> Integración Continua
