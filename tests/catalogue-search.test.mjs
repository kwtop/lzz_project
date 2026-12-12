import test from 'node:test';
import assert from 'node:assert/strict';
import {alternativeScore,bilingualTerms, catalogueIndex, partRelevance, relatedShape, relevance, searchTerms} from '../src/lib/catalogueSearch.ts';

const cards = [
  {title:'Custom CNC-turned components', search:'threaded aluminum housings and brass shafts'},
  {title:'Open CNC machined aluminum enclosures'},
  {title:'Pocketed aluminum housings'},
  {title:'Turned brass & copper components',search:'5 axis cnc machining',filters:['5-Axis-CNC-Machining']},
  {title:'Custom CNC Impeller Machining',forms:['impellers']},
  {title:'Componentes torneados de latón y cobre'},
  {title:'Carcasas de aluminio con cavidades fresadas'},
].map(card=>catalogueIndex({alt:'',feature:'',search:'',...card}));

function ranked(query) {
  return cards.map((fields,i)=>({i,score:relevance(fields,searchTerms(query))}))
    .filter(({score})=>score>=0).sort((a,b)=>b.score-a.score).map(row=>row.i);
}

test('exact part names precede aliases and passing mentions',()=>{
  assert.deepEqual(ranked('aluminium housing'),[2,1,0]);
  assert.deepEqual(ranked('aluminum HOUSINGS'),[2,1,0]);
  assert.deepEqual(ranked('brass'),[3,0]);
  assert.deepEqual(ranked('brass impellers'),[]);
  assert.deepEqual(ranked(''),[0,1,2,3,4,5,6]);
});

test('a related service tag alone does not turn a brass fitting into a five-axis example',()=>{
  assert.deepEqual(ranked('5 axis'),[4]);
  assert.deepEqual(ranked('five-axis impellers'),[4]);
});

test('Spanish searches accept unaccented terms and part name variations',()=>{
  assert.deepEqual(ranked('laton'),[5]);
  assert.deepEqual(ranked('carcasa de aluminio'),[6]);
});

test('a gear application in the background is not an example of a gear',()=>{
  const terms=bilingualTerms(searchTerms('engranajes'));
  const housing=catalogueIndex({title:'Transmission housings',alt:'',feature:'Bore',search:'mating gears'});
  assert.equal(partRelevance(housing,terms),-1);
  assert.equal(partRelevance(housing,['housing']),100);
  assert.equal(partRelevance(catalogueIndex({title:'Conical gears',alt:'',feature:'',search:''}),terms),100);
});

test('keep material grades distinct from unconfirmed geometric alternatives',()=>{
  const terms=bilingualTerms(searchTerms('carcasas 6061-T6'));
  assert.equal(relevance(cards[2],terms),-1);
  assert.deepEqual(relatedShape(terms),['housing']);
  assert.deepEqual(relatedShape(['6061','t6']),[]);
  assert.deepEqual(relatedShape(['brass','impeller']),[]);
  assert.deepEqual(bilingualTerms(searchTerms('rodetes de aluminio')),['impeller','aluminum']);
});

test('a specified housing stays separate from finish references and other machined parts',()=>{
  const terms=searchTerms('6061T6 black anodised instrument housing');
  assert.deepEqual(relatedShape(terms),['housing']);
  assert.ok(alternativeScore(cards[2],terms,relatedShape(terms))>0);
  assert.equal(alternativeScore(cards[0],terms,relatedShape(terms)),-1);
  assert.equal(partRelevance(cards[0],['housing']),-1);
  assert.deepEqual(bilingualTerms(searchTerms('anodizado negro')),['anodizing','black']);
  const fields=catalogueIndex({title:'Aluminum mounting plate',alt:'',feature:'',search:'black oxide or anodizing'});
  assert.equal(partRelevance(fields,searchTerms('black anodized')),-1);
});

test('a generic instrument application cannot outrank a matched enclosure',()=>{
  const terms=searchTerms('instrument housing');
  const circular=catalogueIndex({title:'Multi-sided machined components',alt:'Circular housing',feature:'',search:'instrument manufacture'});
  assert.equal(partRelevance(circular,terms),-1);
  const milled=catalogueIndex({title:'Open aluminum enclosures',alt:'Rectangular enclosure',feature:'',search:''});
  const throttle=catalogueIndex({title:'Throttle-body housings',alt:'Actuator housing',feature:'',search:''});
  assert.ok(alternativeScore(milled,terms,relatedShape(terms))>alternativeScore(throttle,terms,relatedShape(terms)));
  assert.equal(alternativeScore(throttle,terms,relatedShape(terms),['automotive']),-1);
});
