# Plantilla

Plantilla HTML/CSS/JS sin dependencias. Contiene texto ficticio y no está preparada para recopilar datos reales sin configuración adicional.

No es una landing de un negocio. Usa la [guía de bloques y validación](../docs/bloques-y-validacion.md)
para decidir qué conservar. Elimina las opciones, pruebas o preguntas que no
aporten información verificable. Puedes seguir la guía con otro CMS sin usar
este HTML. No hay integraciones de analítica ni envío habilitadas por defecto.

## Configuración

Edita `config.js`:

- `brand`: nombre público verificado.
- `phoneDisplay` y `phoneHref`: teléfono autorizado.
- `formEndpoint`: URL HTTPS de un servidor propio o autorizado.
- `privacyUrl`: URL HTTPS del aviso de privacidad aplicable.

El formulario queda desactivado si falta cualquiera de las dos URL o si
JavaScript no se carga. El servidor recibe un `POST` con JSON, sin
redirecciones. Solo debe responder con estado 2xx y `{"accepted": true}`
después de aceptar y registrar la solicitud. Una respuesta 2xx por sí sola
no se cuenta como conversión. Los errores conservan los datos en pantalla
para poder reintentar. El navegador bloquea envíos paralelos; la deduplicación
duradera y la validación del contenido corresponden al servidor.

No pongas claves en este archivo: todo JavaScript enviado al navegador es
público. Antes de producción añade validación del servidor, protección
antiabuso, límites de frecuencia y gestión de consentimiento. Si usas otro
dominio para recibir solicitudes, configura CORS para el origen autorizado.
