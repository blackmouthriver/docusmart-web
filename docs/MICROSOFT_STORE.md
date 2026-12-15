# DocuSmart Desktop en la Microsoft Store (W-150.12)

La Store publica la misma PWA que se instala desde el navegador, sin Tauri: PWABuilder la envuelve en
un paquete MSIX que abre `https://docusmart.online/app/`. Las mejoras de la web llegan solas a quien la
instaló desde la Store, sin volver a enviar nada. Solo hay que enviar un paquete nuevo si cambia
algo del manifiesto que la Store guarda: el nombre, los íconos o los tipos de archivo.

## Lo que ya está en el sitio

- `public/manifest.webmanifest` trae lo que pide PWABuilder: nombre, `id`, `start_url`, `scope`,
  `display`, `description` y `categories`. Además lleva íconos de 192 y 512 (y uno *maskable*), accesos
  directos, `file_handlers` (abrir PDF, imágenes, Word y Excel con DocuSmart) y `screenshots`.
- Capturas de 1280 × 800, el tamaño que pide la Store, en `public/img/store/`: inicio, PDF, convertir,
  QR y estudio. Se vuelven a tomar con `npm run build` y después `node scripts/store-screenshots.mjs`.
  `tests/unit/shared/platform/pwa.test.ts` comprueba que existen y que miden 1280 × 800.
- La política de privacidad que se pide en la ficha es `https://docusmart.online/privacidad`.

## Pasos (los hace el dueño de la cuenta)

1. **Cuenta de desarrollador**: en [Partner Center](https://partner.microsoft.com/dashboard), crea la
   cuenta **individual**. Es gratis para personas. Una cuenta de empresa pide verificación y cobra
   una tarifa.
2. **Reservar el nombre**: *Apps y juegos → Nueva aplicación → MSIX o PWA*, con el nombre
   **DocuSmart Desktop**.
3. **Identidad del paquete**: en la app nueva, *Administración de productos → Identidad del producto*.
   Copia tres valores, que son públicos, no secretos: *Package/Identity/Name*,
   *Package/Identity/Publisher* (empieza por `CN=`) y *Package/Properties/PublisherDisplayName*.
4. **Paquete con PWABuilder**: en [pwabuilder.com](https://www.pwabuilder.com), escribe
   `https://docusmart.online/app/`, revisa el informe del manifiesto y pulsa *Package for stores →
   Windows*. Pega los tres valores del paso 3 y descarga el ZIP. Trae un `.msixbundle` para la Store
   y una guía de instalación.
5. **Envío**: en Partner Center, *Iniciar envío*:
   - **Precio y disponibilidad**: gratis, todos los mercados.
   - **Propiedades**: categoría *Productividad*, con la política de privacidad de arriba.
   - **Clasificación por edades**: responde el cuestionario de la IARC. No hay contenido para adultos;
     los anuncios no van en la app instalada.
   - **Paquetes**: sube el `.msixbundle` del paso 4.
   - **Ficha de la tienda**: el texto se reutiliza de la ficha de Play o de la portada, y se aprueba
     antes de enviarlo. Las capturas son las de `public/img/store/`.
6. **Revisión**: Microsoft tarda de unas horas a unos días. Si rechaza el envío, comparte el motivo y
   se corrige aquí.

## Después

- Para enlazar la Store desde la portada y desde la ayuda de DocuSmart Desktop, hace falta el enlace
  de la ficha, que se conoce al publicar.
