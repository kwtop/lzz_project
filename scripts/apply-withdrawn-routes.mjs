// Apply to the staged Pages bundle after compiling the API worker.
// Explicit 410 responses keep stale copies from being served after withdrawal.
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const withdrawn = [
  "/resources/technical-guides/stainless-flange-tea-staining-fremantle",
  "/es/recursos/guias-tecnicas/manchas-en-bridas-inoxidables-fremantle",
  "/resources/ordering/watermark-brass-fittings-sydney",
  "/es/recursos/pedidos/watermark-laton-agua-potable-sidney",
  "/resources/technical-guides/bspt-npt-irrigation-adapter-mildura",
  "/es/recursos/guias-tecnicas/adaptador-riego-bspt-npt-mildura",
  "/resources/ordering/display-housing-freight-inspection-melbourne",
  "/es/recursos/pedidos/inspeccion-transporte-carcasa-pantalla-melbourne",
  "/resources/ordering/spare-stepped-shafts-kalgoorlie",
  "/es/recursos/pedidos/ejes-escalonados-repuesto-kalgoorlie"
];
const routesFile = path.join(root, '_routes.json');
const workerFile = path.join(root, '_worker.js/index.js');
const routes = JSON.parse(fs.readFileSync(routesFile, 'utf8'));
const worker = fs.readFileSync(workerFile, 'utf8');
const marker = 'pages_template_worker_default as default';
if (!worker.includes(marker)) throw Error('Expected unmodified API worker');
const wrapper = `
const withdrawnPaths = new Set(${JSON.stringify(withdrawn)});
const siteWorker = {
  fetch(request, env, context) {
    const path = new URL(request.url).pathname.replace(/\\/$/, '');
    if (withdrawnPaths.has(path)) {
      return new Response(request.method === 'HEAD' ? null : 'Gone', {
        status: 410,
        headers: {'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex'}
      });
    }
    return pages_template_worker_default.fetch(request, env, context);
  }
};
export default siteWorker;
`;
routes.include = [...new Set([...routes.include, ...withdrawn.flatMap(p => [p, p + '/'])])];
fs.writeFileSync(workerFile, worker.replace(marker, '') + wrapper);
fs.writeFileSync(routesFile, JSON.stringify(routes) + '\n');
