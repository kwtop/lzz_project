import fs from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';
import {createHash} from 'node:crypto';

const root = process.argv[2] || 'dist';
const site = 'https://www.lzz-cnc.com';
const online = process.argv.includes('--online');
const read = route => fs.readFileSync(path.join(root,route.slice(1),'index.html'),'utf8');
const map = JSON.parse(fs.readFileSync('src/data/spanishRelease.json','utf8')).routes;
const digest = values => createHash('sha256').update(JSON.stringify(values)).digest('hex');
const errors = [];
const verify = (route, condition, problem) => {if (!condition) errors.push(route+' '+problem);};
const loadPage = html => load(html,{scriptingEnabled:false});
const translations = JSON.parse(fs.readFileSync('src/data/es/translated-pages.json','utf8'));
const publications = new Map(JSON.parse(fs.readFileSync('src/data/es/publications.json','utf8')).map(article=>[article.en,article]));
// Compare the full precision. In Spanish, 0,005 mm is five microns,
// while the English thousands separator in 1,500 m² belongs to an integer.
function figuresInText(text, locale) {
 const localized = locale === 'es'
  ? text.replace(/(?<=\d)\u202f(?=\d{3}\b)/g,'').replace(/(?<=\d),(?=\d)/g,'.')
  : text.replace(/(?<=\d),(?=\d{3}\b)/g,'');
 return (localized.match(/\d+(?:[.,]\d+)*/g)||[]).sort().join('|');
}

function verifyManuscript(a,b,en,es,article) {
 const container='.published-body';
 const rows='h2,h3,h4,p,li,th,td';
 const lines = page => page(container).find(rows).toArray();
 const original=lines(a), translated=lines(b);
 verify(es,b('.published-guide').attr('data-article-source')===article.sourceId,'incorrect article ID');
 verify(es,b('main h1').text()===article.title && b('title').text()===article.seoTitle+' | LZZ Precision','incorrect article title');
 verify(es,b('.published-hero img').attr('alt')===article.alt && b('.published-hero figcaption').text()===article.caption,'incorrect localized cover');
 verify(es,b('meta[name="description"]').attr('content')===article.lead,'incorrect article summary');
 const entry=schema(b).filter(x=>x['@type']==='Article');
 verify(es,entry.length===1 && entry[0].headline===article.title && entry[0].inLanguage==='es' && entry[0].url===site+es,'incorrect article schema');
 verify(es,original.length>0 && original.length===translated.length,'missing or extra blocks');

 original.forEach((node,i)=>{
  const target=translated[i];
  if(!target) return;
  const from=a(node).text(),to=b(target).text();
  verify(es,node.name===target.name && !!to.trim(),'unexpected block '+i);
  verify(es,figuresInText(from,'en')===figuresInText(to,'es'),'changed figures in block '+i);
  verify(es,from.length<90 || from!==to,'untranslated block '+i);
 });
 const links = page => page(container+' a[href]').toArray().map(el=>{
  const route=page===a?en:es;
  const url=new URL(page(el).attr('href'),site+route);
  if(url.origin===site && url.pathname===(page===a?'/quote/':'/es/cotizacion/')){
   const expected=new URLSearchParams({part:page('main h1').text().trim(),source:route});
   verify(route,url.searchParams.toString()===expected.toString(),'incorrect inline inquiry context');
   verify(route,url.href===new URL(page('.rs-next a.rd-button').attr('href'),site+route).href,'inline and closing inquiry links differ');
   // Compare translated destinations only after checking every localized parameter.
   url.searchParams.set('source',en);
   url.searchParams.set('part',a('main h1').text().trim());
  }
  if(url.origin===site && pairs.has(url.pathname)) url.pathname=pairs.get(url.pathname);
  return url.href;
 });
 verify(es,digest(links(a))===digest(links(b)),'article link targets changed');
 const headings=b(container+' h2').toArray();
 const index=b('.rs-reading-nav a').toArray();
 verify(es,index.length===headings.length && index.every((el,i)=>b(el).attr('href')==='#'+b(headings[i]).attr('id') && b(el).text()===b(headings[i]).text()),'reading index differs from headings');
}
function verifyRestoredGuide(a,b,en,es) {
 const prose = page => page('.rs-guide-body [data-source-chapter] .rs-prose-content').find('p,li,th,td').toArray();
 const headings = page => page('.rs-guide-body [data-source-chapter]').find('h2,h3,h4,h5,h6').toArray();
 const figures = page => page('.rs-guide-body figure img').toArray().map(el=>page(el).attr('src'));
 const references = page => page('.rs-guide-body .rs-prose-content a[href]').toArray().map(el=>{
  const url=new URL(page(el).attr('href'),site+en);
  if (url.origin===site && pairs.has(url.pathname)) url.pathname=pairs.get(url.pathname);
  return url.href;
 });

 verify(es,b('.rs-guide-body[data-guide-manuscript]').length===1,'Spanish full manuscript missing');
 const original=prose(a), translated=prose(b);
 verify(es,original.length>0 && original.length===translated.length,'incomplete full manuscript prose');
 original.forEach((node,i)=>{
  const target=translated[i];
  if (!target) return;
  verify(es,node.name===target.name && !!b(target).text().trim(),'incorrect restored block '+i);
  verify(es,figuresInText(a(node).text(),'en')===figuresInText(b(target).text(),'es'),'changed figures in restored block '+i);
 });
 const before=headings(a), after=headings(b);
 verify(es,digest(before.map(el=>[el.name,a(el).attr('id')]))===digest(after.map(el=>[el.name,b(el).attr('id')])),'full manuscript headings or anchors differ');
 verify(es,digest(figures(a))===digest(figures(b)),'full manuscript images differ');
 verify(es,digest(references(a))===digest(references(b)),'full manuscript link targets differ');
}
const mobileLabels = $ => $('main td[data-label]').map((_,el)=>$(el).attr('data-label')).get();
const elements = 'main h1, main h2, main h3, main h4, main section, main figure, main table, main tr, main td, main th, main details, main img, main source, main video, main form, main [download]';
function landmarks($) {
 return $(elements).toArray().map(el => {
  const {name} = el;
  const attributes = ['id','src','srcset','poster','class','role','type','name'];
  return [name,...attributes.map(key=>$(el).attr(key) || '')];
 });
}
const schema = $ => $('script[type="application/ld+json"]').toArray().flatMap(el => {
 const data=JSON.parse($(el).text());
 return data['@graph'] || [data];
});
const localPath = (url, base) => {
 const target = new URL(url,site+base);
 return target.origin===site ? target : null;
};
function staticFingerprint($) {
 const actions=$('main a[data-analytics-type="quote_click"],main a[data-analytics-type="download_click"]').map((_,el)=>$(el).attr('href')).get();
 return digest([landmarks($),mobileLabels($),actions,$('main h1,main h2, main h3, main p, main td, main th, title').map((_,el)=>$(el).text().replace(/\s+/g,' ').trim()).get(),schema($)]);
}
function normalizeCloudflare($) {
 $('.__cf_email__[data-cfemail]').each((_, el) => {
  const data = $(el).attr('data-cfemail');
  if (!data || data.length % 2 !== 0) return;
  const key = Number.parseInt(data.slice(0,2),16);
  const parts = data.slice(2).match(/../g) || [];
  $(el).replaceWith('<span>'+parts.map(part=>String.fromCharCode(Number.parseInt(part,16)^key)).join('')+'</span>');
 });
 $('main form iframe').remove();
}
const stats = {pairs:0, sections:0, images:0, tables:0, cases:0, guideArticles:0, links:0, onlinePairs:0};
const pairs = new Map(map.map(es => [new URL(loadPage(read(es))('link[hreflang=en]').attr('href')).pathname, es]));
const redirects = new Map(fs.readFileSync(path.join(root,'_redirects'),'utf8').split(/\r?\n/).filter(line=>line && !line.startsWith('#')).map(line=>line.trim().split(/\s+/).slice(0,2)));
const frag = (url, cache) => {
 const route = url.pathname.endsWith('/') ? url.pathname : url.pathname+'/';
 if (!cache.has(route)) cache.set(route,loadPage(read(route)));
 const id=decodeURIComponent(url.hash.slice(1));
 return cache.get(route)('[id]').toArray().some(node=>node.attribs.id===id);
};
const cache = new Map();
async function verifyPair([en,es]) {
 const a = loadPage(read(en)), b = loadPage(read(es));
 verify(es,b('[data-english-resource-articles]').length===0,'English-only article listing in Spanish');
 a('[data-english-resource-articles] li').each((_,item)=>{
  if(!pairs.has(a(item).find('a').attr('href'))) a(item).remove();
 });
 if(!a('[data-english-resource-articles] li').length) a('[data-english-resource-articles]').remove();
 b('main svg title').each((_, node) => {
  const label = b(node).text().trim();
  verify(es,Boolean(label) && label !== b('head > title').text().trim(),'technical diagram lost its own accessible name');
 });
 if(publications.has(en)) verifyManuscript(a,b,en,es,publications.get(en));
 if(/^\/resources\/(?:technical-guides|ordering)\/[^/]+\/$/.test(en)){
  for(const [page,route,destination] of [[a,en,'/quote/'],[b,es,'/es/cotizacion/']]){
   const button=page('.rs-next a.rd-button');
   const url=new URL(button.attr('href')||'',site+route);
   const topic=url.searchParams.get('part')?.trim();
   verify(route,button.length===1 && url.origin===site && url.pathname===destination &&
    url.searchParams.get('source')===route && !!topic,'missing or misdirected closing inquiry');
   if(publications.has(en)) verify(route,topic===page('main h1').text().trim(),'incorrect article topic in closing inquiry');
  }
 }
 stats.pairs++;
 stats.sections += a('main section').length;
 stats.images += a('main img').length;
 stats.tables += a('main table').length;
 stats.cases += Number(en.includes('/machining-examples/') && en !== '/machined-parts/machining-examples/');
 stats.guideArticles += Number(/^\/resources\/(?:technical-guides|ordering)\/[^/]+\/$/.test(en));
 const hasManuscript = a('main .rs-guide-body[data-guide-manuscript]').length === 1;
 const sourceLayout = hasManuscript ? loadPage(a.html()) : a;
 const targetLayout = hasManuscript ? loadPage(b.html()) : b;
 if (hasManuscript) {
  verifyRestoredGuide(a,b,en,es);
  for (const page of [sourceLayout,targetLayout]) page('main .rs-guide-body, main .rs-reading-nav').remove();
 }
 const aLandmarks=landmarks(sourceLayout), bLandmarks=landmarks(targetLayout);
 const normalize = list => list.map(row=>{
  // The locale-aware quote uses the same inputs and English assets; one CSS
  // class on the Spanish form shell controls text expansion.
  if(en==='/quote/') return [row[0],row[1],row[2],row[3],row[4],row[6],row[7],row[8]];
  return row;
 });
 verify(es,digest(normalize(aLandmarks))===digest(normalize(bLandmarks)),
  'different markup: '+(aLandmarks.findIndex((x,i)=>JSON.stringify(x)!==JSON.stringify(bLandmarks[i])))+' '+aLandmarks.length+'/'+bLandmarks.length);
 verify(es,b('html').attr('lang')==='es' && b('link[rel=canonical]').attr('href')===site+es,'invalid canonical/language');
 verify(es,b('link[hreflang=es]').attr('href')===site+es && b('link[hreflang=en]').attr('href')===site+en && b('link[hreflang=x-default]').attr('href')===site+en,'invalid hreflang');
 verify(en,a('link[hreflang=es]').attr('href')===site+es,'missing reverse hreflang');
 verify(es,b('.lzz-language-switch').attr('href')===en && a('.lzz-language-switch').attr('href')===es,'broken language selector');
 for(const page of [a,b]){
  const toggle=page('.lzz-language-switch');
  verify(page===a?en:es,toggle.attr('aria-label')?.startsWith(toggle.text().trim()),'language selector label must start with its visible text');
 }
 verify(es,b('main h1').length===1 && Boolean(b('meta[name=description]').attr('content')),'missing page content or metadata');
 if (en === '/') {
  const viewer = b('script[src*="/_astro/SiteInteractions."]').attr('src');
  verify(es,b('[data-media-zoom]').text().trim()==='Ampliar imagen','incorrect image viewer label before opening');
  const script = viewer ? fs.readFileSync(path.join(root,viewer.slice(1)),'utf8') : '';
  verify(es,script.includes('Ampliar imagen') && script.includes('Ajustar imagen') && script.includes('Estás sin conexión'),
   'missing Spanish image viewer or connection text');
  verify(es,!script.includes('Zoom in') && !script.includes('Fit image'),'English image viewer labels after interaction');
 }
 const expectedLabels = mobileLabels(sourceLayout).map(label => {
  const key = label.replaceAll('&','&amp;');
  return Object.hasOwn(translations,key) ? load(translations[key],null,false).text() : label;
 });
 verify(es,digest(expectedLabels)===digest(mobileLabels(targetLayout)),'incorrect mobile table labels');
 verify(es,digest(schema(a).map(x=>x['@type']))===digest(schema(b).map(x=>x['@type'])),'schema types differ');
 verify(es,schema(b).filter(x=>x['@type']==='WebPage').every(x=>x.url===site+es && x.inLanguage==='es'),'wrong schema language or URL');
 const interactive = 'main a:not([download]), main input, main select, main button, main dialog, main astro-island';
 verify(es,sourceLayout(interactive).length===targetLayout(interactive).length,
  'different control count '+sourceLayout(interactive).length+'/'+targetLayout(interactive).length);
 for (const el of b('main a[href]').toArray()) {
  let url;
  try {url=localPath(b(el).attr('href'),es);} catch {continue;}
  if (!url || /\.(\w{2,6})\/?$/.test(url.pathname)) continue;
  stats.links++;
  const to=redirects.get(url.pathname);
  const p=path.join(root,(to ? new URL(to,site).pathname : url.pathname).slice(1),'index.html');
  verify(es,fs.existsSync(p),'missing internal link '+url.pathname);
  if (url.hash && url.pathname.startsWith('/es/') && fs.existsSync(p)) verify(es,frag(url,cache),'missing fragment '+url.pathname+url.hash);
  verify(es,!pairs.has(url.pathname),'English link in Spanish body '+url.pathname);
 }
 if(online){
  const results=await Promise.all([en,es].map(async route=>{
   const response=await fetch(site+route,{signal:AbortSignal.timeout(20000)});
   verify(route,response.ok && response.url===site+route,'HTTP '+response.status+' '+response.url);
   verify(route,!/noindex/i.test(response.headers.get('x-robots-tag')||''),'unexpected noindex');
   const $=loadPage(await response.text());
   normalizeCloudflare($);
   return $;
  }));
  results.forEach(($,i) => {
   const local=i===0?a:b, route=i===0?en:es;
   verify(route,staticFingerprint($)===staticFingerprint(local),'live content differs from candidate');
  });
  stats.onlinePairs++;
 }
}
const entries=[...pairs];
await Promise.all(Array.from({length:online?8:1},async()=>{
 for(;;){
  const row=entries.shift();if(!row)return;
  try {await verifyPair(row);} catch(error) {errors.push(row[1]+' '+error.message);}
 }
}));
if(stats.pairs!==map.length)errors.push('Incomplete pairs: '+stats.pairs+'/'+map.length);
console.log(JSON.stringify({stats,errors},null,2));
if(errors.length)process.exitCode=1;
