import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createSatteriMarkdownProcessor} from '@astrojs/markdown-satteri';
import {load} from 'cheerio';
import lastModified from '../src/data/pageLastModified.json' with {type:'json'};
import covers from '../src/data/guideManuscriptCovers.json' with {type:'json'};

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'src/content/resource-guide-manuscripts');
const spanishSource = path.join(root, 'src/content/resource-guide-manuscripts-es');
const dist = path.join(root, 'dist');
const site = 'https://www.lzz-cnc.com';
const sectionPositions = {
  'specifying-a-billet-intake-manifold-for-machining': {
    'mating-components': 2, 'passage-definition': 1, 'interface-table': 2,
    'supply-and-testing': 6, 'manifold-checklist': 6,
  },
  'why-machined-plastic-parts-need-defined-measurement-conditions': {
    'measurement-state': 0, 'grade-and-stock': 1, 'temperature-and-clearance': 1,
    'clamping-and-contact': 2, 'machining-and-acceptance': 3, 'receiving-checklist': 7,
  },
  'how-to-specify-fits-and-runout-on-turned-parts': {
    'identify-interfaces': 0, 'size-location-runout': 3, 'selecting-a-fit': 1,
    'holding-and-secondary-work': 5, 'measurement-and-finish': 6, 'turned-checklist': 7,
  },
  'choosing-thread-and-seal-requirements-for-machined-fittings': {
    'connection-definition': 0, 'sealing-interface': 4, 'connection-families': 1,
    'passages-and-edges': 6, 'separate-checks': 4, 'fitting-checklist': 7,
  },
  'designing-aluminum-enclosures-for-cnc-machining': {
    'working-surfaces': 3, 'pockets-and-walls': 1, 'cutting-access': 2,
    'final-condition': 5, 'release-checklist': 7,
  },
  'datums-and-hole-position-on-circular-machined-parts': {
    'functional-references': 0, 'size-and-relationship': 2, 'pattern-clocking': 1,
    'setups-and-access': 6, 'inspection-plan': 4, 'circular-checklist': 7,
  },
  'what-matters-when-ordering-a-custom-indexing-plunger': {
    'projection-stroke-engagement': 1, 'engagement-and-fit': 6, 'travel-and-behavior': 4,
    'material-and-assembly': 5, 'requirements-table': 2, 'plunger-release': 7,
  },
  'preparing-an-impeller-model-for-5-axis-machining': {
    'controlled-model': 0, 'tool-access': 1, 'indexed-or-continuous': 1,
    'geometry-checks': 2, 'material-and-testing': 4, 'impeller-checklist': 7,
  },
};

const renderer = await createSatteriMarkdownProcessor({syntaxHighlight:false});
const files = (await fs.readdir(source)).filter(name => name.endsWith('.md')).sort();
const spanishFiles = (await fs.readdir(spanishSource)).filter(name => name.endsWith('.md')).sort();
if (files.length !== Object.keys(sectionPositions).length || files.join('\n') !== spanishFiles.join('\n')) {
  throw new Error('Guide manuscripts and their section mappings must match');
}

const outputFor = route => path.join(dist, route.slice(1), 'index.html');
const translations = new Map();
async function spanishRoute(route) {
  if (!translations.has(route)) {
    const target = await fs.readFile(outputFor(route), 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return '';
    });
    const href = target && load(target)('link[hreflang=es]').attr('href');
    translations.set(route, href ? new URL(href,site).pathname : undefined);
  }
  return translations.get(route);
}

async function localizeLinks(fragment, route) {
  for (const node of fragment('a[href]').toArray()) {
    const link = fragment(node);
    const href = link.attr('href');
    if (href.startsWith('#')) continue;
    const url = new URL(href, site+route);
    if (url.origin !== site || !url.pathname.endsWith('/')) continue;
    const localized = await spanishRoute(url.pathname);
    if (localized) link.attr('href', (href.startsWith('https://') ? site : '')+localized+url.search+url.hash);
  }
}

async function readManuscript(file) {
  const text = await fs.readFile(file, 'utf8');
  const head = /^# ([^\n]+)\n\n/.exec(text);
  if (!head) throw new Error('Guide manuscript needs a H1: '+file);
  const {code} = await renderer.render(text.slice(head[0].length));
  return {title: head[1], fragment: load(code, null, false)};
}

for (const file of files) {
  const slug = file.slice(0, -3);
  const positions = sectionPositions[slug];
  if (!positions) throw new Error('Guide manuscript has no section mapping: '+slug);
  const route = '/resources/technical-guides/'+slug+'/';
  const english = await readManuscript(path.join(source,file));
  const spanish = await readManuscript(path.join(spanishSource,file));
  const spanishPath = await spanishRoute(route);
  if (!spanishPath) throw new Error('Guide manuscript needs a paired route: '+slug);
  const headingSelector = 'h2,h3,h4,h5,h6';
  const originalHeadings = english.fragment(headingSelector).toArray();
  const translatedHeadings = spanish.fragment(headingSelector).toArray();
  if (originalHeadings.length !== translatedHeadings.length) throw new Error('Different heading count: '+slug);
  translatedHeadings.forEach((el,index)=>{
    if (el.name !== originalHeadings[index].name) throw new Error('Different heading level: '+slug);
    spanish.fragment(el).attr('id',english.fragment(originalHeadings[index]).attr('id'));
  });
  await localizeLinks(spanish.fragment, route);
  await renderGuide(english,route,positions,'en',covers[slug]);
  await renderGuide(spanish,spanishPath,positions,'es',covers[slug]);
}

async function renderGuide({title,fragment}, route, positions, lang, cover) {
  const output = outputFor(route);
  const $ = load(await fs.readFile(output, 'utf8'));
  const body = $('.rs-guide-body');
  if (body.length !== 1 || !fragment('h2').length) {
    throw new Error('Guide manuscript section structure is missing: '+route);
  }

  const sections = [];
  let chapter;
  for (const element of fragment.root().children().toArray()) {
    const markup = fragment.html(element);
    if (element.name === 'h2') {
      chapter = {
        id: fragment(element).attr('id'),
        title: fragment(element).text(),
        heading: markup,
        content: [],
        anchors: new Set(),
        visuals: [],
      };
      sections.push(chapter);
    } else {
      if (!chapter) throw new Error('Expected a first H2 before guide prose: '+route);
      chapter.content.push(markup);
    }
  }

  const ids = new Set(fragment('[id]').map((_, el) => fragment(el).attr('id')).get());
  const oldSections = body.children('section').toArray();
  if (oldSections.length !== Object.keys(positions).length) throw new Error('Legacy guide sections changed: '+route);
  const existingLinks = new Set(fragment('a[href]').toArray().map(el=>new URL(fragment(el).attr('href'),site+route).href));
  const otherReferences = [];
  if (lang === 'es') {
    for (const node of body.find('a[href]').toArray()) {
      const link = $(node);
      const href = link.attr('href');
      if (href.startsWith('#') || !link.text().trim()) continue;
      const url = new URL(href,site+route).href;
      if (existingLinks.has(url)) continue;
      existingLinks.add(url);
      otherReferences.push({href,text:link.text().trim()});
    }
  }
  for (const element of oldSections) {
    const section = $(element);
    const target = sections[positions[section.attr('id')]];
    if (!target) throw new Error('Cannot place legacy section: '+section.attr('id'));
    section.find('figure').each((_, figure) => {
      target.visuals.push($.html(figure));
      $(figure).find('[id]').each((_, node) => { ids.add($(node).attr('id')); });
      if ($(figure).attr('id')) ids.add($(figure).attr('id'));
    });
    for (const node of [element, ...section.find('[id]').toArray()]) {
      const id = $(node).attr('id');
      if (id && !ids.has(id)) {
        ids.add(id);
        target.anchors.add(id);
      }
    }
  }

  body.empty().attr('data-guide-manuscript','');
  const toc = $('.rs-reading-nav ol').empty();
  for (const section of sections) {
    const entry = $('<section class="rs-module" data-source-chapter></section>').attr('aria-labelledby',section.id);
    const header = $('<header class="rs-module-heading"><div></div></header>');
    for (const id of section.anchors) entry.append($('<span class="rs-anchor"></span>').attr('id',id));
    header.find('div').append(section.heading);
    entry.append(header);
    entry.append($('<div class="rs-module-body"><div class="rs-prose"><div class="rs-prose-content"></div></div></div>'))
      .find('.rs-prose-content').append(section.content.join('\n')).find('table').addClass('rd-table');
    if (cover?.stackTables) {
      entry.find('table').addClass('rd-stacked').each((_, table) => {
        const labels = $(table).find('thead th').attr('scope','col').map((_, cell) => $(cell).text()).get();
        $(table).find('tbody tr').each((_, row) => {
          $(row).children('td').each((index, cell) => {
            if (index === 0) $(cell).replaceWith($('<th scope="row"></th>').append($(cell).contents()));
            else $(cell).attr('data-label',labels[index]);
          });
        });
      });
    }
    if (section.visuals.length) entry.append(section.visuals.join('\n'));
    body.append(entry);
    toc.append($('<li><a></a></li>').find('a').attr('href','#'+section.id).text(section.title).parent());
  }
  if (otherReferences.length) {
    const related = $('<nav class="rs-related" aria-label="Otras referencias de la guía"><h2>Otras referencias de la guía</h2><ul></ul></nav>');
    for (const {href,text} of otherReferences) {
      related.find('ul').append($('<li><a></a></li>').find('a').attr('href',href).text(text).parent());
    }
    body.append(related);
  }

  const updated = lastModified.pages[route]?.lastmod;
  if (!updated) throw new Error('Missing manuscript update date: '+route);
  const dateLabel = new Intl.DateTimeFormat(lang==='es'?'es':'en-US',{month:'long',day:'numeric',timeZone:'UTC',year:'numeric'})
    .format(new Date(updated+'T00:00:00Z'));
  $('.rs-head-copy h1').text(title);
  if (cover) {
    const {sourceId,src,srcset,width,height} = cover;
    const {alt,caption,lead} = cover[lang];
    const figure = $('.rs-guide-head .pi-guide-cover');
    if (figure.length !== 1 || figure.find('img').length !== 1 || !caption || !alt || !lead || !cover.origin) {
      throw new Error('Incomplete manuscript cover: '+route);
    }
    $('article.rs-guide').attr('data-article-source',sourceId);
    $('.rs-head-copy > p').first().text(lead);
    figure.find('source,figcaption').remove();
    figure.add(figure.find('picture,img')).attr('data-image-origin',cover.origin);
    figure.find('picture').attr('data-visual-id',sourceId+'-cover');
    figure.find('img').attr({src,srcset,width,height,alt});
    figure.append($('<figcaption></figcaption>').text(caption));
    $('meta[property="og:image"],meta[name="twitter:image"]').attr('content',site+src);
    $('meta[property="og:image:alt"],meta[name="twitter:image:alt"]').attr('content',alt);
  }
  $('.rs-editorial-meta time').attr('datetime',updated).text(dateLabel);
  $('script[type="application/ld+json"]').each((_, element) => {
    const data = JSON.parse($(element).text());
    const article = (data['@graph'] || [data]).find(item => item['@type'] === 'Article');
    if (article) {
      article.headline = title;
      article.dateModified = updated;
      if (cover) {
        article.image = site + cover.src;
        const citations = [...existingLinks].filter(link => new URL(link).origin !== site);
        article.citation = [...new Set([...(article.citation || []), ...citations])];
      }
      $(element).text(JSON.stringify(data).replaceAll('<','\\u003c'));
    }
  });
  await fs.writeFile(output, $.html());
}
// Keep links to the original sections working after copy edits. Both
// languages share English fragment IDs and the same reading index.
const originalSections = {
  "/resources/ordering/compare-cnc-machining-quotations/": {
    "will-the-setup-charge-disappear-on-a-repeat-order": "how-much-does-a-cnc-machining-quote-depend-on-order-quantity",
    "how-to-audit-a-cnc-shop-using-one-part": "how-to-qualify-the-workshop-before-you-order",
    "questions-buyers-ask-before-placing-a-cnc-order": "frequently-asked-questions"
  },
  "/resources/ordering/machined-prototype-approval-checklist/": {
    "who-runs-the-functional-test-and-what-counts-as-a-pass": "who-supplies-the-pressure-or-functional-test",
    "before-you-sign-off-on-the-prototype": "frequently-asked-questions"
  },
  "/resources/technical-guides/cnc-process-selection/": {
    "can-you-drill-the-cross-hole-without-a-second-setup": "how-would-two-suppliers-cut-the-same-cross-hole",
    "which-dimensions-can-stay-on-the-general-drawing-tolerance": "should-i-put-a-tight-tolerance-on-every-cnc-machined-dimension",
    "when-should-you-choose-metal-over-plastic": "when-do-metal-and-plastic-make-different-parts"
  }
};
for (const [en, entries] of Object.entries(originalSections)) {
 const route = path.join(dist, en, 'index.html');
 const sourcePage = load(await fs.readFile(route, 'utf8'));
 const localized = sourcePage('link[hreflang="es"]').attr('href');
 for (const file of [route, path.join(dist,new URL(localized,site).pathname,'index.html')]) {
  const $ = load(await fs.readFile(file,'utf8'));
  for (const [current, original] of Object.entries(entries)) {
   if ($('#'+original).length === 1 && !$('#'+current).length) continue;
   const heading = $('.published-body :is(h2,h3)#'+current);
   if (heading.length !== 1 || $('#'+original).length) throw new Error('Check section link in '+file+' '+original);
   heading.attr('id',original);
   $('a[href="#'+current+'"]').attr('href','#'+original);
  }
  await fs.writeFile(file,$.html());
 }
}
console.log(JSON.stringify({restoredGuideManuscripts:files.length,spanishGuideManuscripts:spanishFiles.length}));
