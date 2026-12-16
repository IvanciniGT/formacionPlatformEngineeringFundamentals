
# Infraestructura como Código

Tratar la infraestructura como código, sobre todo sometiéndola a control de versiones y de ahí todo lo que se despide.

Definir la infraestructura mediante lenguajes DECLARATIVOS.

Qué aportaban los lenguajes DECLARATIVOS?
No especificamos el cómo , sino especificamos el qué...
De ellos se desprende de eso? o mejor dicho, que ganamos directamente al hacer uso de lenguajes declarativos?
- Idempotencia: Capacidad de aplicar un programa/configuración varias veces sin que el resultado sea alterado.

    Imagina la función toUpperCase()
            "hola" -> toUpperCase() -> "HOLA"
            "HOLA" -> toUpperCase() -> "HOLA"
            "HOLA" -> toUpperCase() -> "HOLA"      toUpperCase es una función IDEMPOTENTE!
            "HOLA" -> toUpperCase() -> "HOLA"
            
            Si aplico la misma configuración de infraestructura varias veces, el resultado no cambiará.

                VACIO!                         -> ejecutoInfraV1() -> INFRAESTRUCTURA v1 CONFIGURADA
                INFRAESTRUCTURA v1 CONFIGURADA -> ejecutoInfraV1() -> INFRAESTRUCTURA v1 CONFIGURADA
                INFRAESTRUCTURA v1 CONFIGURADA -> ejecutoInfraV1() -> INFRAESTRUCTURA v1 CONFIGURADA

- Convergencia: Que con independencia del estado inicial de la infraestructura, al aplicar la configuración, siempre se alcanzará el estado deseado.

                INFRAESTRUCTURA v3 CONFIGURADA -> ejecutoInfraV2() -> INFRAESTRUCTURA v2 CONFIGURADA
                INFRAESTRUCTURA v1 CONFIGURADA -> ejecutoInfraV2() -> INFRAESTRUCTURA v2 CONFIGURADA
                VACIO!                         -> ejecutoInfraV2() -> INFRAESTRUCTURA v2 CONFIGURADA

Juntas, permiten:

                VACIO!                         -> ejecutoInfraV1() -> INFRAESTRUCTURA v1 CONFIGURADA     Crear la infra
                INFRAESTRUCTURA v1 CONFIGURADA -> ejecutoInfraV1() -> INFRAESTRUCTURA v1 CONFIGURADA     No tocar la infra si ya está
                INFRAESTRUCTURA v1 CONFIGURADA -> ejecutoInfraV2() -> INFRAESTRUCTURA v2 CONFIGURADA
                INFRAESTRUCTURA v2 CONFIGURADA -> ejecutoInfraV2() -> INFRAESTRUCTURA v2 CONFIGURADA
                INFRAESTRUCTURA v2 CONFIGURADA -> ejecutoInfraV1() -> INFRAESTRUCTURA v1 CONFIGURADA     Desevolucionar la infra 

Por qué esto es tan importante en el mundo IaC y en general en el mundo DEVOPS?
Básicamente porque una cosa es automatizar un proceso y otra cosa es CUANDO EJECUTO esa automatización (programa).
- Y en DEVOPS... ese programa lo ejecutaremos CIENTOS DE VECES! Por eso es tan impotante la IDEMPOTENCIA!
- Y además, como querré ir evolucionando y desevolucionando la infraestructura, la convergencia también es IMPRESCINDIBLE.

# Testing!

- Error, Defecto, Fallo
- Para qué usamos las pruebas... PARA MUCHAS COSAS!
- Tipos de pruebas.
  - Tipos de pruebas en base al CONTEXTO de ejecución de la prueba:
    - Pruebas unitarias: Se ejecutan en un contexto AISLADO.
    - Pruebas de integración: Se ejecutan juntando 2 componentes y viendo si se comunican bien entre si.
    - Pruebas de sistema: Se ejecutan sobre el sistema completo para verificar que cumple con los requisitos especificados.
    - Pruebas de aceptación: Se ejecutan para verificar que el sistema cumple con los criterios de aceptación definidos por el cliente o usuario final.
       ^^^^ ESTO ES IMPORTANTISIMO!

---

# Sistemas de control de código fuente: GIT

Hay un tema muy importante con respecto a GIT. COMO LO USAMOS!
Lo que se denomina el WORKFLOW de trabajo con GIT. 
Es algo a lo que si no sabemos mucho... se le da muy poca importancia... Y EN REALIDAD ES LAS COSAS MAS IMPORTANTES A DEFINIR EN UN PROYECTO DE SOFTWARE.
La mayor parte de las DIFICULTADES en un proyecto de software vienen de estar usando GIT de forma incorrecta o inconsistente.

No hay reglas fijas a la hora de usar git (un par de ellas SI). Lo importante es que a nivel de MI PROYECTO se defina un workflow claro y consistente que todos los miembros del equipo sigan. << NECESITO PONER AQUI UN HUEVO DE ESFUERZO Y FOCO!

GIT = SISTEMA DE CONTROL DE CODIGO FUENTE: SCM (Source Code Management)
Muchas veces decimos SCV... heredado de un sistema de control de código fuente angiguo llamado CVS... 
Que el realidad CVS = Concurrent Versions System.

> El concepto principal en GIT es el concepto de COMMIT.

Un commit NO ES UN PAQUETE DE CAMBIOS!, Ni un diferencial de versiones. Eso era un commit en OTROS sistemas de control de versiones como CVS o SVN.

En GIT un commit es un BACKUP COMPLETO del estado del proyecto en ese momento (PUNTO DE CONTROL). FOTO, SNAPSHOT COMPLETO.

Los commit se crean de forma SECUENCIAL.. Un commit siempre tiene otro del que parte.

    C1 -> C2 -> C3 -> ...

        En git existe el concepto de PATCH = C2 - C1 << Y esto cuando hace falta se calcula bajo demanda!

        Si tu tienes V1:            Y en versión tienes V2:
            archivo1.txt                archivo1.txt
            archivo2.txt                
            archivo3.txt                archivo3.txt v2

    Lo que guarda GIT es 2 cosas por separado:
        BBDD Objetos:
            Objeto1: Contenido del archivo1.txt 
            Objeto2: Contenido del archivo2.txt 
            Objeto3: Contenido del archivo3.txt
            Objeto4: Contenido del archivo3.txt v2
            Objeto5: Contenido del archivo1.txt v2
            Objeto6: Contenido del archivo2.txt v2
            Objeto7: Contenido del archivo3.txt v3

        ARBOL DE COMMITS: (Se guardan referencias a objetos)
            V1: [Objeto1, Objeto2, Objeto3]
            V2: [Objeto1, Objeto2, Objeto4]
            V3: [Objeto5, Objeto6, Objeto7]

            Como además estos archivos son textos y tienen una capacidad de COMPRESION GIGANTE... no ocupa mucho!

            En SVN o CVS
               Si en V1 tengo:       Y en v2 tengo: 
                   archivo1.txt        archivo1.txt
                   archivo2.txt        archivo2.txt
                   archivo3.txt        archivo3.txt v2

                V1: [archivo1.txt, archivo2.txt, archivo3.txt]
                V2: [las lineas de diferencia entre archivo3.txt y archivo3.txt v2]
                

Pero... si solo fuera eso... lo que tendría es un sistema de COPIAS DE SEGURIDAD!
Y GIT NO ES SOLO UN SISTEMA DE COPIAS DE SEGURIDAD. GIT ES UN SISTEMA DE CONTROL DE CODIGO FUENTE!

El diferencia clave es el concepto de RAMA! BRANCH

Una rama es una linea de evolución temporal del proyecto independiente a otras lineas de evolución.

Se parece mucho al MULTIVERSO DE MARVEL!

    Proyecto   C1 -> C2 -> C3               < Rama 1
                      \
                      C2 -> C4              < Rama 2

Esas ramas podrán o no fusionarse en el futuro, dependiendo de cómo evolucione el proyecto y de las decisiones del equipo de desarrollo.

    Proyecto   C1 -> C2 -> C3  -> C5
                      \         /
                      C2 -> C4 

En todo proyecto de toda empresa tenemos siempre una rama llamada MAIN (antiguamente se llamaba master).
Esa RAMA tiene algunas reglas:
- Lo que hay en esta rama se considera APTO para producción
- Nadie BAJO PENA CAPITAL puede hacer un commit en esta RAMA. De hecho se prohibe explicitamente (SE PROTEGE LA RAMA PARA EVITARLO)
  Entonces? como van cosas a parar a esa RAMA? COPIANDOLAS DE OTRAS RAMAS (merge fast forward)
  Puedo coger un Commt que haya hecho en otra rama y copiarlo a la rama MAIN

En todo proycto de toda empresa vamos a tener otra rama llamda dev, develop, development, desa, desarrollo.
Esa RAMA tiene algunas reglas:
- Lo que hay en esta rama se considera APTO para la siguiente RELEASE del producto
- Y EN LA MAYOR PARTE DE LOS CASOS, es otra rama PROTEGIDA. Nadie hace un commit en esa RAMA. Solo copiamos cambios desde otras ramas.
  (Esta regla, en proyectos SIMPLES o donde intervienen pocas personas, a veces nos la fumamos... y está bien!) 

A partir de ahí... Cada empresa, en cada proyecto decide como trabajar con git.
Muchas empresas crean lo que se llaman ramas de FEATURES o CARACTERISTICAS.
Cada funcionalidad que se va a incluir en un sistema se desarrolla en su propia rama de FEATURE.

> Librería de operaciones matemáticas:

                             main ----- C4                                  SUELE IR ASOCIADA AL ENTORNO DE PRODUCCION
                                       / (e)   
                        release ----- C4 RELEASE-CANDIDATE                  SUELE IR ASOCIADA AL ENTORNO DE PREPRODUCCION
                                     / (d)
    dev ---> C1 -----> C2 --------> C4                                      SUELE IR ASOCIADA AL ENTORNO DE DESARROLLO
               \   (a) / \       /
      suma --- C1 -> C2   \  (c)/
                \          \   /
      resta --- C1 -> C3 ---> C4
                         (b)

C1 = README.md + operaciones.py
C2 = README.md + operaciones.py (v2, que incluye la operación suma)
C3 = README.md + operaciones.py (v3, que incluye la operación resta)
C4 = README.md + operaciones.py (v4, que incluye la operación suma + resta)

(a) Se deben exigir que se superen las pruebas unitarias de la operación suma!
(b) Se deben exigir que se superen las pruebas unitarias de la operación resta
(c) Se deben exigir que se superen las pruebas integración de la operación suma + resta
(d) Se deben exigir que se superen las pruebas sistema de mi librería (que ahora mismo solo tiene operaciones matemáticas básicas: suma y resta)
(e) Se deben exigir que se superen las pruebas de aceptación del producto antes de hacer la release.

Vamos a montarlas también: Multiplicación y la división, pero libero YA!.

Y todo empieza a encajar! Y empieza a COMPLICARSE!
Al menos necesitamos tener muchas más cosas en cuenta de las que pensábamos.

> PREGUNTA!
> Si dejo a mi equipo de desarrollo la responsabilidad de hacer esas pruebas y asegurarse que pasan antes de copiar los commits... 
> Alguien sabe (es capaz de adivinar) lo que va a ocurrir? QUE NI EL TATO VA A HACER ESAS PRUEBAS.

Esto no puede ser una elección!
Esto hay que IMPONERLO!
Y como lo imponemos? AUTOMATIZANDO! Que esas cosas las hagan PROGRAMAS! A estos no les soborno!

Esto podré hacerlo SIEMPRE Y CUANDO LAS PRUEBAS SE HAYAN AUTOMATIZADO!
Si no se han autoamtizado, no podré poner a un programa a ejecutar esas pruebas.
Hoy en día ni nos lo planteamos! TODAS LAS PRUEBAS SE DEBERÍAN AUTOMATIZAR PARA PODER IMPONER SU EJECUCIÓN.

# Git es un sistema de control de versiones DISTRIBUIDO.

En git tenemos otro concepto: REPOSITORIO.
Un repositorio es un conjunto de RAMAS con sus commits. UNA BBDD de ramas + commits
Y cada persona involucrada en el proyecto (desarrolladores, testers, etc.) tiene su propio repositorio local DIFERENTE al del resto de personas.

SOLO LA SUMA (UNION) de todos los repositorios me daría la historia real y completa del proyecto.

                            Servidor accesible por RED (github, gitlab, bitbucket):
                                RepositorioRemoto:
                                    main                 C4
                                    dev   C1 -> C2 ----> C4         <------ Programa que en un entorno de servidor pase las pruebas de sistema
                                                                            Y si pasan suba ese C4 a rama main (que este si tiene permiso)
                                                                                dev   C1 -> C2 ----> C4
                                                                                                     v
                                                                                main                C4

    IvanPC                                                  MenchuPC
        repoIvan:                                               repoMenchu:
            dev  C1 -> C2 -> C4                                     dev   C1 -> C2 ----> C4
                  v    ^                                                          \    /
            suma C1 -> C2                                           resta C1 -> C3 -> C4

Copiar una rama mia a un remoto se llama PUSH
De un remoto a un local:                 FETCH
PULL = FETCH + (MERGE o REBASE)

    C1 -> C2 (empiezo con la suma)
     -> C3 (me voy a comer.. la tengo a medias.. pero por caso hago un backup.)
     -> C4 Sigo.. y creo que está listo
     -> C5 (acabo de hace las pruebas y fallan 3) 
     -> C6 (arreglo los fallos y vuelvo a probar y todo OK.. auque me doy cuenta que me han faltado por implementar los numeros negativos.. me acuesto)
     -> C7 Todo listo.. aunque voy a hacer las pruebas
     -> C8 Pruebas fallidas... CAGO EN LA LECHE... tengo que hacer cambios gordos... voy a hacer un backup por si la lio
     -> C9 Hago los cambios gordos y vuelvo a probar
     -> C10 Pruebas OK.. todo listo

     Puedo subir a rama dev solo el commit 10, con un mensaje que diga: "Implementada la funcionalidad suma y con sus pruebas OK"
        EN GIT SE LLAMA HACER UN SQUASH!

Una cosa es la realidad de lo que ha pasado al desarrollar un proyecto de software y otra lo que me interesa contar en el historial!
Los commits queremos que sean LIMPIOS!
El objetivo principal del historial NO ES AUDITAR lo que ha pasado realmente, sino controlar los PUNTOS IMPORTANTES DE CAMBIOS (VERSIONES)
Y poder en un momento por ejemplo ANULAR un COMMIT (o mejor dicho anular los CAMBIOS que se han introducido en un COMMIT) REVERT EN GIT

Esos cambios se determinan bajo demanda... y una vez calculados, se quitan del código. QUIERO QUITAR LA OPERACION SUMA y sus pruebas!

De vez en cuando nos planteamos el hacer una limpieza del historial.
El historial se va ensuciando y es normal.
El historial requiere de mantenimiento.
MIRAR: git rebase interactivo + git commit --amend + git rebase

---

Todo esto funciona/aporta valor s pasa que? Qué condicion debe cumplirse para que todo esto tenga sentido?
- Agile
- Test automatizados
- Git guay!
- Controlamos bien todos los commits y las copias de ramas con programas...
- ...

Puedo fiarme (confianza en el desarrollo) yo de todo esto que hemos montado? Cuál es punto débil?
Estos programas que hemos hecho (de los que hemos hablado.. en git) que fuerzan a que las pruebas deban ejecutarse y pasar antes de permitir ciertos cambios, ¿nos garantizan que el código/sistema cumple requisitos? DEBERIAN!
Pero ese deberían viene condicionado a: ESAS PRUEBAS SEAN BUENAS Y EXHAUSTIVAS.
Si se han montado una mierduli de pruebas... tengo confianza? garantías? Por mucho que imponga que las pruebas que hay desarrolladas PASEN? NO

Si solo es cuestión de dedicarle tiempo a hacere pruebas GUAYS... me suena a que VAMOS a dejar a la MANO de los desarrolladores y testers el tomar la decisión de hacer pruebas GUAYS y EXHAUSTIVAS... y si lo dejo en sus manos.. que va a pasar? JODIDOS VAMOS!

    Imaginad que tengo una función en mi programa que hace la división:
```py
    def dividir(numero1, numero2):
        if numero2 == 0:
            raise ValueError("No se puede dividir entre cero")
        return numero1 / numero2
```

BIEN! ESTE ES EL CODIGO.
Pruebas:
> Prueba 1: 
Dado que tengo el número1= 10 y el número2= 2
Cuando llamo a dividir(numero1, numero2)
Entonces debería devolver 5

ESTA PRUEBA ESTA BIEN DEFINIDA? ESTA GUAY!
Lo que pasa es que me hacen falta más pruebas? SI
No es suficiente. No cubre todos los casos.

Pues es la única que se ha hecho (que nuestro desarrollador/tester ha considerado).
Llega el programa ese que hemos montado conectado con GIT y dice.. ejecuten las pruebas.
Las ejecuta (1) y la prueba dice: OK.
Tengo garantías? NO... hay código sin probar. Hay casos sin probar!
ESTO ES UN PROBLEMA Y ES EL PUNTO DEBIL DE TODO ESTE TINGLAO!

Qué hacemos? Cómo lo resolvemos?
FORZANDO A QUE SE HAGAN PRUEBAS QUE PRUEBEN TODOS LOS CASOS DE USO!
Y eso puede automatizarse? SI!
Ese concepto se llama: COBERTURA DE CODIGO!
Y hay programas especializados en medir la cobertura de código que ofrecen las pruebas que se han realizado.

Ese programa integrado con GIT no va a medir solo que las pruebas pasen. Va a medir también que esas pruebas tengan suficiente COBERTURA DE CODIGO. 80%-90%. -> 95%
Esa cobertura se mide de varias formas:
- Está la cobertura de lineas de código
- Está la cobertura de ramas (branch coverage)
 
Y se miden las 2.

> Ejemplo:

programa:
```pseudocodigo

funcion(dato2):

    tarea1
    if(dato2 == 0):
        tarea2
    else:
        tarea3
        tarea4
        tarea5
        tarea6
        tarea7

```
ESTO ES UNA BUENA PRUEBA? SI.. pero no suficiente.

HAGO UNA PRUEBA QUE dado el dato2 = 0
La función me segure que ha ejecutado la tarea1 y la tarea2, y no ha ejecutado ninguna de las demás tareas.

Si solo hago esta prueba, cuál sería la cobertura de ramas? 2 caminos
Y cuántos estoy probando? 1 -> 50% es mi cobertura de ramas

Cuál sería la cobertura de líneas: 9
Cuántas estoy probando? 3 -> 3/9 -> 33% es mi cobertura de líneas

Hay veces que una prueba sube mucho la cobertura de ramas.. pero poco la de líneas.
O lo contrario, una prueba puede cubrir muchas líneas pero solo un camino de ramas.

Entonces se miden las 2 cosas... Y se exige que las pruebas tengan buena cobertura tanto de ramas como de líneas para garantizar que el código esté bien probado.

Por ejemplo
- en JAVA: JACOCO: Java Code Coverage Library
- en JS: Istanbul (nyc)
- en Python: coverage.py

Todos los lenguajes tienen este tipo de programas.
---
> Puedo fiarme ahora (confianza en el desarrollo) yo de todo esto que hemos montado? estando ya midiendo LA COBERTURA Y SABIENDO QUE ES CASI EL 100%? NO

Hay otro problema GRANDE!

Puedo tener un programa que FUNCIONE, pero que sea una MIERDA INTEGRAL AL QUE NO HAYA QUIEN LE META MANO!
Esto es un problemón... mu gordo!

GUARRADA!
```py
    def d(num1, N2):
        condicion = N2 == 0
        if condicion:
            raise ValueError("No se puede dividir entre cero")
        res=num1 / N2   
        return res
```

DECENTE!
```py
    def dividir(numero1, numero2):
        if numero2 == 0: # comprobamos que el denominador no sea cero
            raise ValueError("No se puede dividir entre cero") # Si lo es lanza un error
        resultado_de_la_operacion = numero1 / numero2
        return resultado_de_la_operacion
```

Ahí ya lo vemos... ahopra extrapolar eso a 1000 lineas de código!

ESTO TAMBIEN LO MEDIMOS! DE FORMA AUTOMATIZADA!

Eso el gran experto se llama SONARQUBE! Es una herramienta que analiza el código fuente y mide la calidad del mismo, incluyendo aspectos como:
- la complejidad (que no tengas funciones muy grandes, que no tengas muchos ifs encadenados...)
- la duplicación de código (que no tengas código repetido en distintos ficheros)
- Que tengas suficientes comentarios
- Que sigas la nomenclatura y convenciones del lenguaje que estés utilizando (hay lenguajes donde las variables todo el mundo las escribe de cierta manera, por ejemplo camelCase en Java/JavaScript o snake_case en Python)
- Buscan vulnerabilidades de seguridad en el código (por ejemplo, inyecciones de SQL, XSS, etc.)
- ...

Hay muchos programas de este estilo. El más famoso con mucha popularidad es SonarQube.
Hay muchos otros pero para lenguajes específicos:
JS: ESLint, JSHint
Python: pylint, flake8
Java: Checkstyle, PMD

SonarQube es Opensource y Tiene versión gratuita!
Hay que pagar para:
- Lenguajes Especiales: COBOL y similares.
- Los análisis están restringidos a una sola rama del repositorio de GIT.

---

# PRUEBAS:

Las pruebas es un arte definirlas.. Hay ciertos principios que usamos (que debemos respetar) al definir pruebas: FIRST

- F: Fast (rápidas)                       Esto no es una obviedad.. hay que currarlo.. 
                                          Para ello, hacemos uso de dummies, fakes y elementos de pruebas especiales, que me permitan ejecutar las pruebas de manera rápida y eficiente.
- I: Independent (independientes)
- R: Repeatable (repetibles)
- S: Self-Validating (auto-validables)
- T: Timely (oportunas)

Para asegurar que la ejecución de las pruebas no tarde demasiado, solemos crear: SUITES DE PRUEBAS.
Solo ejecutamos aquellas SUITES que toquen código que ha sido modificado o que pueda verse afectado por los cambios recientes.

Hoy en día además, tiramos mucho de arquitecturas de componentes desacoplados (microservicios), donde cada componente tiene sus propias pruebas y se asegura de que funcione correctamente de manera independiente. Esto nos permite ejecutar pruebas de manera más eficiente y mantener la calidad del código a medida que crece el proyecto.
Las pruebas pueden tardar mucho tiempo en ejecutarse.. Y mucho tiempo son VARIAS HORAS!

Por otro lado,  EN TODO MOMENTO hacemos/ejecutamos la misma BATERIA DE PRUEBAS.

> Por ejemplo. Imaginad que estamos trabajando en una app web.
> Y quiero probarla.
> Abro navegador y me pongo a trasterar con los botones y las pantallas... rellenos formularios... PRUEBO TODA LA CASUISTICA QUE SE ME OCURRA 99% de los casos!
> Me paso 2 horas... haciendo pruebas.

PASAN TODAS. Estoy tranquilo? NO.. estoy tranquilo PARA UN USUARIO QUE USE EL MIMO NAVEGADOR QUE YO ESTOY USANDO (Chrome)
Y si alguien usa SAFARI!
Y si usan Firefox?
Y si usan Edge?

Espera... y qué versión del navegador usan?
Y en que tipo de dispositivo lo están ejecutando (TELEFONO/TABLET/DESKTOP)
Y en que SO? Windows, MacOS, Linux!

Si quiero ser serio haciendo pruebas (SOY UN BANCO, SOY UN MINISTERIO)

Puedo hacer pruebas en 6 avegadores, 5 versiones de cada uno, en 3 tipos de dispositivos físicos con 3 sistemas operativos en 3/4 versiones de ellos? 6 x 5 x 3 x 3 x 3 = 810 entornos!
Puedo hacer pruebas en 800 entornos?
Tengo acceso a 800 entornos?

CLARO QUE PUEDO!
Eso es lo que me da automatizar! Y me sale gratis (casi)!

SELENIUM.

Ahora.. la pregunta!
Se hacen unos cambios en una pantalla de mi app web:
QUIERO PROBARLA EN TODOS LOS NAVEGADORES DEL MUNDO...! No!
La pruebo en 1,2 navegadores principales y listo.

Y así con todas las pantallas que se vayan cambiando.. en los proximos 20 días.

Eso si... antes de liberar el código (cuando vamos a crerar el SPRINT) ejecuto la mega bateria de pruebas (POR LA NOCHE).

De este tipo de herramientas:
- Selenium              SISTEMA
  - Tiene muchos años y huele un poco a rancio... en el sentido que hay cosas que cuesta más hacer que por ejemplo en Playwright.
  - Ahora.. con las mismas, tiene un ecosistema ENORME! Y hay cosas, como los grids de Selenium, que permiten ejecutar pruebas en múltiples entornos de manera simultánea, que no tienen otras herramientas.
- Playwright            SISTEMA
  - Más moderno
- Cypress               UNITARIAS (app SPA = Single Page Application - Basadas en componente WEB)
- WebDriverIO           UNITARIAS/INTEGRACION

Jenkins huele a rancio.. pero el ecosistema que tiene alrededor es enorme y permite integrar todas estas herramientas de pruebas de manera eficiente.

Se mea en un Argo CD, o en GITLAB CI/CD, o en GITHUB ACTIONS.
Estos últimos son más modernitos, más visuales.. más comodos.
A nivel de funcionalidad... Jenkins les gana de calle.

---

Esto es un mundo.
Y esto abre 3 problemas, sobre todo en el mundo AGILE/DEVOPS (de equipos descentralizados y autónomos):
- En mi equipo tengo gente que sabe de todo esto? NI DE BROMA!
- Si acaso saben de algunas cosas... en distintos proyectos, distintos equipos van a usarlas IGUAL? NO .. y estoy jodido para mover gente de unos equipos a otros. COSA IMPRESCINDIBLE EN UNA EMPRESA!
- Cuánto tiempo tardo en montar todo esto? AÑOS!
   Y en un proyecto MUY GRANDE Y A MUY LARGO PLAZO.. PUEDE ENCAJAR

Pero en la mayoría de los casos... NO VA A ENCAJAR:
- Porque los equipos no tienen el conocimiento necesario.
- Porque los equipos no van a usar las mismas herramientas de manera consistente.
- Porque montar toda esta infraestructura lleva demasiado tiempo y esfuerzo.

Y este es el problema al que nos estamos enfrentando con todo este rollito del AGILE y el DEVOPS...
Que suena muy pera! Pero es un tinglao GORDO! Y MUY COMPLEJO!

---

Y aquí es donde entra el concepto: Platform Engineering.

La idea es tener un dpto central (el departamento de ingeniería de plataformas, CoE, Depto de arquitectura) que se encargue de definir y mantener las plataformas, herramientas, plantillas, estándares, procedimientos comunes que los equipos de desarrollo deben usar.

La idea es que den APOYO a los equipos de desarrollo, facilitando el uso de las herramientas y plataformas definidas, y asegurando que se sigan los estándares y procedimientos establecidos. NO QUE FRENEN a los qeuipos... que es lo que pasaba antes con los mega departamentos de IT centralizados.

El objetivo FINAL:
Que se desarrolle un sistema (idp = Internal Developer Platform) que permita a un equipo decir: "VOY. A CREAR UN NUEVO PROYECTO, para un MICROSERVICIO, que necesita JAVA, SPRING, y una BBDD SQL -Postgres", y que en automártico:
- Se les cree un repo de git en el servidor de alojamiento de repos remotos de la empresa
  Donde existan ya las ramas adecuadas, las protecciones adecuadas, los programas adecuados
- Que venga poblado desde una plantilla 100% operativa, con toda la configuración inicial necesaria para que el equipo pueda empezar a trabajar de inmediato. Ejemplos de código, configuración de proyecto....
- Que se de de alta PIPELINES de CI/CD para ese proyecto en un JENKINS o similar, con una configuración BASICA y 100% operativa:
  - Generar informes de Cobertura de código
  - Ejecución de las pruebas que se definan en el proyecto
  - Envío del código automatizado a SonarQube para análisis de calidad de código
- Que se generen scripts de terraform/ansible... para crear la infraestructura automáticamente: Entorno de desarrollo, Entorno de pruebas, Entorno de producción, etc. Con una configuración BASE que permita al equipo empezar a trabajar sin necesidad de configurar manualmente los entornos. Luego le irás haciendo cambios según las necesidades del proyecto.
  - Con tu instancia de bbdd en cada entorno... en 10 minutos la tienes que tener.

DE ESTO VA EL TEMA.
Ese equipo es un equipo que SI TIENE QUE TENER MUCHO CONOCIMIENTOS DE TODO ESTO.
Ese equipo es un equipo que tiene RESPONSABILIDADES en cuanto la toma de ciertas decisiones de ARQUITECTURA, que "impone" a los equipos de desarrollo para asegurar la coherencia y calidad de las plataformas y herramientas utilizadas.

No hay un idp estandar en el mercado.
Hay herramientas que me permiten montar IDPs. La más famosa es Backstage, desarrollada por Spotify.

En backstage hablan de PLANTILLAS .. aunque las llaman muy raro: Scaffolds.
Un scaffold en Backstage es básicamente una plantilla que define que debe ocurrir cuando se crea un proyecto nuevo... es un SCRIPT que orquesta:
- La creación del repositorio de git con las ramas y protecciones adecuadas
- La configuración inicial del proyecto desde la plantilla
- La creación de pipelines de CI/CD
- La generación de scripts de infraestructura para los distintos entornos
- Cualquier otra tarea automatizada que se haya definido en la plantilla


---
YO TENGO:
Sonarqube
Gitlab /CI/CD
Registry (NEXUS + HARBOR)
KUBERNETES
Ansible Automation Platform
...

Tengo también 5+1 máquinas FISICAS dedicadas a ello. Con 3 cabinas de almacenamiento y 3 switches con redes independientes con router de doble salida WAN con proveedores de internet.. funcionando 24h.
- Esto es mucha pasta y mucho trabajo
Y para mi que vivo de ello se justifica.

Esto es lo que uso apra los entornos de los alumnos de los cursos que doy.

En local es muy complicado..
Estas herramienats (son muchas) y tragan recursos solo para existir (arrancar):
Gitlab: 20Gbs de RAM
SonarQube + PostgreSQL: 8Gbs de RAM
Harbor: 4Gbs de RAM + Minio -> 6/8Gbs

156 Gbs de RAM

---

Puedes empezar con un GITHUB + SONAR + DOCKER + GRID SELENIUM ... Con esto montas algo chulo.
Pero esto, lo vamos a montar mañana! Lo voy a montar yo.. y os lo voy a dar para descarga!

Mañana vamos a dejar un entorno para CI. Y vamos a montar un IDP con BACKSTAGE y una plantilla, que haga uso del entorno!

> podman o docker!

---
Plantilla para esto:

Pipeline de CI (Integración continua)
Para un microservicio que gestione CRUD (Crear, Leer, Actualizar, Eliminar) de una entidad, con una BBDD Relacional.

---

> Pipeline de CD... veremos que es COMPLEJO!

SCRIPT... que pasos necesitamos en ese script?
Partimos del código de un microservicio JAVA/SPRING en un repo de GIT, que alguien va a desarrollar.. aunque vamos a darles un proyecto 100% funcional como base para comenzar a trabajar.

1. Crear un CONTENEDOR para poder hacer el empaquetado del código... con JAVA, SPRING, MAVEN...
2. Clonar el repositorio de GIT dentro del contenedor.
3. Ejecutar el build del proyecto con MAVEN.
4. Ejecutar los tests unitarios con MAVEN                                                          JUNIT
5. Genere un informe a traves de la herramienta JACOCO de cobertura de tests unitarios (MAVEN)
6. Ejecutaremos las pruebas de integración.. con sus propios informes, cobertura....               JUNIT
7. Necesitaremos haber puesto en marcha la aplicación (el microservicio)... en algun sitio. Con una BBDD de verdad de la buena! Prepoblada!
8. Y si van bien, ejecutaremos las pruebas de sistema.. con sus informes. Con alguna herramienta propia de pruebas de sistema: CUCUMBER
9. En paralelo, mandaré el código a Sonarqube, junto con los informes de cobertura.. que me los va a pedir
10. Y si va bien... daremos un paso más... dejaremos el archivo de despliegue del microservicio en un registry... apto para descarga.
11. Limpiar el contenedor y los recursos temporales.

Sabiendo bastante... esto lo puedo montar muy rápido PARA UN CURSO! De ahí a que eso se pueda usar en un entorno de PROD.... hay camino!