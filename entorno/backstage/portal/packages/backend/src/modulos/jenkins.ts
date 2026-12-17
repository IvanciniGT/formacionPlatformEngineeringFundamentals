import {
  coreServices,
  createBackendModule,
} from '@backstage/backend-plugin-api';
import {
  createTemplateAction,
  scaffolderActionsExtensionPoint,
} from '@backstage/plugin-scaffolder-node';

/**
 * Una acción propia para las plantillas: dar de alta en Jenkins el pipeline de un proyecto.
 *
 * Backstage trae acciones para lo común (copiar ficheros, crear el repositorio, registrar en el
 * catálogo). Lo que es de cada empresa -aquí, cómo se da de alta un pipeline en NUESTRO
 * Jenkins- lo añade el equipo de plataforma con un módulo como este.
 *
 * No crea el pipeline: se lo pide al trabajo «alta-de-proyecto» de Jenkins, que es quien sabe
 * cómo son los pipelines allí. Backstage solo dice cómo se llama el proyecto y dónde está.
 */
export default createBackendModule({
  pluginId: 'scaffolder',
  moduleId: 'jenkins',
  register(entorno) {
    entorno.registerInit({
      deps: {
        acciones: scaffolderActionsExtensionPoint,
        config: coreServices.rootConfig,
      },
      async init({ acciones, config }) {
        acciones.addActions(
          createTemplateAction({
            id: 'jenkins:alta-de-proyecto',
            description:
              'Da de alta en Jenkins el pipeline de un proyecto y lanza su primera construcción',
            schema: {
              input: {
                nombre: z => z.string().describe('Nombre del proyecto: será el del pipeline'),
                repositorio: z => z.string().describe('URL https del repositorio de Git'),
              },
              output: {
                url: z => z.string().describe('Dirección del pipeline en Jenkins'),
              },
            },
            async handler(contexto) {
              const { nombre, repositorio } = contexto.input;
              // Por dentro de la red de Docker Jenkins tiene un nombre; desde el navegador, otro
              const jenkins = config.getString('jenkins.baseUrl');
              const jenkinsPublico = config.getString('jenkins.urlPublica');
              const cabeceras = {
                Authorization: `Basic ${Buffer.from(
                  `${config.getString('jenkins.usuario')}:${config.getString('jenkins.token')}`,
                ).toString('base64')}`,
              };

              const pedir = async (url: string, opciones: RequestInit = {}) => {
                const respuesta = await fetch(url, { ...opciones, headers: cabeceras });
                if (!respuesta.ok) {
                  throw new Error(`Jenkins ha contestado ${respuesta.status} a ${url}`);
                }
                return respuesta;
              };
              const esperar = (ms: number) => new Promise(listo => setTimeout(listo, ms));

              contexto.logger.info(`Pidiendo a Jenkins el alta del pipeline «${nombre}»`);
              const parametros = new URLSearchParams({ NOMBRE: nombre, REPOSITORIO: repositorio });
              const encolado = await pedir(
                `${jenkins}/job/alta-de-proyecto/buildWithParameters?${parametros}`,
                { method: 'POST' },
              );

              // Jenkins no ejecuta al momento: encola, y contesta dónde preguntar por lo encolado.
              // Se espera a que acabe para no dar por creado un pipeline que todavía no existe.
              const numeroEnCola = encolado.headers.get('location')?.match(/item\/(\d+)/)?.[1];
              if (!numeroEnCola) {
                throw new Error('Jenkins no ha dicho dónde ha encolado el alta');
              }

              let numero: number | undefined;
              for (let intento = 0; intento < 60 && numero === undefined; intento++) {
                await esperar(1000);
                const enCola = await pedir(`${jenkins}/queue/item/${numeroEnCola}/api/json`);
                numero = (await enCola.json()).executable?.number;
              }
              if (numero === undefined) {
                throw new Error('El alta lleva un minuto en la cola de Jenkins sin empezar');
              }

              let resultado: string | null = null;
              for (let intento = 0; intento < 60 && resultado === null; intento++) {
                await esperar(1000);
                const alta = await pedir(`${jenkins}/job/alta-de-proyecto/${numero}/api/json`);
                resultado = (await alta.json()).result;
              }
              if (resultado !== 'SUCCESS') {
                throw new Error(
                  `El alta en Jenkins ha terminado en ${resultado ?? 'nada: sigue ejecutándose'}. ` +
                    `Detalle: ${jenkinsPublico}/job/alta-de-proyecto/${numero}/console`,
                );
              }

              const url = `${jenkinsPublico}/job/${encodeURIComponent(nombre)}/`;
              contexto.logger.info(`Pipeline dado de alta: ${url}`);
              contexto.output('url', url);
            },
          }),
        );
      },
    });
  },
});
