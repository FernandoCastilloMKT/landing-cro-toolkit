# Landing CRO Toolkit

**Crea o revisa landings para campañas de pago con un método que conecta anuncio, contenido, contacto y medición.** Sirve tanto para un proyecto nuevo como para una página ya montada en WordPress u otro sistema.

Esta es la **edición pública y reducida de un proyecto privado más amplio**. Reúne metodología y herramientas reutilizables; no es un espejo del repositorio privado y no contiene sus proyectos reales, recursos ni datos operativos.

## Elige tu punto de partida

| Si necesitas… | Empieza aquí | Resultado |
|---|---|---|
| **Crear una landing desde cero** | Define oferta e intención con el [método CRO](docs/metodo-cro.md), elige los bloques con la [guía de implementación](docs/bloques-y-validacion.md) y, si te sirve, utiliza la [estructura HTML opcional](template/README.md). | Un esquema de página, una acción principal y un plan de validación antes de publicar. |
| **Revisar una landing que ya tienes** | Usa el [prompt del agente revisor](prompts/agente-revisor.md) y el [checklist de prepublicación](docs/checklist-prepublicacion.md). Contrasta también [qué se mide y cuándo](docs/medicion-y-atribucion.md). | Un diagnóstico priorizado con evidencias, correcciones y pruebas de aceptación. No requiere migrar tu landing. |

> Todo el contenido de demostración es ficticio. Sustituye los marcadores, aporta fuentes y valida legalmente cada afirmación antes de usarlo en producción.

## Límite de privacidad

Este repositorio es público y tiene un historial completamente independiente. Solo admite metodología y ejemplos originales, ficticios y anonimizados. No deben copiarse aquí proyectos privados ni nombres, recursos, textos, capturas, contactos, dominios, métricas, configuraciones o identificadores de agencias, clientes, campañas o infraestructura. Cambiar nombres no convierte material confidencial en material público.

Las reglas completas para personas y agentes están en [AGENTS.md](AGENTS.md).

## Qué incluye

- `template/`: landing estática, responsive y accesible.
- `docs/`: método CRO, medición, verificación factual, privacidad y checklist de publicación.
- `prompts/agente-revisor.md`: prompt reutilizable para una revisión independiente.
- `scripts/audit_public_repo.py`: detector preventivo de secretos, rutas locales y archivos no publicables.
- `.github/workflows/quality.yml`: auditoría automática en cada cambio.

## Usar la plantilla HTML opcional

1. Duplica `template/` para tu proyecto.
2. Selecciona solo los bloques que apoyen la decisión y sustituye los marcadores de contenido; configura los canales en `template/config.js`.
3. Abre `template/index.html` en el navegador.
4. Ejecuta `python scripts/audit_public_repo.py .` antes de subir cambios.
5. Revisa `docs/checklist-prepublicacion.md`.

El formulario queda desactivado sin JavaScript o si no se configuran el
destino HTTPS y el aviso de privacidad. Solo muestra un envío correcto
tras recibir una confirmación explícita de un servidor propio o autorizado.
La plantilla no incluye servidor, CRM, gestor de consentimiento ni analítica
conectada. La auditoría revisa patrones de privacidad del repositorio; no
certifica la configuración, la accesibilidad ni la preparación para producción.

## Principios

- Una intención de búsqueda y una acción principal por landing.
- Mensajes verificables, específicos y coherentes con el anuncio.
- Medición con consentimiento y minimización de datos.
- Accesibilidad, rendimiento y móvil desde el inicio.
- Nunca inventar cifras, clientes, certificaciones, testimonios ni condiciones.

## Colaborar

Las mejoras se proponen mediante Issues y Pull Requests. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) y [SECURITY.md](SECURITY.md).
