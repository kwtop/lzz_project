import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createSatteriMarkdownProcessor} from '@astrojs/markdown-satteri';
import {load} from 'cheerio';
import lastModified from '../src/data/pageLastModified.json' with {type:'json'};

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'src/content/resource-guide-manuscripts');
const sectionPositions = {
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
if (files.length !== Object.keys(sectionPositions).length) {
  throw new Error('Guide manuscripts and their section mappings must match');
}

for (const file of files) {
  const slug = file.slice(0, -3);
  const positions = sectionPositions[slug];
  if (!positions) throw new Error('Guide manuscript has no section mapping: '+slug);
  const manuscript = await fs.readFile(path.join(source, file), 'utf8');
  const head = /^# ([^\n]+)\n\n/.exec(manuscript);
  if (!head) throw new Error('Guide manuscript needs its original H1: '+slug);
  const {code, metadata} = await renderer.render(manuscript.slice(head[0].length));
  const fragment = load(code, null, false);
  const route = '/resources/technical-guides/'+slug+'/';
  const output = path.join(root, 'dist', route.slice(1), 'index.html');
  const $ = load(await fs.readFile(output, 'utf8'));
  const body = $('.rs-guide-body');
  if (body.length !== 1 || metadata.headings.filter(heading => heading.depth === 2).length === 0) {
    throw new Error('Guide manuscript section structure is missing: '+slug);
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
      if (!chapter) throw new Error('Expected a first H2 before guide prose: '+slug);
      chapter.content.push(markup);
    }
  }

  const ids = new Set(fragment('[id]').map((_, el) => fragment(el).attr('id')).get());
  const oldSections = body.children('section').toArray();
  if (oldSections.length !== Object.keys(positions).length) throw new Error('Legacy guide sections changed: '+slug);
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
    if (section.visuals.length) entry.append(section.visuals.join('\n'));
    body.append(entry);
    toc.append($('<li><a></a></li>').find('a').attr('href','#'+section.id).text(section.title).parent());
  }

  const updated = lastModified.pages[route]?.lastmod;
  if (!updated) throw new Error('Missing manuscript update date: '+slug);
  const title = head[1];
  const dateLabel = new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',timeZone:'UTC',year:'numeric'})
    .format(new Date(updated+'T00:00:00Z'));
  $('.rs-head-copy h1').text(title);
  $('.rs-editorial-meta time').attr('datetime',updated).text(dateLabel);
  $('script[type="application/ld+json"]').each((_, element) => {
    const data = JSON.parse($(element).text());
    const article = (data['@graph'] || [data]).find(item => item['@type'] === 'Article');
    if (article) {
      article.headline = title;
      article.dateModified = updated;
      $(element).text(JSON.stringify(data).replaceAll('<','\\u003c'));
    }
  });
  await fs.writeFile(output, $.html());
}
console.log(JSON.stringify({restoredGuideManuscripts:files.length}));
