import { COPY } from "./content";

// Page temporaire et autonome, liée à un post X.
//
// Un route handler plutôt qu'un page.js : la réponse est un document HTML
// complet, le layout racine n'est jamais chargé. Ni Preloader, ni header, ni
// curseur, ni CalEmbed, ni metadata héritée — donc aucune balise og:* ou
// twitter:*, et X affiche le lien en texte brut, sans carte d'aperçu.
//
// Rendue une fois au build et servie telle quelle (force-static).
// Pour retirer la page : supprimer le dossier app/ragebait-syndrome/.
export const dynamic = "force-static";

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Valeurs recopiées à l'identique de app/globals.css : le :root, body,
// .uc-title (titre), .uc-sub (lignes), .btnf + .btnf-blue (bouton), et leurs
// surcharges responsive. Aucune valeur propre à cette page :
// - marges du bloc : .sec + .wrap (clamp(56px,8vh,110px) var(--pad)) ;
// - hauteur pleine fenêtre : 100svh, comme le hero en plein écran ;
// - écart texte → bouton : 26px, celui de .uc-cv sur /work ;
// - titre sans la marge haute de 16px de .uc-title, prévue pour suivre un
//   surtitre absent ici ;
// - bouton pleine largeur sous 760px, comme .foot-cta-pair .btnf.
const CSS = `
:root{
  --paper:#F5F5F5; --ink:#111111; --blue:#1E29FF;
  --muted:rgba(17,17,17,.55);
  --display:'Bricolage Grotesque', system-ui, sans-serif;
  --body:'Roboto', system-ui, -apple-system, sans-serif;
  --mono:'Space Mono', ui-monospace, 'SFMono-Regular', monospace;
  --e:cubic-bezier(.22,1,.36,1);
  --pad:clamp(20px,5vw,60px);
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--paper);color:var(--ink);font-family:var(--body);font-size:clamp(15px,1.05vw,16.5px);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
::selection{background:var(--blue);color:#fff}

main{min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:clamp(56px,8vh,110px) var(--pad)}
h1{font-family:var(--display);font-weight:700;font-size:clamp(2rem,4.6vw,3.6rem);letter-spacing:-.025em;color:var(--ink)}
p{color:var(--muted);margin-top:14px;max-width:560px}
.btnf{display:inline-flex;align-items:center;gap:9px;font-family:var(--mono);font-weight:400;font-size:11px;letter-spacing:.06em;text-transform:uppercase;padding:13px 24px;border-radius:5px;white-space:nowrap;transition:background .35s var(--e),color .35s var(--e),border-color .35s var(--e);margin-top:26px}
.btnf .arr{display:inline-block;transition:transform .3s var(--e)}
.btnf:hover .arr{transform:rotate(45deg)}
.btnf-blue{background:var(--blue);color:#fff;border:1px solid var(--blue)}
.btnf-blue:hover{background:#0f17c2}

@media(max-width:900px){
  p{max-width:none}
}
@media(max-width:760px){
  h1{font-size:clamp(2rem,8vw,3rem);line-height:1.06;letter-spacing:-.02em}
  p{font-size:1rem;line-height:1.6}
  .btnf{width:100%;justify-content:center}
}
@media(hover:none){
  .btnf,.btnf .arr{transition:none;animation:none}
  .btnf:hover .arr{transform:none}
}
`;

// Polices : la même feuille Google Fonts que le layout racine, à l'identique.
// Analytics : snippet HTML documenté de Vercel Web Analytics (file d'attente
// window.va + script), le seul JavaScript de la page.
const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(COPY.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&amp;family=Roboto:wght@100..900&amp;family=Space+Mono:ital,wght@0,400;0,700;1,400&amp;display=swap" rel="stylesheet">
<style>${CSS}</style>
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<main>
<h1>${esc(COPY.title)}</h1>
<p>${esc(COPY.symptoms)}</p>
<p>${esc(COPY.cure)}</p>
<a class="btnf btnf-blue" href="${esc(COPY.followUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(COPY.cta)}</span><span class="arr" aria-hidden="true">↗</span></a>
</main>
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
