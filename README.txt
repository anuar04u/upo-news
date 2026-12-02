UPO NEWS — paquete inicial

Incluye:
- index.html: panel de control + vista del ticker. Para TikTok LIVE Studio usa la URL publicada con ?overlay=1.
- worker.js: puente RSS para Cloudflare Workers (evita exponer claves y resuelve CORS).

Publicación gratuita (requiere crear tus propias cuentas):
1) Cloudflare: Workers & Pages > Create Worker. Pega worker.js y despliega. Copia la URL *.workers.dev.
2) GitHub: crea un repositorio público y sube index.html. Activa Settings > Pages > Deploy from branch > main / root.
3) Abre la web publicada, pega la URL del Worker en “URL del servicio RSS” y pulsa “Actualizar ahora”.
4) Para TikTok LIVE Studio, añade fuente Link con la URL de GitHub Pages terminada en ?overlay=1.

Notas:
- El panel es una primera versión funcional de interfaz. Las preferencias y titulares manuales viven en el almacenamiento local del navegador donde se edita.
- El ticker RSS consulta los feeds públicos definidos en worker.js. La disponibilidad, estructura y frecuencia de cada feed dependen de su editor; un feed puede cambiar o dejar de responder.
- Los titulares automáticos no son verificación editorial. Revisa el titular y abre su fuente antes de leerlo al aire.
- Para cambiar fuentes, edita el arreglo FEEDS de worker.js y vuelve a desplegar el Worker.
- Alojamiento “gratuito” sujeto a límites y condiciones de GitHub y Cloudflare; no es una publicación automática ni se ha creado ninguna cuenta por ti.
