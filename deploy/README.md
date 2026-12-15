# Publicar el sitio de Nicolás Quiroga

La fuente es la rama `main` de GitHub. La publicación requiere actualizar los archivos estáticos en la VPS. El repositorio usa React y Vite. Se probó con Node 22.22.3 y npm 10.

## Actualizar en la VPS

Desde la copia del repositorio en la rama `main`, conservá una copia de la versión pública anterior. Si Nginx sirve directamente `dist/`, compilá en una carpeta de preparación para evitar que el sitio quede incompleto mientras Vite genera los archivos.

```sh
git pull --ff-only origin main
npm ci --include=dev
npm run lint
npm run build
npm test
```

Si algo falla, frená antes de cambiar la versión pública. Publicá el **contenido completo de `dist/`** en la raíz que usa Nginx, con sus subcarpetas, `medicion.html`, `assets/`, `media/` y `sitemap.xml`. Conservá el repositorio, los archivos de entorno y los informes privados fuera de esa raíz.

## Rutas de Nginx

Las páginas internas tienen barra final y su propio `index.html`. Si el servidor ya agrega la barra y sirve los directorios, mantené esa configuración. Las reglas opcionales de [nginx-canonical-routes.conf](nginx-canonical-routes.conf) consolidan también el alias antiguo de Olivos. Quitá cualquier regla anterior que elimine la barra final de esas páginas para evitar redirecciones en bucle. Si modificás Nginx, validá con `sudo nginx -t` antes de recargarlo. El archivo `.htaccess` solo se aplica en Apache.

## Verificar después de la publicación

```sh
npm run verificar:publicacion
curl -sSIL https://nicolasquiroga.com.ar/psicologo-olivos
curl -sSIL https://nicolasquiroga.com.ar/psicoanalista-olivos
```

El primer comando comprueba la portada, Olivos, Online, Contacto, Sobre mí, los enlaces a WhatsApp, el sitemap y los recursos de medición del dominio público. Devuelve 0 si los encuentra, 2 si falta la portada nueva y 1 ante otro error. Las dos variantes de Olivos deberían terminar en `/psicologo-olivos/` con HTTP 200.

En Search Console, revisá las canónicas de `/`, `/psicologo-olivos/` y `/psicoanalisis-online/` y que se procese [sitemap.xml](https://nicolasquiroga.com.ar/sitemap.xml).

## Interpretar las consultas

La aplicación usa directamente la etiqueta de la propiedad GA4 existente. Dejá fuera del HTML el antiguo contenedor GTM que escucha enlaces a WhatsApp. Si se carga además de la etiqueta directa, puede duplicar clics y leer la URL completa. La medición solo se inicializa en el dominio HTTPS principal. El documento interno `/medicion.html` separa las etiquetas de los enlaces y los controles de la página.

- `page_view` corresponde a una página inicial o un cambio de ruta. Los artículos del blog se agrupan en `/blog/` y otros textos en `/otras/`. Los parámetros de la URL y el fragmento quedan fuera. El origen de la primera visita se limita al dominio de referencia cuando está disponible.
- `whatsapp_click` cuenta un clic en un botón de consulta. Las dimensiones de evento `location` y `modality` permiten distinguir el botón y la modalidad. Si se necesitan en informes, comprobá que estén registradas en GA4. El evento anterior en el código se llamaba `wa_click`. El contenedor publicado usaba `whatsapp_click`.
- Meta Pixel conserva PageView con una categoría general. La dirección que ve el píxel es la de medición. Usá GA4 para distinguir páginas y evitá usar el evento automático de scroll para evaluar cuánto se leyó.
- Verificá en [Tiempo real de GA4](https://analytics.google.com/) que al navegar por tres páginas se registren tres vistas y que un clic en WhatsApp genere un solo evento. Abrir el borrador no envía el mensaje. Excluí las pruebas propias de la comparación.

Durante 28 días completos desde el día siguiente a la publicación, registrá en privado los totales de sesiones con al menos un clic, consultas nuevas recibidas y primeras entrevistas acordadas. Mantené separados los casos sin origen confirmado. Evitá guardar información personal o de salud en los informes.
