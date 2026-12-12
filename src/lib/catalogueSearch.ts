// Index whole words, retaining the exact part name ahead of an equivalent term.
const variants: Record<string,string> = {
  anodise:'anodizing',anodize:'anodizing',anodised:'anodizing',anodising:'anodizing',anodized:'anodizing',
  aluminium:'aluminum', housings:'housing', enclosures:'enclosure', impellers:'impeller',
  wheels:'wheel',gears:'gear', rollers:'roller', sleeves:'sleeve', bushings:'bushing', fittings:'fitting',
  shafts:'shaft', flanges:'flange', covers:'cover', brackets:'bracket', bores:'bore',
  blades:'blade', threads:'thread', holes:'hole', blocks:'block', parts:'part',
  components:'component', plastics:'plastic', sinks:'sink', seals:'seal', plates:'plate',
  carcasas:'carcasa', impulsores:'impulsor', ejes:'eje', casquillos:'casquillo',
  engranajes:'engranaje', piezas:'pieza', bridas:'brida', roscas:'rosca', plasticos:'plastico',
  ruedas:'rueda',rodetes:'rodete', rodillos:'rodillo', componentes:'componente',
};
const equivalent: Record<string,string> = {
  enclosure:'housing', housing:'enclosure', impulsor:'rodete', rodete:'impulsor',
  nylon:'nailon', nailon:'nylon', machined:'machining', machining:'machined',
};
const stop = new Set(['a','of','for','the','de','del','en','y','para','la','las','los','el']);

export function searchTerms(value:string):string[] {
  const words=value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/\b(5|five|cinco)[\s-]*(axis|ejes)\b/g,'5axis')
    .replace(/\b([1-8]\d{3})\s*[- ]?(t\d{1,3})\b/g,'$1 $2')
    .replace(/\bheatsink/g,'heat sink')
    .split(/[^a-z0-9]+/).filter(word=>word && !stop.has(word));
  return [...new Set(words.map(w=>Object.hasOwn(variants,w)?variants[w]:w))];
}

type Searchable = { title:string; feature:string; search:string; alt:string;
  filters?:string[]; material?:{value:string}; forms?:string[] };

export function catalogueIndex(card:Searchable){
  // Cross-linked services are useful filter options but are not descriptions of this part.
  const details=(card.filters||[]).reduce((text,key)=>{
    const tag=key.toLowerCase();
    return text.replaceAll(tag,' ').replaceAll(tag.replaceAll('-',' '),' ');
  },card.search.toLowerCase());
  const fields=[card.title,card.material?.value||'',card.feature+' '+card.alt,details];
  if(card.forms?.includes('impellers'))fields[2]+=' 5-axis impeller impulsor';
  return fields.map(searchTerms);
}

export function relevance(fields:string[][],terms:string[]):number {
  let score=0;
  const weights=[100,42,20,4];
  for(const term of terms){
    let best=0;
    fields.forEach((words,i)=>{
      if(words.includes(term)) best=Math.max(best,weights[i]);
      else if(words.includes(equivalent[term])) best=Math.max(best,weights[i]*0.85);
      else if(term.length>=3&&words.some(word=>word.startsWith(term))) best=Math.max(best,weights[i]*0.5);
    });
    if(!best)return -1;
    score+=best;
  }
  return score;
}

// Limit part families to actual names, features and image descriptions.
const partNames=new Set(['gear','roller','wheel','housing','enclosure','impeller']);
const grades=/^(?:[1-8]\d{3}|t\d{1,3}|h\d{2,3}|30[34]l?|316l?|17ph)$/;
const electronics=new Set(['instrument','electronics','electronic','electrical','instrumentation']);
const instrumentHousing=(terms:string[])=>terms.some(t=>t==='housing'||t==='enclosure')&&terms.some(t=>electronics.has(t));
const finishTerms=new Set(['black','anodizing','hardcoat','clear','hard']);
export const anodizingSearch=(terms:string[])=>terms.includes('anodizing');
export function partRelevance(fields:string[][],terms:string[]):number {
  if(terms.some(term=>partNames.has(term)&&relevance([fields[0],fields[2]],[term])<0))return -1;
  if(instrumentHousing(terms) && terms.some(term=>electronics.has(term)&&relevance([fields[0],fields[2]],[term])<0))return -1;
  // Black oxide and an unrelated anodizing option are not a black anodized example.
  if(anodizingSearch(terms) && terms.includes('black') &&
     !fields.some(words=>words.some((word,i)=>word==='black' && words[i+1]==='anodizing')))return -1;
  return relevance(fields,terms);
}

// Let a visitor switch languages without having to retype familiar part names.
const translations:Record<string,string>={
  anodizado:'anodizing',anodizada:'anodizing',anodizados:'anodizing',anodizadas:'anodizing',
  negro:'black',negra:'black',negras:'black',negros:'black',instrumentos:'instrument',instrumento:'instrument',
  titanio:'titanium',electronica:'electronic',electronicas:'electronic',instrumentacion:'instrumentation',
  eje:'shaft',rueda:'wheel',rodillo:'roller',engranaje:'gear',carcasa:'housing',
  impulsor:'impeller',rodete:'impeller',brida:'flange',laton:'brass',cobre:'copper',
  inoxidable:'stainless',aluminio:'aluminum',plastico:'plastic',acero:'steel',
  pieza:'part',casquillo:'bushing',rosca:'thread',nailon:'nylon',soporte:'bracket',
};
export function bilingualTerms(words:string[]) {
  return [...new Set(words.map(term=>Object.hasOwn(translations,term)?translations[term]:term))];
}

// Keep alternatives separate from exact matches. Narrow suggestions for
// a specified aluminum alloy to aluminum parts, without assuming the grade.
export function relatedShape(terms:string[]) {
  const isHousing=terms.some(t=>t==='housing'||t==='enclosure');
  const shape=terms.filter(t=>!grades.test(t)&&!(anodizingSearch(terms)&&finishTerms.has(t))&&
    !(isHousing&&electronics.has(t)));
  if(shape.length===terms.length)return [];
  if(shape.some(t=>/^(?:housing|enclosure|gear|wheel|bracket|shaft|bushing|fitting|impeller|flange|cover|plate|roller|block)$/.test(t)))return shape;
  return anodizingSearch(terms)&&shape.every(t=>t==='aluminum') ? ['aluminum','anodizing'] : [];
}

export function alternativeScore(fields:string[][],terms:string[],shape:string[],forms:string[]=[]):number {
  if(!shape.length || (instrumentHousing(terms)&&forms.includes('automotive')))return -1;
  const aluminum=terms.some(t=>/^(?:6061|7075|2024|6082|5052)$/.test(t))||anodizingSearch(terms);
  const visible=fields.slice(0,3);
  if(aluminum && relevance(visible,['aluminum'])<0)return -1;
  if(shape.includes('anodizing'))return relevance(fields,shape);
  const score=relevance([fields[0]],shape);
  if(score<0)return -1;
  // Prefer a dedicated milled aluminum enclosure to a generic mixed-material group.
  const showsShape=shape.some(t=>partNames.has(t) && relevance([fields[2]],[t])>=0);
  const enclosure=instrumentHousing(terms);
  if(enclosure && !showsShape && !fields[0].includes('aluminum'))return -1;
  return score+((aluminum||enclosure)&&fields[0].includes('aluminum')?100:0)
    +(showsShape?25:0)+(enclosure&&fields[1].includes('aluminum')?20:0);
}
