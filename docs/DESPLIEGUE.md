# Seguridad, calidad y despliegue

## Seguridad

- **Cabeceras** (en `firebase.json`): CSP estricta (sin scripts en línea, solo `'self'` + Google Analytics), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` (cámara y micrófono solo del propio sitio; sin `browsing-topics` ni `interest-cohort`, para que las visitas no alimenten los temas de anuncios del navegador), COOP/CORP.
- **Caché**: `/assets/**` (con hash en el nombre) se guarda un año; el HTML (`/`, `/app/`, las URL limpias como `/unir-pdf` y cualquier `*.html`) va con `no-cache`, para que tras cada despliegue el navegador pida la versión nueva y nunca quede un HTML viejo apuntando a archivos JS que ya no existen. Ojo: Firebase aplica por defecto `max-age=3600` a lo que ninguna regla cubre.
- **Sin recursos de terceros**: las fuentes y los recursos de pdf.js (fuentes estándar, cmaps, wasm) se sirven desde el propio dominio. El motor de JavaScript de PDFs (quickjs) no se incluye.
- `npm run preview` aplica las mismas cabeceras que producción, para detectar en local cualquier bloqueo de la CSP.
- **Violaciones de la CSP en producción** (W-173): `src/shared/platform/cspReports.ts` manda a Analytics el evento `csp_violation` (`directive` y `blocked`, solo el origen) cuando un navegador real bloquea algo, solo con consentimiento. Se ven en Analytics → Informes → Eventos; si aparece uno con un origen propio o de Google, algo del sitio choca con la CSP o con Trusted Types.
- `/.well-known/security.txt` (RFC 9116) con el contacto para reportar vulnerabilidades. Vence el 2027-10-16: renuévalo antes.
- CI: auditoría de dependencias (`npm run audit`), escaneo de secretos con Gitleaks y acciones de GitHub fijadas por SHA. Dependabot actualiza npm (semanal) y las acciones (mensual).

## Calidad: SonarCloud

`sonar-project.properties` usa la organización `blackmouthriver` (la misma de la app), proyecto `blackmouthriver_docusmart-web`. La cobertura sale de `npm run test:coverage` (`coverage/lcov.info`). Las pantallas de React quedan fuera de la cobertura unitaria y se prueban de punta a punta en el navegador.

Para activarlo:

1. En [SonarCloud](https://sonarcloud.io/projects/create) → *Analyze new project* → elige `docusmart-web`.
2. En *Administration → Analysis Method*, desactiva *Automatic Analysis* (el análisis corre desde GitHub Actions).
3. Crea un token (*My Account → Security*) y guárdalo en GitHub como secreto `SONAR_TOKEN` (*Settings → Secrets and variables → Actions*).

Sin el token, el CI avisa y omite el análisis.

## Despliegue: Firebase Hosting + docusmart.online

Cada push a `main` que pasa el CI se publica en Firebase Hosting (proyecto `docusmart-8904e`).

**Una sola vez:**

1. **Cuenta de servicio para GitHub:** en una terminal, dentro del proyecto:
   ```bash
   npx firebase-tools login
   npx firebase-tools init hosting:github
   ```
   Elige el repo `blackmouthriver/docusmart-web`. Responde **No** a sobrescribir `firebase.json` y a crear workflows (ya existen). El asistente crea en GitHub el secreto `FIREBASE_SERVICE_ACCOUNT_DOCUSMART_8904E`, que es el que usa el workflow; no hay que renombrar nada.
2. **Secretos de analítica** (opcional): `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_APP_ID` y `VITE_FIREBASE_MEASUREMENT_ID`, en el entorno `produccion` de GitHub.
3. **Dominio:** en Firebase Console → *Hosting → Agregar dominio personalizado* → `docusmart.online` (y luego `www.docusmart.online`, redirigido al principal). Firebase te muestra los registros DNS.
4. **DNS en Hostinger:** en hPanel → *Dominios → docusmart.online → DNS / Nameservers*:
   - Borra los registros `A` y `CNAME` de `@` y `www` que Hostinger crea por defecto (apuntan a su página de estacionamiento).
   - Agrega exactamente los registros que indicó Firebase (un `TXT` de verificación y los `A` para `@`; para `www`, el que indique).
   - La propagación tarda de minutos a 24 h. Firebase emite el certificado HTTPS automáticamente.

**Despliegue manual** (sin esperar al CI):

```bash
npm run build
npx firebase-tools deploy --only hosting
```

**AdMob `app-ads.txt`:** coloca el archivo en `public/app-ads.txt` y quedará en `https://docusmart.online/app-ads.txt`. Luego pon `https://docusmart.online` como sitio web del desarrollador en Play Console.

**App Links (W-18):** `public/.well-known/assetlinks.json` autoriza a `com.docsmart` firmada con el **certificado de la clave de firma de apps de Play** (SHA-256 `0D:90:B5:7C:…:4A:E8:9C`, leído de la app instalada desde Play Store). Si Google cambia la clave de firma, actualizar la huella. El dominio `www` no se declara en la app: redirige y Android no sigue redirecciones al verificar.

**AdSense `ads.txt` (W-90):** la misma línea del editor está en `public/ads.txt` → `https://docusmart.online/ads.txt`. Con ella se verificó la propiedad del sitio en AdSense (método "Fragmento de ads.txt"), sin cargar ningún script de Google antes del consentimiento.
