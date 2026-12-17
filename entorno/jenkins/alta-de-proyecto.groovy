// El único trabajo que existe en un Jenkins recién arrancado: el que da de alta los demás.
//
// Lo llama Backstage al crear un proyecto desde una plantilla. Nadie entra en Jenkins a crear
// pipelines a mano: así todos los proyectos quedan dados de alta igual.
//
// Qué hace el pipeline de cada proyecto NO está aquí: está en el Jenkinsfile de su repositorio,
// que viene de la plantilla. Aquí solo se dice dónde está el repositorio y cada cuánto mirarlo.

job('alta-de-proyecto') {
    description('Da de alta el pipeline de un proyecto nuevo. Lo lanza Backstage.')
    parameters {
        stringParam('NOMBRE', '', 'Nombre del proyecto: será el del pipeline')
        stringParam('REPOSITORIO', '', 'URL https del repositorio de Git')
    }
    steps {
        dsl {
            text('''
                pipelineJob(NOMBRE) {
                    description("Proyecto creado desde Backstage. Repositorio: ${REPOSITORIO}")
                    definition {
                        cpsScm {
                            scm {
                                git {
                                    remote {
                                        url(REPOSITORIO)
                                        credentials('github')
                                    }
                                    branch('*/main')
                                }
                            }
                            scriptPath('Jenkinsfile')
                        }
                    }
                    properties {
                        pipelineTriggers {
                            triggers {
                                // Lo normal es que GitHub avise a Jenkins en cada push. A un Jenkins en
                                // localhost GitHub no llega, así que es Jenkins quien pregunta cada 2 minutos.
                                pollSCM { scmpoll_spec('H/2 * * * *') }
                            }
                        }
                    }
                }
                // Y la primera construcción, sin esperar a que alguien haga un cambio
                queue(NOMBRE)
            '''.stripIndent())
        }
    }
}
