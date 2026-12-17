// Le pone al usuario admin un token de API conocido de antemano, para que Backstage pueda
// llamar a Jenkins desde el primer arranque.
//
// Jenkins genera sus tokens al azar y solo los enseña una vez, en la web. Eso obligaría a
// arrancar, entrar, generar uno, copiarlo al .env y volver a arrancar Backstage. La
// configuración como código no sabe fijar un token, así que se hace con este script de arranque.

import hudson.model.User
import jenkins.security.ApiTokenProperty

def valor = System.getenv('JENKINS_TOKEN_API')
if (!valor) {
    println 'Sin JENKINS_TOKEN_API: Backstage no podrá dar de alta proyectos en Jenkins'
    return
}

def admin = User.getById('admin', false)
if (admin == null) {
    // El usuario lo crea la configuración como código, que en un primer arranque va después
    // de este script. Se deja apuntado para cuando Jenkins termine de cargar.
    Thread.start {
        while ((admin = User.getById('admin', false)) == null) { sleep 2000 }
        fijar(admin, valor)
    }
} else {
    fijar(admin, valor)
}

def fijar(usuario, valor) {
    def propiedad = usuario.getProperty(ApiTokenProperty)
    if (propiedad.tokenStore.tokenListSortedByName.any { it.name == 'backstage' }) return
    // El tercer argumento es la fecha de caducidad: ninguna
    propiedad.tokenStore.addFixedNewToken('backstage', valor, null)
    usuario.save()
    println 'Token de API de Backstage dado de alta'
}
