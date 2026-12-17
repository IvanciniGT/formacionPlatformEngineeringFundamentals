import { SignInPage } from '@backstage/core-components';
import {
  createFrontendModule,
  githubAuthApiRef,
} from '@backstage/frontend-plugin-api';
import { SignInPageBlueprint } from '@backstage/plugin-app-react';

/**
 * La página de entrada al portal: con la cuenta de GitHub.
 *
 * Sin esto Backstage deja pasar a cualquiera como «invitado». Aquí se entra con la identidad de
 * cada uno, que es la que luego figura como autor de lo que cree desde las plantillas.
 *
 * El invitado se mantiene como segunda opción para poder enseñar el portal sin haber dado de
 * alta todavía la aplicación OAuth en GitHub. En una empresa se quita.
 */
const paginaDeAcceso = SignInPageBlueprint.make({
  params: {
    loader: async () => props =>
      (
        <SignInPage
          {...props}
          title="Portal de desarrollo"
          providers={[
            {
              id: 'github-auth-provider',
              title: 'GitHub',
              message: 'Entrar con la cuenta de GitHub',
              apiRef: githubAuthApiRef,
            },
            'guest',
          ]}
        />
      ),
  },
});

export const moduloDeAcceso = createFrontendModule({
  pluginId: 'app',
  extensions: [paginaDeAcceso],
});
