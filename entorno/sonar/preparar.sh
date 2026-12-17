#!/bin/sh
# Deja SonarQube listo para que Jenkins le mande análisis. Se puede ejecutar las veces que
# haga falta: cada paso comprueba antes si ya está hecho.
set -eu

api() { # api <clave> <método> <ruta> [datos...]
    clave=$1; metodo=$2; ruta=$3; shift 3
    curl -sS -u "admin:$clave" -X "$metodo" "$SONAR_URL$ruta" "$@"
}

# 1. SonarQube arranca con admin/admin y obliga a cambiarla. Si todavía es esa, se cambia.
if api admin GET /api/authentication/validate | grep -q '"valid":true'; then
    echo "Cambiando la contraseña inicial del administrador"
    api admin POST /api/users/change_password -f \
        --data-urlencode login=admin \
        --data-urlencode previousPassword=admin \
        --data-urlencode "password=$SONAR_CLAVE_ADMIN"
fi

if ! api "$SONAR_CLAVE_ADMIN" GET /api/authentication/validate | grep -q '"valid":true'; then
    echo "La contraseña de administrador de SonarQube no es la de SONAR_CLAVE_ADMIN." >&2
    exit 1
fi

# 2. El token con el que Jenkins manda los análisis. SonarQube solo lo enseña al crearlo, así
#    que si no lo tenemos guardado hay que tirar el viejo y pedir otro.
if [ ! -s /secretos/SONAR_TOKEN ]; then
    echo "Generando el token para Jenkins"
    api "$SONAR_CLAVE_ADMIN" POST /api/user_tokens/revoke --data-urlencode name=jenkins
    api "$SONAR_CLAVE_ADMIN" POST /api/user_tokens/generate -f --data-urlencode name=jenkins \
        | sed -E 's/.*"token":"([^"]+)".*/\1/' > /secretos/SONAR_TOKEN
    [ -s /secretos/SONAR_TOKEN ]
fi

# 3. El aviso de vuelta: cuando SonarQube termina un análisis se lo dice a Jenkins, que está
#    esperando el veredicto del umbral de calidad para seguir o parar el pipeline.
if ! api "$SONAR_CLAVE_ADMIN" GET /api/webhooks/list | grep -q '"name":"jenkins"'; then
    echo "Dando de alta el aviso a Jenkins"
    api "$SONAR_CLAVE_ADMIN" POST /api/webhooks/create -f \
        --data-urlencode name=jenkins \
        --data-urlencode url=http://jenkins:8080/sonarqube-webhook/
fi

echo "SonarQube preparado"
