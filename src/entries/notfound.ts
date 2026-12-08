// Página 404 (W-167): primero se elige el idioma y después se carga lo común de las páginas de texto
// (tema, aviso de cookies, asistente), que lee document.documentElement.lang.
// Primero: en los dominios de Firebase la página salta a docusmart.online (W-173).
import '../shared/platform/ownDomain'
import '../shared/platform/trustedTypes'
import '../shared/platform/cspReports'
import './notfoundLang'
import './privacy'
