// Lien temporaire d'un post X : arcain.design/ragebait-syndrome renvoie vers
// la page de suivi du compte X.
//
// Pas de redirection HTTP (307/308) : en préparant l'aperçu du post, X
// suivrait la redirection et pourrait afficher une carte de x.com. Ici le
// robot de X reçoit un document sans aucune balise og:* ni twitter:*, et
// n'exécute pas le script : le lien reste en texte brut. Le visiteur, lui,
// est renvoyé aussitôt par location.replace, qui ne laisse pas cette page
// dans l'historique (le bouton retour ne boucle pas).
//
// Un route handler plutôt qu'un page.js : le layout racine n'est jamais
// chargé. Rendu une fois au build et servi tel quel (force-static).
// Pour retirer le lien : supprimer le dossier app/ragebait-syndrome/.
export const dynamic = "force-static";

const TITLE = "The Ragebait Syndrome";
const FOLLOW_URL = "https://x.com/intent/follow?screen_name=jimmyalps";
// Seul texte visible, et seulement si JavaScript est désactivé.
const FALLBACK_LABEL = "Take the cure";

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Chaîne JS sûre dans un <script> : JSON, avec « < » neutralisé.
const js = (s) => JSON.stringify(s).replace(/</g, "\\u003c");

// Fond #F5F5F5 (--paper du site) pour éviter un flash blanc avant le départ.
const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(TITLE)}</title>
<style>html{background:#F5F5F5}</style>
<script>location.replace(${js(FOLLOW_URL)});</script>
</head>
<body>
<noscript><a href="${esc(FOLLOW_URL)}">${esc(FALLBACK_LABEL)}</a></noscript>
</body>
</html>
`;

export function GET() {
  return new Response(HTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
