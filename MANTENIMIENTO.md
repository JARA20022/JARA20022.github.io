# Guía del portafolio

## Publicación y recuperación

El sitio se sirve en [GitHub Pages](https://jara20022.github.io/) desde la rama `main`. Después de publicar, revisa la ejecución de Pages en Actions y abre la portada y la demo desde una ventana privada. Para recuperar una versión anterior, revierte el cambio con un nuevo commit. El historial conserva las versiones publicadas.

Para probar en tu equipo, ejecuta `python -m http.server 8000 --bind 127.0.0.1` en la raíz y abre [la copia local](http://127.0.0.1:8000/). Usa un servidor local para que el lienzo de partículas pueda leer los píxeles de las fotos.

## Cambiar un proyecto

1. Guarda la demo en una carpeta propia dentro de `proyectos/` con su archivo `index.html` y rutas relativas.
2. Edita `js/datos.js`. El orden de la lista determina el orden de las tarjetas. Coloca los nuevos proyectos web antes del primer plugin.
3. Si añades una categoría, actualiza `groups` en `js/portfolio.js`. Los filtros calculan las cantidades automáticamente.
4. Actualiza el texto de respaldo de `projectCount`, el README y el mapa del sitio. Cambia la versión de los archivos modificados en `index.html` si el navegador conserva la anterior.
5. Prueba la tarjeta, la vista en teléfono, el enlace externo y los filtros antes de publicar.

## Administrar Rodri Motors

En `proyectos/rodrimotors/motors.js`, la constante `phone` indica el destino de WhatsApp con código de país. Cada fila de `cars` contiene marca, modelo, carrocería, precio en USD, potencia en CV, segundos de 0 a 100 km/h, velocidad máxima en km/h, motor, tracción, color y número de foto. El primer vehículo usa además `img/g63.webp` en portada. Si reemplazas una foto, verifica la posición de los puntos interactivos y las franjas de fondo en la vista de escritorio y en móvil.

La tienda usa imágenes generadas y valores ilustrativos. La calculadora convierte la tasa efectiva anual a mensual y calcula una cuota fija sobre el saldo después de la inicial. Muestra el total estimado con la inicial y excluye seguros y comisiones. El enlace de WhatsApp prepara un mensaje editable. La web no confirma citas, reserva inventario ni procesa cobros.

## Control de calidad del 18 de diciembre de 2026

Resultados de una ejecución local de Lighthouse 12.8.2 en Chromium con emulación móvil. Las puntuaciones varían según el entorno.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| Portafolio anterior | 73 | 100 | 96 | 100 |
| Portafolio actualizado | 99 | 100 | 100 | 100 |
| Rodri Motors | 91 | 100 | 100 | 100 |

En la portada del portafolio, el tiempo hasta mostrar el contenido principal (LCP) pasó de 5,1 s a 1,8 s en estas pruebas. Se comprimieron las fuentes en WOFF2 y se ajustó la proporción de la imagen móvil.

Se revisó la tienda en anchos de 320, 390, 768, 1024 y 1440 píxeles. Se probaron cambios de modelo, ampliación, favoritos tras recargar, búsqueda, filtros, comparación, cuota con tasa cero y borradores de WhatsApp. En el portafolio se verificaron el conteo, el orden, los filtros y las vistas de ejemplo de Rodri Motors, EcoPago y Minecraft.

## Datos y revisión de seguridad

Rodri Motors guarda únicamente identificadores de favoritos en el navegador, bajo la clave `rm-favorites`. La comparación dura hasta recargar. Al abrir WhatsApp se comparte el texto del enlace con ese servicio. La portada y la tienda restringen mediante CSP los orígenes de scripts y las conexiones. Se comprobó el origen de los mensajes de la vista previa.

La revisión local incluyó extensiones de archivos sensibles y patrones habituales de claves privadas y tokens. No se detectaron coincidencias en los archivos revisados. El control es limitado y la puntuación de buenas prácticas de Lighthouse no certifica la seguridad. No publiques credenciales, datos de clientes, volcados de bases de datos ni llaves de firma. En esta versión estática no hay una base de datos central que respaldar.
