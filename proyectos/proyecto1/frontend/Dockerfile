# La imagen de la web: un nginx con lo que ya ha construido y probado el pipeline.
# No compila nada: lo que se despliega es exactamente lo que pasó las pruebas.
FROM nginx:alpine

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY dist/diccionarios-ui-impl-angular/browser /usr/share/nginx/html

# Dónde está el servicio de diccionarios. Se da al arrancar el contenedor.
ENV URL_DEL_SERVICIO=http://localhost:8080

EXPOSE 80
