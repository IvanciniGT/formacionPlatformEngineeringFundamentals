FROM jenkins/jenkins:lts-jdk21

USER root

# Solo el cliente de Docker: el servidor es el de la máquina, al que se llega por el socket
# que monta el docker-compose.
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl \
 && install -m 0755 -d /etc/apt/keyrings \
 && curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc \
 && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo $VERSION_CODENAME) stable" \
      > /etc/apt/sources.list.d/docker.list \
 && apt-get update \
 && apt-get install -y --no-install-recommends docker-ce-cli \
 && rm -rf /var/lib/apt/lists/*

# Los plugins van dentro de la imagen: Jenkins arranca ya con ellos, sin descargar nada
COPY plugins.txt /usr/share/jenkins/ref/plugins.txt
RUN jenkins-plugin-cli --plugin-file /usr/share/jenkins/ref/plugins.txt

# Toda la configuración está en estos ficheros, no en lo que alguien haya ido pulsando en la
# web: borrar el volumen de Jenkins y volver a arrancar deja exactamente lo mismo.
COPY jenkins.yaml /usr/share/jenkins/ref/jenkins.yaml
COPY alta-de-proyecto.groovy /usr/share/jenkins/ref/alta-de-proyecto.groovy
COPY tokenDeApi.groovy /usr/share/jenkins/ref/init.groovy.d/tokenDeApi.groovy
