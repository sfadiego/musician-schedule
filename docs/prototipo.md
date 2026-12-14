# Cómo trabajar con el prototipo

`prototipo.html` es un solo archivo con datos inventados. Publicado en https://claude.ai/artifact/C3PwJZdgXi8dsZ9j9dt6WL

- HTML, CSS y JS sin dependencias; los botones de WhatsApp, contrato e invitaciones están simulados.
- No genera PDF (ni de la cotización ni del contrato): se simulan.
- Sandbox de artifact: sin `alert`, `confirm` ni `prompt`; los enlaces `wa.me` van sin número.
- Al reemplazar bloques de CSS o HTML con scripts, revisar después todas las pantallas que comparten estilos (ya se borraron reglas por accidente).
- Probar con Chrome headless antes de publicar y publicar el artifact con el mismo `slug` (ver el último `base_version` con `get_artifact`).
