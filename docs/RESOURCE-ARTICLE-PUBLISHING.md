# Resource article publishing

The English editorial source is `D:/关键词研究汇总/lzz/文章`. The actual drafts use the filename pattern `G??-A[12]-*.md`. The Markdown frontmatter identifies a new article or an update to an existing URL. Editorial notes in the same directory are working material.

## Select and prepare an article

- Compare the draft ID and intended URL with the release records and the live sitemap. Review its search intent alongside existing articles on the same topic. For an update, keep the existing canonical URL and review localized equivalents where the revised facts or metadata apply.
- Add new articles under `src/content/resource-articles/` with unique article IDs and slugs. Use the source H1 as the page title rendered by the template. Keep the full Markdown body from the source draft in its original order and wording, including the lead, headings, tables, examples, FAQ and source links. For a replacement, publish the complete approved manuscript at the existing address. Get approval for any changes to the source prose.
- Use an approved, relevant image with accurate alt text and a visible caption. Check the asset and each responsive variant. Identify diagrams, CAD and process illustrations as such. Attribute technical claims to the underlying references and label hypothetical calculations.
- Record publication and meaningful directory changes in `src/data/pageLastModified.json`. The Resources page links the latest five articles. The applicable directory links every published article in its category. Spanish directories list only articles with an approved Spanish route and manuscript.

## Verify and release

Run `npm run build`, `npm run check`, `npm run test:site`, `npm run test:seo` and `node scripts/verify-spanish.mjs`. Open each article and its image at desktop and phone widths. Compare the prepared body with the source Markdown and verify that every original section appears on the live page. Review headings and anchor links, internal links, the inquiry CTA, the page metadata and Article structured data.

Publish the reviewed commit to GitHub `main` and the matching production package to Cloudflare Pages `lzz-precision`. Preserve the active Worker and production bindings for content-only releases. Keep the release evidence under `D:/lzz/项目记录/每日文章发布/YYYY-MM-DD/`. Record each completed source ID, canonical URL, image, Git commit and confirmed deployment. Verify the new routes, images and sitemap on the official hostname. Search Console indexing status has its own record.

## 2026-12-02

| Source | Slug | Cover |
| --- | --- | --- |
| G07-A2 | `reverse-engineer-worn-part-measurements-cad` | Original LZZ CMM photo |
| G11-A2 | `copper-alloy-machining-contacts-and-plating` | Original LZZ brass fittings photo, captioned as turned fitting geometry |
| G14-A2 | `peek-machining-grades-tolerances-and-finish` | Finished PEEK parts from the workshop video archive |
| G19-A2 | `design-machined-bracket-datums-and-fits` | Bracket from the LZZ finished-parts gallery |
| G26-A2 | `design-throttle-housing-bore-shaft-and-flange` | Throttle housing CAD reference from the LZZ parts gallery |

## 2026-12-03

| Source | Slug | Cover |
| --- | --- | --- |
| G08-A1 | `quote-customer-supplied-casting-machining` | Original housing photo from the LZZ parts gallery |
| G15-A2 | `ptfe-part-fits-creep-and-seal-design` | Original PTFE workshop photo |
| G20-A1 | `order-custom-precision-stepped-shafts` | Original turned-shaft workshop photo |
| G28-A2 | `intercooler-end-tank-design-ports-walls-and-joints` | Original intercooler assembly reference photo |
| G32-A2 | `covered-roller-hardness-diameter-runout-and-profile` | Original covered-roller archive photo |

## 2026-12-04

| Source | Slug | Cover |
| --- | --- | --- |
| G10-A2 | `compare-stainless-grades-for-cnc-parts` | Turned parts from the LZZ stainless-steel gallery |
| G18-A2 | `designing-aluminum-enclosures-for-cnc-machining` | Existing enclosure gallery photograph. Revised English and Spanish pages at their original URLs. |
| G21-A2 | `design-bushing-press-fits-and-running-clearance` | Existing flanged-sleeve illustration |
| G31-A1 | `order-gears-made-to-drawing-or-from-a-sample` | Original LZZ bevel gear archive photo |

## 2026-12-05

| Source | Slug | Cover |
| --- | --- | --- |
| G02-A2 | `milling-pocket-wall-datum-design` | Original LZZ workshop photo of a recessed component in a milling setup |
| G12-A2 | `brass-alloy-plating-and-passage-design` | Original LZZ photo of a batch of brass fittings |
| G23-A2 | `datums-and-hole-position-on-circular-machined-parts` | Existing circular-component gallery reference and datum diagram. Revised English and Spanish pages at their original URLs. |
| G30-A1 | `order-custom-cnc-machined-plastic-insulators` | Slotted component reference from the LZZ insulating-parts gallery |

## 2026-12-06

| Source | Slug | Cover |
| --- | --- | --- |
| G06-A2 | `low-volume-cnc-batch-repeatability` | Original LZZ photo of a batch of stepped turned parts |
| G17-A2 | `nylon-machining-moisture-fits-and-stock` | Existing illustration of a recessed polymer part on a fixture, captioned as an illustration |
| G27-A1 | `order-custom-billet-engine-covers-with-fit-checks` | Original archive photograph of a contoured machined cover |
| G29-A2 | `what-matters-when-ordering-a-custom-indexing-plunger` | Existing indexing-plunger gallery reference and cross-section illustration. Revised English and Spanish pages at their original URLs. |

## 2026-12-07

| Source | Slug | Cover |
| --- | --- | --- |
| G03-A2 | `turning-bore-shoulder-seal-design` | Existing gallery reference of a threaded collar with side windows |
| G11-A1 | `order-machined-copper-contact-thermal-parts` | Existing copper-alloy detail, identified as an illustration |
| G24-A2 | `preparing-an-impeller-model-for-5-axis-machining` | Existing swept-blade impeller gallery reference and diagram. Revised English and Spanish pages at their original URLs. |
| G31-A2 | `custom-gear-data-tooth-accuracy-and-mesh` | Original LZZ archive photograph of cylindrical gears |

## 2026-12-08

| Source | Slug | Cover |
| --- | --- | --- |
| G16-A2 | `acetal-machining-press-fits-and-stock-selection` | Existing POM workshop video still, identified in the collection. |
| G23-A1 | `order-custom-machined-flanges-from-a-controlled-drawing` | Original gallery reference set, showing circular components and seating features. |
| G22-A1 | `order-custom-threaded-fittings-and-adapters` | Original brass fitting batch photo in the workshop archive. |
| G32-A1 | `order-custom-covered-rollers-for-existing-equipment` | Original covered-roller archive photo, showing the shaft ends beside the covers. |

## Original manuscripts restored on 2026-12-08

The December 2–8 batch uses the complete source manuscripts. The four older guides use complete English and Spanish manuscripts in `src/content/resource-guide-manuscripts/` and `src/content/resource-guide-manuscripts-es/`. Use matching filenames. The build renders both manuscripts into the existing guide layouts and uses the original English heading IDs in both languages so existing section links still work. Keep the original examples, tables, illustration assets and citations in each language. The published sources and per-page verification are recorded in the project release ledger.

## 2026-12-09

| Source | Slug | Cover |
| --- | --- | --- |
| G02-A1 | custom-cnc-milling-order | LZZ December 2025 multi-feature milling workshop archive |
| G04-A1 | five-axis-cnc-quote-and-inspection | LZZ December 2025 five-axis machining workshop archive |
| G05-A1 | order-single-cnc-machined-prototype | LZZ January 2025 29-inch display housing workshop archive |
| G19-A1 | order-precision-cnc-machined-mounting-brackets | LZZ finished-parts gallery P08 original reference image |

## 2026-12-10

| Source | Slug | Cover |
| --- | --- | --- |
| G03-A1 | buy-custom-cnc-turned-parts | LZZ December 2025 turning and milling photo archive |
| G13-A1 | order-low-volume-cnc-plastic-parts | LZZ December 2025 PTFE components source photo |
| G27-A2 | billet-engine-cover-pockets-seals-and-finish | Approved engine cover reference photo from existing LZZ gallery |
| G28-A1 | order-custom-intercooler-end-tanks-for-an-existing-core | Approved intercooler reference photo from existing LZZ gallery |

## 2026-12-11

| Source | Slug | Cover |
| --- | --- | --- |
| G07-A1 | reproduce-obsolete-machined-parts-from-sample | LZZ coordinate measuring machine inspection archive |
| G16-A1 | order-machined-acetal-wear-parts | LZZ POM gear workshop video still |
| G24-A1 | order-custom-five-axis-machined-impeller-prototypes | Approved P02 impeller gallery reference photograph |
| G26-A1 | order-custom-cnc-throttle-body-housings | Approved P15 throttle housing CAD reference from the LZZ parts gallery |

## 2026-12-12

| Source | Slug | Cover |
| --- | --- | --- |
| G15-A1 | order-small-batch-machined-ptfe-parts | LZZ workshop photograph of a batch of PTFE components |
| G21-A1 | order-custom-machined-bushings-and-sleeves | LZZ turning and milling archive showing stepped bores and flanges |
| G25-A1 | order-custom-billet-intake-manifold-prototypes | Approved P16 intake runner CAD reference from the LZZ gallery |
| G29-A1 | order-custom-indexing-plungers-for-fixtures | Approved P32 indexing plunger photograph from the LZZ gallery |

## 2026-12-14

| Source | Slug | Cover |
| --- | --- | --- |
| G09-A1 | quote-machined-aluminum-and-finished-fits | LZZ P08 finished component gallery reference |
| G14-A1 | order-custom-peek-machined-parts | Original workshop video frame of finished PEEK parts |
| G18-A1 | order-custom-cnc-aluminum-enclosures | LZZ P33 aluminum housing gallery reference |
| G30-A2 | design-machined-plastic-insulators-for-mounting-and-service | LZZ P20 insulating component gallery reference |

### Spanish editions published on 2026-12-14

The 46 English articles first issued from December 2 through 14 now have Spanish editions. The 27 purchasing guides and 19 technical guides use the same approved photographs, CAD images and source references as their English counterparts. Earlier English publication dates remain unchanged.

Each entry in `src/data/es/publications.json` records the source ID, paired routes, localized headline, title tag, description, alt text and caption. Store the full Spanish Markdown body under `src/content/resource-articles-es/` with the same filename as its English source. Keep the original order of headings, paragraphs, tables and citations. Internal URLs in the source use the English canonical path and the build maps them to the Spanish equivalent. The build keeps fragment identifiers stable across the two languages.

Add the Spanish public path to `src/data/spanishRelease.json` and record the article and changed directories in `src/data/pageLastModified.json`. Run `node scripts/verify-spanish.mjs` after the build to check the two-way language switch, source links, reading index, media and content structure.

## 2026-12-24

Full manuscripts from the approved keyword library. Word counts exclude frontmatter, H1 and link destinations. Preserve the existing production API and withdrawn routes. For a fresh API bundle, run scripts/apply-withdrawn-routes.mjs on the staged Pages folder once.

- G04-A2 · /resources/technical-guides/five-axis-tool-access-and-finish/ · /es/recursos/guias-tecnicas/acceso-herramienta-acabado-cinco-ejes/ · /media/evidence/five-axis-operation-1600.webp · 2907 to 2869 words
- G10-A1 · /resources/ordering/stainless-cnc-machining-quote-and-acceptance/ · /es/recursos/pedidos/cotizar-piezas-inoxidables-y-verificar-el-acabado/ · /media/Custom-CNC-Turned-Stainless-Steel-Components-Manufacturer-and-Precision-Shaft-Supplier-1764816944325--cacdc81da0.webp · 2879 to 2877 words
- G12-A1 · /resources/ordering/quote-small-batch-cnc-brass-parts/ · /es/recursos/pedidos/cotizar-lotes-pequenos-de-piezas-de-laton/ · /media/source-details/metal-brass-batch-1200.webp · 2869 to 2897 words
- G17-A1 · /resources/ordering/order-nylon-guides-in-a-defined-condition/ · /es/recursos/pedidos/pedir-guias-de-nailon-con-humedad-definida/ · /media/capabilities-section-20261014/plastic-support-1200.webp · 2946 to 2962 words

## 2026-12-26

In-place bilingual revisions at the original URLs. Full manuscripts from the approved keyword library. Word counts exclude frontmatter, H1 and link destinations. Preserve the existing production API and withdrawn routes. For a fresh API bundle, run scripts/apply-withdrawn-routes.mjs on the staged Pages folder once.

- G01-A1 · /resources/ordering/compare-cnc-machining-quotations/ · /es/recursos/pedidos/comparar-cotizaciones-cnc/ · /media/brand-photography-20261018/guide-quotations-1440.webp · 2985 to 3134 words
- G01-A2 · /resources/technical-guides/cnc-process-selection/ · /es/recursos/guias-tecnicas/elegir-proceso-de-mecanizado/ · /media/brand-photography-20261018/guide-process-selection-1440.webp · 3006 to 3221 words
- G05-A2 · /resources/ordering/machined-prototype-approval-checklist/ · /es/recursos/pedidos/aprobar-un-prototipo-mecanizado/ · /media/brand-photography-20261018/guide-sample-approval-1440.webp · 2772 to 2691 words

## 2026-12-27

In-place bilingual revisions at the original URLs. Full manuscripts from the approved keyword library. Word counts exclude frontmatter, H1 and link destinations. Preserve the existing production API and withdrawn routes. For a fresh API bundle, run scripts/apply-withdrawn-routes.mjs on the staged Pages folder once.

- G06-A1 · /resources/ordering/prototype-vs-small-batch-cnc/ · /es/recursos/pedidos/prototipo-o-serie-corta/ · /media/source-details/finish-coated-bars-1200.webp · 2748 to 2719 words
- G08-A2 · /resources/technical-guides/what-to-check-before-machining-a-cast-housing/ · /es/recursos/guias-tecnicas/revisar-carcasa-de-fundicion/ · /media/product-sources-20261015/p18-800.webp · 2909 to 2940 words
- G09-A2 · /resources/technical-guides/6061-vs-7075-cnc-aluminum/ · /es/recursos/guias-tecnicas/aluminio-6061-o-7075/ · /media/source-details/metal-aluminum-close-1200.webp · 2733 to 2761 words

## 2026-12-28

Bilingual revisions to existing illustrated guides. The paired files in src/content/resource-guide-manuscripts and src/content/resource-guide-manuscripts-es retain the original section links, diagrams, directory cards and publication dates. See src/data/guideManuscriptCovers.json for the original photographs. English word counts exclude frontmatter, H1 and link destinations.

- G13-A2 · /resources/technical-guides/why-machined-plastic-parts-need-defined-measurement-conditions/ · /es/recursos/guias-tecnicas/condiciones-de-medicion-en-plasticos/ · /media/product-sources-20261015/p26-800.webp · 2819 to 2855 words
- G20-A2 · /resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/ · /es/recursos/guias-tecnicas/ajustes-y-salto-en-piezas-torneadas/ · /media/source-details/metal-turned-shaft-1200.webp · 2732 to 2775 words
- G22-A2 · /resources/technical-guides/choosing-thread-and-seal-requirements-for-machined-fittings/ · /es/recursos/guias-tecnicas/roscas-y-sellado-de-racores/ · /media/product-sources-20261015/p07-800.webp · 2706 to 2658 words

## 2026-12-29

G25-A2 updates the existing English and Spanish billet intake manifold guide. Both editions keep the original publication date, section anchors, interface diagram and P16 design reference. The Holley 300-117 comparison covers supplied hardware only. The 2.92 L example is a CAD calculation.

- /resources/technical-guides/specifying-a-billet-intake-manifold-for-machining/
- /es/recursos/guias-tecnicas/plano-de-colector-de-admision/
- 2668 to 2830 English words excluding frontmatter, H1 and link destinations.

## 2026-12-29 · LZZ CNC dashboard

Use the original WB task code as sourceId for dashboard manuscripts. Each pair keeps the complete calculations, tables, diagrams and source links. The section sketches use responsive inline SVG with localized labels. Counts exclude frontmatter, H1 and link destinations. The two ImageGen covers illustrate geometry and do not document customer parts or inspection results.

- WB-T204-N1 · AACG429 · snapshot 657 · /resources/technical-guides/counterbore-vs-countersink/ · /es/recursos/guias-tecnicas/cajeado-cilindrico-o-avellanado-conico/ · /media/cnc-guide-details-20261229/counterbore-vs-countersink-1200.webp · 2578 to 2572 English words
- WB-T222-N1 · AJYD6V5 · snapshot 684 · /resources/technical-guides/shaft-keyway-dimensions/ · /es/recursos/guias-tecnicas/dimensiones-del-chavetero-del-eje/ · /media/cnc-guide-details-20261229/shaft-keyway-dimensions-1200.webp · 2596 to 2610 English words

## 2026-12-30 · LZZ CNC dashboard

Two new English and Spanish guides on milling geometry and material selection. Both retain all calculated examples, limitations and tables. The AAC anodizing FAQ now uses the public association URL. C11000 and 6061-T6 values are material references, with stock form and test conditions stated separately. Word counts exclude H1 and link destinations. ImageGen covers illustrate the designs and do not document customer parts or test results.

- WB-T204-N3 · A6MBDHE · snapshot 656 · /resources/technical-guides/fillet-vs-chamfer-milled-parts/ · /es/recursos/guias-tecnicas/radios-y-chaflanes-en-piezas-fresadas/ · /media/cnc-guide-details-20261230/fillet-vs-chamfer-milled-parts-1200.webp · 2457 to 2520 English words
- WB-T384-N1 · AS29JYX · snapshot 709 · /resources/technical-guides/copper-vs-aluminum-heat-sink/ · /es/recursos/guias-tecnicas/disipador-de-cobre-o-aluminio/ · /media/cnc-guide-details-20261230/copper-vs-aluminum-heat-sink-1200.webp · 2201 to 2248 English words

## 2026-12-31 · LZZ CNC dashboard

Two bilingual design guides for turned thread exits and instrument block location. Both preserve all worked examples, tolerance limits and tables. The shaft reference uses the MIT course copy of FUNdaMENTALs of Design, Topic 5. Spanish internal references point to the Spanish pages. Counts exclude H1 and link destinations. ImageGen illustrations show design concepts only. They do not document LZZ production or inspection.

- WB-T205-N2 · AEQVD8G · snapshot 659 · /resources/technical-guides/thread-relief-at-turned-shoulder/ · /es/recursos/guias-tecnicas/ranura-de-salida-de-rosca-en-eje-torneado/ · /media/cnc-guide-details-20261231/thread-relief-at-turned-shoulder-1200.webp · 2516 to 2498 English words
- WB-T382-N2 · A85ET6N · snapshot 700 · /resources/technical-guides/dowel-pin-hole-tolerance-removable-instrument-blocks/ · /es/recursos/guias-tecnicas/tolerancia-de-agujeros-para-pasadores-de-centrado/ · /media/cnc-guide-details-20261231/dowel-pin-hole-tolerance-removable-instrument-blocks-1200.webp · 2309 to 2318 English words

## 2027-01-01 · LZZ CNC dashboard

These guides compare the bearing loads in spur and helical gear drives and the choice of clear sheet for machined instrument covers. The gear example assumes steady torque. The cover comparison keeps the specimen thicknesses and test methods from the two PLASKOLITE data sheets. Counts exclude H1 and link destinations. ImageGen covers illustrate alternative tooth forms and a mounting concept. Neither is a workshop or customer record.

- WB-T233-N1 · AHXBMNA · snapshot 726 · /resources/technical-guides/spur-gear-vs-helical-gear/ · /es/recursos/guias-tecnicas/engranajes-rectos-o-helicoidales-ejes-y-rodamientos/ · /media/cnc-guide-details-20270101/spur-gear-vs-helical-gear-1200.webp · 2578 to 2597 English words
- WB-T379-N2 · ABBDBYQ · snapshot 682 · /resources/technical-guides/acrylic-vs-polycarbonate-clear-cover/ · /es/recursos/guias-tecnicas/acrilico-o-policarbonato-para-cubiertas-transparentes/ · /media/cnc-guide-details-20270101/acrylic-vs-polycarbonate-clear-cover-1200.webp · 2314 to 2369 English words

## 2027-01-02 · LZZ CNC dashboard

The wear strip guide compares specific Röchling grades under the same hypothetical washdown cycle. Its pressure and expansion calculations are screening examples. The spacer guide distinguishes fixed gaps from bearing preload. The bilingual SVG retains the seating planes, hub widths and axial gap from the manuscript. Counts exclude H1, link destinations and SVG markup. ImageGen covers show design examples of slotted wear strips and turned sleeves, with no claim of production or test evidence.

- WB-T383-N1 · AVRAE92 · snapshot 705 · /resources/technical-guides/uhmw-vs-hdpe-wear-strips/ · /es/recursos/guias-tecnicas/tiras-de-desgaste-uhmw-hdpe-o-nailon/ · /media/cnc-guide-details-20270102/conveyor-wear-strips-1200.webp · 2337 to 2355 English words
- WB-T381-N2 · A2R6S6W · snapshot 688 · /resources/technical-guides/shaft-spacer-sleeve-length-between-shoulders/ · /es/recursos/guias-tecnicas/longitud-casquillo-separador-entre-hombros-del-eje/ · /media/cnc-guide-details-20270102/shaft-spacer-sleeve-1200.webp · 2397 to 2393 English words
