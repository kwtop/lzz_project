import catalog from './catalog.json';
import sources from './productSourceMedia.generated.json';
import {partDisplayTitle} from './productsEditorial';

export const guideTopics = {
  design:'Drawings & tolerances', milling:'Milling & 5-axis', turning:'Turning & fits',
  materials:'Metals & finishes', plastics:'Plastics & elastomers', castings:'Castings',
  orders:'Quoting & production', inspection:'Inspection & approval',
} as const;
type Topic = keyof typeof guideTopics;
const examples='/machined-parts/machining-examples/';
const gallery='/machined-parts/gallery/';
const evidence = {
  panel:['How we support a 29-inch display housing', examples+'29-inch-display-housing-cnc-machining/'],
  axis:['Five-axis setup for a multi-face part', examples+'five-axis-machining-multi-face-parts/'],
  turned:['How we locate a cross-hole after turning', examples+'turning-then-milling-cylindrical-parts/'],
  polymer:['PTFE, POM, PE and acrylic parts', examples+'custom-plastic-parts-ptfe-pom-pe-acrylic/'],
  batches:['Machined metal parts in batches', examples+'custom-metal-parts-batch-examples/'],
  inspection:['How we inspect critical dimensions','/factory/#inspection'],
  documents:['Inspection records and supplier documents','/factory/#documents'],
  delivery:['Packing and handover','/factory/#delivery'],
  fit:['Machine capacity and workholding','/factory/#equipment'],
  sample:['Starting with a sample','/capabilities/starting-with-a-sample/'],
  production:['From drawing approval to delivery','/about/how-we-work/'],
  gears:['Gear forms and mating features',gallery+'#gear-forms'],
  rollers:['Covered wheels and rollers',gallery+'#covered-part-forms'],
  parts:['Parts gallery',gallery],
  casting:['Machining of castings','/capabilities/casting-machining/'],
  process:['Machining examples',examples],
} as const;
type Destination = keyof typeof evidence | typeof sources[keyof typeof sources]['id'];
const partLinks = new Map(catalog.products.map(product=>[
  sources[product.slug as keyof typeof sources].id,
  [partDisplayTitle(product),gallery+product.slug+'/'] as const
]));

function link(key:Destination) {
  const destination = partLinks.get(key) ?? evidence[key as keyof typeof evidence];
  if (!destination) throw new Error('Missing guide destination '+key);
  return {label:destination[0],href:destination[1]};
}

type Route={topics:Topic[];links:ReturnType<typeof link>[]};
const guides=new Map<string,Route>();
// Use the published slug, never the changing position in the directory.
function group(topics:Topic[],part:Destination,proof:Destination,...slugs:string[]){
  for(const slug of slugs){
    if(guides.has(slug)) throw new Error('Repeated guide route '+slug);
    guides.set(slug,{topics,links:[link(part),link(proof)]});
  }
}

group(['design','inspection'],'P06','turned','critical-features-cnc-drawing');
group(['materials','milling'],'P33','panel','6061-vs-7075-cnc-aluminum','which-aluminum-features-need-masking-before-anodizing');
group(['materials','inspection'],'P08','documents','material-and-finish-checklist');
group(['milling','turning'],'P04','axis','cnc-process-selection');
group(['milling','design'],'P30','panel','designing-aluminum-enclosures-for-cnc-machining','milling-pocket-wall-datum-design','counterbore-vs-countersink','fillet-vs-chamfer-milled-parts');
group(['design','inspection'],'P00','turned','datums-and-hole-position-on-circular-machined-parts');
group(['turning','design'],'P05','turned','how-to-specify-fits-and-runout-on-turned-parts','turning-bore-shoulder-seal-design','buy-custom-cnc-turned-parts','order-custom-precision-stepped-shafts','shaft-keyway-dimensions','thread-relief-at-turned-shoulder');
group(['turning','inspection'],'P07','inspection','choosing-thread-and-seal-requirements-for-machined-fittings','order-custom-threaded-fittings-and-adapters');
group(['castings','inspection'],'P22','casting','what-to-check-before-machining-a-cast-housing','quote-customer-supplied-casting-machining');
group(['plastics','inspection'],'P21','polymer','why-machined-plastic-parts-need-defined-measurement-conditions','nylon-machining-moisture-fits-and-stock','peek-machining-grades-tolerances-and-finish','order-low-volume-cnc-plastic-parts','acrylic-vs-polycarbonate-clear-cover','uhmw-vs-hdpe-wear-strips');
group(['milling','design'],'P02','axis','preparing-an-impeller-model-for-5-axis-machining','order-custom-five-axis-machined-impeller-prototypes');
group(['milling','materials'],'P16','axis','specifying-a-billet-intake-manifold-for-machining','order-custom-billet-intake-manifold-prototypes');
group(['turning','design'],'P32','inspection','what-matters-when-ordering-a-custom-indexing-plunger','order-custom-indexing-plungers-for-fixtures');
group(['milling','materials'],'P13','panel','billet-engine-cover-pockets-seals-and-finish','order-custom-billet-engine-covers-with-fit-checks');
group(['plastics','turning'],'P29','polymer','acetal-machining-press-fits-and-stock-selection','ptfe-part-fits-creep-and-seal-design','order-machined-acetal-wear-parts','order-small-batch-machined-ptfe-parts');
group(['design','inspection'],'gears','inspection','custom-gear-data-tooth-accuracy-and-mesh','order-gears-made-to-drawing-or-from-a-sample','spur-gear-vs-helical-gear');
group(['orders','inspection'],'P28','batches','low-volume-cnc-batch-repeatability','prototype-vs-small-batch-cnc');
group(['turning','materials'],'P27','batches','brass-alloy-plating-and-passage-design','copper-alloy-machining-contacts-and-plating','order-machined-copper-contact-thermal-parts','copper-vs-aluminum-heat-sink');
group(['materials','turning'],'P31','batches','compare-stainless-grades-for-cnc-parts','order-custom-machined-flanges-from-a-controlled-drawing');
group(['turning','design'],'P06','inspection','design-bushing-press-fits-and-running-clearance','order-custom-machined-bushings-and-sleeves','shaft-spacer-sleeve-length-between-shoulders');
group(['milling','materials'],'P12','fit','intercooler-end-tank-design-ports-walls-and-joints','order-custom-intercooler-end-tanks-for-an-existing-core');
group(['plastics','inspection'],'rollers','inspection','covered-roller-hardness-diameter-runout-and-profile','order-custom-covered-rollers-for-existing-equipment');
group(['design','orders'],'sample','inspection','reverse-engineer-worn-part-measurements-cad','reproduce-obsolete-machined-parts-from-sample');
group(['inspection','design'],'P01','inspection','dowel-pin-hole-tolerance-removable-instrument-blocks');
group(['design','milling'],'P01','axis','design-machined-bracket-datums-and-fits','order-precision-cnc-machined-mounting-brackets');
group(['design','milling'],'P15','inspection','design-throttle-housing-bore-shaft-and-flange','order-custom-cnc-throttle-body-housings');
group(['orders'],'sample','production','rfq-checklist');
group(['orders'],'P34','batches','cnc-machining-cost-factors');
group(['orders','inspection'],'production','documents','compare-cnc-machining-quotations');
group(['orders','inspection'],'P34','inspection','machined-prototype-approval-checklist','order-single-cnc-machined-prototype');
group(['orders'],'production','delivery','custom-cnc-parts-shipping-checklist');
group(['milling'],'P33','panel','custom-cnc-milling-order');
group(['milling','inspection'],'P04','axis','five-axis-cnc-quote-and-inspection');
group(['plastics'],'P20','polymer','order-custom-cnc-machined-plastic-insulators');

export function guidePath(slug:string):Route {
  return guides.get(slug) ?? {topics:['orders'],links:[link('parts'),link('process')]};
}
