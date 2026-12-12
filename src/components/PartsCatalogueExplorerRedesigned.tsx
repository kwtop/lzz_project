import {gallerySpanish} from '../lib/gallerySpanish';
import {useBuyerLanguageLink} from '../lib/useBuyerLanguageLink';
import {alternativeScore,anodizingSearch,bilingualTerms,catalogueIndex,partRelevance,relatedShape,relevance,searchTerms} from '../lib/catalogueSearch';
import {contactAttributes} from "../lib/contactTracking";
import {useEffect,useId,useMemo,useRef,useState} from 'react';
export type CatalogueCard={id?:string;slug:string;href?:string;title:string;alt:string;src:string;srcset?:string;width:number;height:number;feature:string;search:string;filters:string[];forms:string[];origin?:string;background?:'transparent';quality?:'low-resolution';material?:{label:string;value:string}};
type ReferenceGallery=Pick<CatalogueCard,'slug'|'title'|'alt'|'src'|'width'|'height'|'feature'|'search'>&{href:string};
type Option={key:string;label:string};
type Facet={label:string;options:Option[]};
const batchSize=8;
const keys=['process','material','order'];
function filterQuery(q:string,form:string,values:string[]) {
 const params=new URLSearchParams();
 if(q)params.set('q',q);
 if(form)params.set('form',form);
 values.forEach((v,i)=>{if(v)params.set(keys[i],v);});
 return params;
}
type Hit=Pick<CatalogueCard,'slug'|'title'|'alt'|'src'|'width'|'height'|'feature'> & Partial<CatalogueCard>;


export default function PartsCatalogueExplorer({cards,referenceGalleries,forms,facets,locale='en'}:{cards:CatalogueCard[];referenceGalleries:ReferenceGallery[];forms:Option[];facets:Facet[];locale?:'en'|'es'}){
 const es=locale==='es';
 const t=(label:keyof typeof gallerySpanish)=>es?gallerySpanish[label]:label;
 const id=useId(),search=useRef<HTMLInputElement>(null),filterToggle=useRef<HTMLButtonElement>(null);
 const [query,setQuery]=useState(''),[form,setForm]=useState(''),[values,setValues]=useState(['','','']);
 const [detailLimit,setDetailLimit]=useState(batchSize);
 useEffect(()=>setDetailLimit(batchSize),[query,form,values]);
 const [expanded,setExpanded]=useState(false),[ready,setReady]=useState(false),[notice,setNotice]=useState('');
 useEffect(()=>{
  function restore(){
   const p=new URLSearchParams(location.search),selected=p.get('form')||'',rawQuery=p.get('q')||'';
   const validForm=selected==='reference-galleries'||forms.some(f=>f.key===selected)?selected:'';
   const validValues=facets.map((f,i)=>{const v=p.get(keys[i])||(i===2?p.get('order type'):null);return f.options.some(o=>o.key===v)?v!:'';});
   const invalid=Boolean(selected&&!validForm)||facets.some((_,i)=>Boolean(p.get(keys[i])&&!validValues[i]));
   setForm(validForm);setQuery(rawQuery.slice(0,160));setValues(validValues);setReady(true);
   setNotice(invalid?t('A filter in this link is unavailable. The remaining filters still apply.'):rawQuery.length>160?t('The search was shortened to 160 characters.'):'');
  }
  restore();window.addEventListener('popstate',restore);
  return()=>window.removeEventListener('popstate',restore);
 },[forms,facets]);
 const changed=Boolean(form||query||values.some(Boolean)),activeCount=values.filter(Boolean).length;
 useBuyerLanguageLink(filterQuery(query,form,values).toString(),ready);
 const indexed=useMemo(()=>[...cards,...referenceGalleries].map(card=>({
   card, fields:catalogueIndex(card).map(bilingualTerms)
 })),[cards,referenceGalleries]);
 const terms=useMemo(()=>bilingualTerms(searchTerms(query)),[query]);
 const shape=relatedShape(terms);
 const matches=indexed.filter(({card})=>{
  if(!('filters' in card))return (!form||form==='reference-galleries')&&!activeCount;
  return (!form||card.forms.includes(form))&&values.every(v=>!v||card.filters.includes(v));
 }).map(({card,fields})=>({card,score:'filters' in card ? partRelevance(fields,terms) : relevance(fields,terms),
   related:'filters' in card?alternativeScore(fields,terms,shape,card.forms):-1
 }));
 const ranked=matches.filter(m=>m.score>=0).sort((a,b)=>b.score-a.score);
 const shown=ranked.filter(m=>'filters' in m.card);
 const galleries=ranked.filter(m=>!('filters' in m.card)).map(m=>m.card);
 const results=changed?ranked:shown;
 const related=matches.filter(m=>m.score<0&&m.related>0).sort((a,b)=>b.related-a.related).slice(0,3);
 const finish=anodizingSearch(terms);
 const housing=terms.includes('housing')||terms.includes('enclosure');
 const alloy=terms.includes('6061')||terms.includes('7075');
 const partCount=es?shown.length+(shown.length===1?' pieza':' piezas'):shown.length+(shown.length===1?' part example':' part examples');
 const collectionCount=es?galleries.length+(galleries.length===1?' colección':' colecciones'):galleries.length+(galleries.length===1?' matching collection':' matching collections');
 const resultCount=!changed?partCount:[shown.length?partCount:'',galleries.length?collectionCount:''].filter(Boolean).join(' · ')||
    (es?'Sin coincidencias exactas':'No exact matches');
 const contextLinks=finish||alloy||housing;
 const more=Math.min(batchSize,results.length-detailLimit);
 function revealNext(){
  const next=detailLimit;
  setDetailLimit(limit=>limit+batchSize);
  requestAnimationFrame(()=>{
   const card=document.getElementById(id+'-parts')?.querySelectorAll<HTMLElement>('.px-card')[next];
   if(card){card.focus({preventScroll:true});card.scrollIntoView({block:'start',behavior:'instant'});}
  });
 }
 const visibleGroups=galleries.map(g=>g.slug).join(',');
 useEffect(()=>{
  if(!ready)return;
  const archive=document.getElementById('additional-part-forms');
  if(!archive)return;
  const ids=visibleGroups.split(',');
  archive.hidden=!visibleGroups;
  for(const group of archive.querySelectorAll<HTMLElement>('.pd-archive-group')){
    group.hidden=!ids.includes(group.id);
  }
  const heading=archive.querySelector('h2');
  if(heading)heading.hidden=changed;
 },[visibleGroups,changed,ready]);
 function save(q:string,f:string,v:string[],replace=false){
  const u=new URL(location.href);['q','form',...keys,'order type'].forEach(k=>u.searchParams.delete(k));
  filterQuery(q,f,v).forEach((value,key)=>u.searchParams.set(key,value));
  const next=u.pathname+u.search+u.hash;
  try {replace?history.replaceState(null,'',next):history.pushState(null,'',next);setNotice('');}
  catch {setNotice(t('Filters apply on this page. Your browser could not update the link.'));}
 }
 function changeForm(f:string){const v=f==='reference-galleries'?['','','']:values;setForm(f);setValues(v);save(query,f,v);}
 function changeQuery(q:string){setQuery(q);save(q,form,values,true);}
 function changeFacet(i:number,value:string){const v=values.map((x,j)=>j===i?value:x),f=form==='reference-galleries'?'':form;setValues(v);setForm(f);save(query,f,v);}
 function reset(){setQuery('');setForm('');setValues(['','','']);save('','',['','','']);search.current?.focus({preventScroll:true});}
 function clearSearch(){changeQuery('');search.current?.focus();}
 function renderCard(card:Hit,index:number) {
  const path=card.href||'/machined-parts/gallery/'+card.slug+'/';
  const href=values[1]&&card.filters?.includes(values[1])?path+'?material='+encodeURIComponent(values[1]):path;
  const reference=card.id==='P14'?t('Assembly context'):card.id==='P15'||card.id==='P16'?t('CAD reference'):null;
  return <a className="px-card" key={card.slug} data-deferred={ready&&index>=detailLimit||undefined} data-filtered={changed||undefined} data-collection={card.href?.startsWith('#')||undefined} data-has-feature={Boolean(card.feature)} href={href}><div className="px-image" data-image-origin={card.origin} data-image-background={card.background} data-image-quality={card.quality}><img src={card.src} srcSet={card.srcset} sizes="(max-width:767px) 46vw, (max-width:1099px) 44vw, 288px" width={card.width} height={card.height} alt={card.alt} loading={index<4?'eager':'lazy'} decoding="async"/>{reference&&<span className="px-media-note">{reference}</span>}</div><div className="px-card-copy"><h3>{card.title}</h3>{card.href?.startsWith('#')&&<span className="px-collection-link">{es?'Ver colección':'View collection'} →</span>}{card.material?<p className="px-material"><span>{card.material.label}:</span> {card.material.value}</p>:'filters' in card&&<p className="px-material"><span>Material:</span> {es?'Según el plano':'To your drawing'}</p>}{card.feature&&<p>{card.feature}</p>}{['cad-reference','assembly-reference','design-reference'].includes(card.origin||'')&&<p className="px-origin">{card.origin==='cad-reference'?t('CAD reference'):card.origin==='assembly-reference'?t('Assembly context'):t('Design reference')}</p>}{card.origin==='original-subject-background'&&<p className="px-origin">{t('Source subject')}</p>}{card.quality==='low-resolution'&&<p className="px-origin">{t('Low-resolution source · detailed photograph needed.')}</p>}</div></a>;
 }
 return <div className="px-browser">
  <div className="px-tools" aria-busy={!ready}>
   <label className="px-search"><span>{t('Search parts')}</span><span className="px-query-field"><input ref={search} type="search" value={query} disabled={!ready} maxLength={160} autoComplete="off" onChange={e=>changeQuery(e.target.value)} placeholder={t('Part, feature or material')}/>{query&&<button className="px-clear-search" type="button" aria-label={t('Clear part search')} onClick={clearSearch}>×</button>}</span></label>
   <label className="px-form-select"><span>{t('Part form')}</span><select aria-label={t('Part form')} value={form} disabled={!ready} onChange={e=>changeForm(e.target.value)}><option value="">{t('All forms')}</option>{forms.map(f=><option key={f.key} value={f.key}>{f.label}</option>)}<option value="reference-galleries">{t('Part collections')}</option></select></label>
   <button ref={filterToggle} className="px-filter-toggle" type="button" disabled={!ready} aria-expanded={expanded} aria-controls={id} onClick={()=>setExpanded(!expanded)}>{expanded?t('Close filters'):t('More filters')}{activeCount>0&&!expanded?' ('+activeCount+')':''}<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d={expanded?'M4 10h12':'M4 10h12M10 4v12'} fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></button>
  </div>
  {!ready&&<p className="site-state-note px-loading-state" role="status">{t('Loading search and filters… All parts are available below.')}</p>}
  <div className={'px-facets'+(expanded?' px-facets-open':'')} id={id} hidden={!expanded}>{facets.map((facet,i)=><label key={facet.label}><span>{i===1?t('Material option'):facet.label}</span><select aria-label={i===1?t('Material option'):facet.label} value={values[i]} disabled={!ready} onChange={e=>changeFacet(i,e.target.value)}><option value="">{[t('All processes'),t('All material options'),t('Any order type')][i]}</option>{facet.options.map(o=><option key={o.key} value={o.key}>{o.label}</option>)}</select></label>)}</div>
  {(form||activeCount>0)&&<div className="px-active-filters" aria-label={t('Active filters')}>
   {form&&<button type="button" aria-label={t('Remove part form filter')} onClick={()=>{changeForm('');requestAnimationFrame(()=>filterToggle.current?.focus());}}><span>{form==='reference-galleries'?t('Part collections'):forms.find(f=>f.key===form)?.label}</span><span aria-hidden="true">×</span></button>}
   {values.map((value,i)=>value?<button type="button" key={keys[i]} aria-label={es?'Quitar el filtro «'+facets[i].label+'»':'Remove '+facets[i].label.toLowerCase()+' filter'} onClick={()=>{changeFacet(i,'');requestAnimationFrame(()=>filterToggle.current?.focus());}}><span>{facets[i].label}: {facets[i].options.find(o=>o.key===value)?.label}</span><span aria-hidden="true">×</span></button>:null)}
  </div>}
  {notice&&<p className="site-state-note" role="status">{notice}</p>}
  <div className="px-results"><p role="status" aria-live="polite" aria-atomic="true">{resultCount}
   {related.length>0&&<span> · {related.length} {es?(related.length===1?'referencia similar':'referencias similares'):(related.length===1?'related part':'related parts')}</span>}
  </p>
  {changed&&<button type="button" onClick={reset}>{t('Reset filters')}</button>}
  {(results.length+related.length)>1&&<label className="px-show-details view-detail-toggle">
   <input type="checkbox" aria-controls={id+'-matches'}/>
   {t('Show part details')}
  </label>}
  </div>
  <h2 className="sr-only">{t('Part examples')}</h2>
  <div className="px-match-columns" id={id+'-matches'} data-split={results.length===1&&related.length>0||undefined}>
  <div className="px-grid" id={id+'-parts'} data-count={results.length}>
   {results.length===1&&related.length>0&&<h3 className="px-matched-title">{es?'Ejemplo coincidente':'Matching example'}</h3>}
   {results.map(({card},index)=>renderCard(card,index))}
  </div>
  {ready&&more>0&&<div className="px-more">
   <button type="button" onClick={revealNext} aria-controls={id+'-parts'}>
    {es?'Ver '+more+' más':'Show '+more+' more'} <span>({detailLimit}/{results.length})</span>
   </button>
  </div>}
  {related.length>0&&<section className="px-alternatives">
   <h3 className="px-related-title">{finish?(es?'Piezas de aluminio · acabado y color por confirmar':'Aluminum examples · finish and color to be confirmed'):(es?'Formas similares · grado del material por confirmar':'Similar shapes · material grade to be confirmed')}</h3>
   <div className="px-grid">{related.map(({card},index)=>renderCard(card,index))}</div>
  </section>}
  </div>
  {contextLinks&&<nav className="px-guidance" aria-label={es?'Guías para tu búsqueda':'Guides for this search'}>
   {housing&&<a href={es?'/es/piezas/ejemplos-de-mecanizado/fresado-de-cavidades-en-carcasa/':'/machined-parts/machining-examples/milling-a-pocketed-enclosure-form/'}>{es?'Ver el fresado de una carcasa':'See a housing being milled'}</a>}
   {housing&&<a href={es?'/es/recursos/guias-tecnicas/disenar-carcasas-de-aluminio/':'/resources/technical-guides/designing-aluminum-enclosures-for-cnc-machining/'}>{es?'Diseño de carcasas':'Enclosure design'}</a>}
   {alloy&&<a href={es?'/es/recursos/guias-tecnicas/aluminio-6061-o-7075/':'/resources/technical-guides/6061-vs-7075-cnc-aluminum/'}>{es?'Aluminio 6061 o 7075':'6061 vs. 7075'}</a>}
   {(finish||housing&&alloy)&&<a href={es?'/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/':'/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/'}>{es?'Enmascarado para anodizar':'Masking for anodizing'}</a>}
  </nav>}
  {!changed&&galleries.length>0&&<nav className="px-galleries" aria-label={t('Matching part collections')}>{galleries.map(g=><a key={g.slug} href={g.href}>{g.title}</a>)}</nav>}
  {!results.length&&!related.length&&<section className="px-empty"><h3>{t('No matching parts or collections')}</h3><p>{query?(es?'Sin resultados para «'+query+'». ':'No results for “'+query+'”. '):''}{t('Remove a filter or try a part feature, process or material. You can also start with your own drawing.')}</p><button type="button" onClick={reset}>{t('Reset search & filters')}</button><a href={es?"/es/cotizacion/?source=%2Fes%2Fpiezas%2Fgaleria%2F":"/quote/?source=%2Fmachined-parts%2Fgallery%2F"} {...contactAttributes("parts-empty-quote","quote_click",es?"/es/cotizacion/":"/quote/",t("Request a quote"),"parts-empty",t("No matching parts or collections"))}>{t('Request a quote')}</a></section>}
  <noscript><style>{'.px-loading-state{display:none!important}'}</style><p>{t('All parts and collections are shown. Enable JavaScript to search or combine filters.')}</p></noscript>
 </div>;
}
