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
- `formEndpoint`: endpoint HTTPS propio; vacío mantiene el modo demostración.
- `privacyUrl`: política aplicable.

No pongas claves en este archivo: todo JavaScript enviado al navegador es público. Antes de producción añade un backend con validación, protección antiabuso, límites de frecuencia y gestión de consentimiento.
