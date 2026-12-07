import {readdir,readFile,unlink} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dist=fileURLToPath(new URL('../dist/',import.meta.url));
const previews=new Set([
 'content-layout-demo-20261010','design-comparison-20261010','design-previews',
 'homepage-directions-20261012','image-audit-20261012','link-rhythm-20261012',
 'preview','visual-directions-20261014',
]);
// Retain documentary originals in the mixed folders listed separately below.
const generatedFolders=new Set([
 'about-redesign-20261014','background-integration-20261017','brand-photography-20261018',
 'capabilities-section-20261014','capability-directory-20261014','capability-heroes-20261018',
 'case-stories-20261014','cases-index','cases-reading-20261014','collection-covers','constitution-rebuild-20261015',
 'content-guides','content-image-completion-20261018','editorial','editorial-rebuild-20261015',
 'equipment-backgrounds-20261030','evidence-media-fit-20261018','factory-reading-20261014',
 'factory-refined','factory-section-20261014','factory-unified-20261015','four-stage-rebuild-20261017',
 'full-image-layout-review-20261018','gallery','home-fullscreen-20261018','home-hero-20261017',
 'image-audit','image-content-20261018-r2','image-led-20261015','image-refresh-20261017',
 'impeller-machining-20261030','info','inner-fullscreen-20261018','penta-interiors-20261017',
 'penta-next-20261017','penta-rollout-20261017','procurement-layout-20261015','product-photography-20261018',
 'product-reading-20261014','product-review','product-studio','products-editorial-20261014',
 'reading-comfort-20261017','reading-polish-20261015','redesign-20261015','resources',
 'resources-reading-20261014','services-reading-20261014','site-polish-20261016',
 'turn-mill-inspection-20261030','turning-reading-20261014','two-stage-inspection-20261030',
 'visual-image-alignment-20261017',
]);
const standalone=new Set([
 'aluminum-batch-retouched-v2','aluminum-detail','brass-copper-detail-v3','brass-plugs-retouched-v2',
 'brass-threaded-plugs-retouched-v1','cnc-five-axis','cnc-milling','cnc-turning',
 'company-parts-retouched-v2','engine-cover-retouched-v2',
 'home-featured-impeller-cutout','indexing-plunger-retouched-v2','inspection-illustration-v1',
 'machining-features-v3','machining-hero-mobile','machining-hero-v2','material-family-editorial-illustrative-v1',
 'packaging-illustration-v1','plastic-detail-v3','polymer-shafts-retouched-v1','precision-hero',
 'process-route-illustration','project-detail-v4','prototype-batch-editorial-r3','stainless-detail-v3',
 'steel-control-retouched-v2','workshop-retouched-v2',
]);
const mixedFolders={
 'company-visit-20261030':new Set(['customer-at-machine']),
 'product-sources-20261015':new Set(['p29-framed']),
 'site-image-polish-20261018':new Set([
  'casting-machining','copper-turning','small-batch-planning','quotation-comparison',
  'critical-feature-review','process-selection','sample-definition',
 ]),
};

function isRetired(file){
 const [root,folder,...rest]=file.split('/');
 if(previews.has(root))return true;
 if(root!=='media')return false;
 if(rest.length&&generatedFolders.has(folder))return true;
 const stem=path.posix.basename(file).replace(/\.(?:json|jpe?g|png|webp|avif|svg)$/i,'')
  .replace(/\.(?:jpe?g|png|webp|avif|svg)$/i,'').replace(/(?:-\d+)+$/,'');
 if(rest.length&&mixedFolders[folder]?.has(stem))return true;
 if(rest.length&&folder!=='responsive')return false;
 return standalone.has(stem)||/-ai-v\d+$/.test(stem)||/^catalog-\d+-(?:cutout|retouched|studio)-v\d+$/.test(stem);
}

const files=(await readdir(dist,{recursive:true,withFileTypes:true}))
 .filter(item=>item.isFile())
 .map(item=>path.relative(dist,path.join(item.parentPath,item.name)).split(path.sep).join('/'));
const violations=[];
for(const file of files){
 if(isRetired(file)||!file.endsWith('.html'))continue;
 const html=await readFile(path.join(dist,file),'utf8');
 const referenced=new Set([...html.matchAll(/\/(?:media\/[a-z0-9_./-]+|(?:design-previews|design-comparison-20261010|content-layout-demo-20261010|homepage-directions-20261012|visual-directions-20261014|image-audit-20261012|link-rhythm-20261012|preview)\/[a-z0-9_./-]*)/gi)]
  .map(([pathname])=>pathname.slice(1)).filter(isRetired));
 if(referenced.size)violations.push(file+': '+[...referenced].join(', '));
}
if(violations.length)throw new Error('Retired media or previews still referenced by public HTML:\n'+violations.join('\n'));

const retired=files.filter(isRetired);
await Promise.all(retired.map(file=>unlink(path.join(dist,file))));
console.log(JSON.stringify({retiredMedia:retired.filter(file=>file.startsWith('media/')).length,
 archivedPreviewFiles:retired.filter(file=>!file.startsWith('media/')).length}));
