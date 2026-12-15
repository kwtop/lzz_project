import {partUseContexts} from './productBrowse';
import {photo} from './evidence';
import {siteImage} from './siteImages';
const realCrop=(id:string,width:number,height:number,alt:string)=>({src:'/media/products-real-details-20261015/'+id+'.webp',srcset:undefined as string|undefined,width,height,nativeWidth:width,alt,origin:'original-photo-crop',caption:'Real crop from the original workshop photograph.'});
export const realProductDetails:Record<string,ReturnType<typeof realCrop>&{sourceHref?:string}>={
 P27:{...siteImage('brass-presentation'),nativeWidth:1120,sourceHref:photo('brass-plugs').src},
 P33:{...siteImage('enclosures-presentation'),nativeWidth:1440,sourceHref:photo('aluminum-housings').src},
 P34:{...siteImage('turned-presentation'),nativeWidth:1120,sourceHref:'/media/product-sources-20261015/p34-1200.webp'},
};export const realStudyDetails:Record<string,ReturnType<typeof realCrop>>={
 'five-axis-operation':realCrop('five-axis-operation',688,576,'Closer view of the spindle, component and rotary fixture in the original workshop photograph'),
 'turn-mill-operation':realCrop('turn-mill-operation',736,516,'Closer view of cylindrical components held beneath the milling spindle'),
 'two-stage-first':realCrop('two-stage-first',752,540,'The component and fixture in the first original milling setup'),
 'two-stage-second':realCrop('two-stage-second',752,540,'The component and fixture in the second original milling setup'),
 'milling-enclosure-operation':realCrop('milling-enclosure-operation',736,564,'The recessed component held in a vise under the milling spindle'),
 'multi-feature-milling-operation':realCrop('multi-feature-milling-operation',816,576,'Prismatic components held in vises under the milling spindle'),
};
export const partTask=(id:string)=>{
 if(['P01','P05','P06','P07','P08','P09','P10','P21'].includes(id))return 'forms';
 if(['P18','P22','P23','P24','P25'].includes(id))return 'casting';
 if(['P12','P14','P15','P16','P17','P19','P31'].includes(id))return 'assembly';
 if(['P26','P27','P28','P30','P33','P34'].includes(id))return 'batch';
 return 'part';
};
export const orderProduction="Production takes 7–14 business days once we confirm your drawing and order. That includes finishing, but not shipping time. See your quote for the schedule. Starting from a sample adds time.";
export const taskHeadings:Record<string,string>={part:'Features and requirements',forms:'Choose the form and its interfaces',casting:'The blank and finished part',assembly:'Components in the order',batch:'The part and each release'};
export const companyApplicationDescriptions:Record<string,string>={
 'custom-oem-high-precision-cnc-milling-manufacturer':'Instrument blocks, brackets and housings with mounting interfaces, bores and internal passages.',
 'global-oem-precision-machining-solutions':'Custom valve bodies, fittings and mechanical interfaces for hydraulic tools and equipment assemblies.',
 'small-batch-cnc-machining-manufacturer-complex-aluminum-housings':'Enclosures, mounting structures and precision housings, with attention to fit and visible surfaces.',
 'custom-high-precision-machining-for-structural-aesthetic-components-oem':'Lightweight structures, mounting features and machined interfaces for compact assemblies.',
};
export const productApplicationContexts=(slug:string)=>(partUseContexts[slug]||[]).map(c=>({...c,description:companyApplicationDescriptions[slug]}));
export const taskScope=(task:string,kind:string)=>{
 if(task==='assembly')return "Show on the assembly drawing which parts we machine, which we buy in and which you supply, plus any joining and fasteners. We'll confirm how the assembled unit is checked. Pressure, leak, actuation, flow and cooling tests aren't included unless you send the procedure, limits and who runs them.";
 if(task==='casting')return "Send models of the casting and finished part showing the machining allowance and datum targets. We agree who supplies the castings and how we inspect them on receipt. We also document how much variation is acceptable, which surfaces remain as cast and who covers any rejected blank. If geometry is missing, we draw it for your approval before machining.";
 if(task==='batch')return "For each part number, send the approved revision, material, finish, quantity and date you need. Mark the features shared with other parts and who can approve changes. We'll confirm first-article checks, batch sampling, traceability and what happens if a part is out of spec. Forecasts help us plan, but we schedule only firm quantities.";
 if(kind==='pin')return 'List the engagement pin, mounting thread, adjustment hardware and handle in the assembly spec, with any spring, travel and force requirements. Actuation and cycle tests are quoted only if you send criteria.';
 if(task==='forms')return 'For a quote, send the current drawing for your part and include its material and specifications.';
 return '';
};

// Unique requirements previously repeated in drawing/inspection paragraphs.
// The main feature rows keep geometry; this one row keeps only their additions.
export const partSupplement:Record<string,{drawing:string;check:string}>={
 P00:{drawing:'Include the 3D model, dimensioned drawing and mating-bore or fastener requirements.',check:'Define circular-face flatness or orientation from the drawing datums.'},
 P01:{drawing:'Include thread specifications and mark inaccessible edges. Agree reconstruction from an existing component before manufacture.',check:'Cleanliness, leak tests and the inspection stages you choose.'},
 P02:{drawing:'State material condition and feature-specific tolerances on the controlling model and drawing.',check:'Specify the profile records required. Balance and rotating-assembly tests need separate procedures and limits.'},
 P03:{drawing:'Keep mating geometry and critical interfaces on the same drawing for turning and milling review.',check:'The quotation confirms measurement methods and acceptance limits against one datum scheme.'},
 P04:{drawing:'Include angled-port standards, mating hardware and assembly clearances for tool access and repeated clamping.',check:'State face-orientation limits and separate sealing-test criteria.'},
 P05:{drawing:'Reference the complete turned profile to the functional axis.',check:'Include thread-gauge requirements where relevant.'},
 P06:{drawing:'Show hidden intersections in the model and identify assembly locating features.',check:'Specify thread engagement as well as the feature orientation and burr limits.'},
 P07:{drawing:'Specify the alloy, intended fluid and operating temperature where relevant.',check:'Pressure or leak testing needs a defined procedure and acceptance limit.'},
 P08:{drawing:'Provide the finish specification and color or texture reference, and identify untreated surfaces.',check:'Keep cosmetic acceptance distinct from dimensional limits.'},
 P09:{drawing:'Distinguish structural and mating features from decorative surfaces and weight-reduction profiles.',check:'Use approved finish and engraving references for appearance acceptance.'},
 P10:{drawing:'Dimension seal lands and identify internal features that are difficult to reach with a gauge.',check:'Include any statistical process control or batch-consistency checks in the agreed inspection plan.'},
 P11:{drawing:'Define the datum axis and sealing interfaces, with ports located from those references.',check:'Specify any CMM comparison to the 3D model, reports and traceability. Flow and leak tests need separate criteria.'},
 P12:{drawing:'Define port orientation relative to the core and distinguish CNC machining from TIG joining.',check:'Pressure or leak tests, if ordered, to your limits.'},
 P13:{drawing:'Show wall sections, mounting datums and hood, camshaft and sensor clearances.',check:'Mounting pattern. We judge outer-contour appearance separately from mating faces.'},
 P14:{drawing:'Supply the full STEP or IGES model and mating-port drawing, including runner transitions, port spacing and flange positions relative to the engine and piping.',check:'Specify prototype-fitment checks; define pressure and flow tests separately.'},
 P15:{drawing:'Include the motor envelope, bearing and actuator fits, and shaft-bore locations relative to the airflow bore and assembly datums.',check:'Shaft alignment and mating features. Electronic-control tests are quoted apart from machining.'},
 P16:{drawing:'Provide STEP or IGES and injector/rail interface drawings; relate mounting features to the intake ports.',check:'Agree injector-alignment and position checks. Sealing and functional tests require separate criteria.'},
 P17:{drawing:'Include mating-throttle details, fastener access and any split-line seal.',check:'Specify flange and passage checks. Pressure ratings and sealing tests require defined conditions and limits.'},
 P18:{drawing:'Define the transfer from casting datums to finished-part datums, with the blank alloy and condition.',check:'Staged inspection and any CMM checks from the finished datums.'},
 P19:{drawing:'For any hidden working diameters, threads, sliding or off-axis features, give fits, thread standards, angular references and surface condition.',check:'Include runout and thread gauging where required. Assembly, leakage and actuation checks need their own conditions and limits.'},
 P20:{drawing:'Locate slots and holes from assembly datums; show any pockets or barriers and required properties.',check:'Edge checks, plus any electrical or material tests you specify.'},
 P21:{drawing:'Define interference fits and loads on the assembled part.',check:'Surface, cleanliness and handling to suit the grade.'},
 P22:{drawing:'Include casting condition, machining allowance and wall sections.',check:'Define bore alignment, mating-face and as-cast acceptance, including any required CMM records.'},
 P23:{drawing:'Identify features to retain or change, casting condition and treatment. Bore-to-face or spline dimensions apply only where defined in the approved model.',check:'Bore alignment, splines and the inspection stages you choose.'},
 P24:{drawing:'Distinguish stock allowance from finished wall thickness so the irregular blank can be located.',check:'Exposed casting defects, plus the CMM or gauge reports you need.'},
 P25:{drawing:'Identify whether a complete model or sample is available, with the blank source and alloy condition.',check:'Agree incoming material verification, dimensional acceptance and any CMM checks.'},
 P26:{drawing:'Dimension any required walls and pockets, mating interfaces and permitted radius or thickness changes in the model.',check:'Stability, surface and dimensions for the polymer.'},
 P27:{drawing:'Include mating-part, thread and fastening specifications.',check:'Thread gauging, burrs and surface finish.'},
 P28:{drawing:'Identify the machining processes for each part number and any components that must fit together.',check:'Include batch-control and reporting requirements in the quotation request.'},
 P29:{drawing:'State the mounting arrangement and complete component thickness.',check:'Specify flatness or parallelism only where required, in the agreed conditioning, temperature and support state.'},
 P30:{drawing:'Include the finish specification and locate any required angled features from the mating datums.',check:'State flatness and hole-position limits, sampling and reporting requirements.'},
 P31:{drawing:'Show hidden threads or seals on the part and assembly drawings.',check:'Include runout and thread gauging where required. Actuation, leakage, force and cycle tests need separate procedures and limits.'},
 P32:{drawing:'Include the mating hole and assembly definition, with spring requirements where applicable.',check:'Specify thread gauging and surface finish as well as fit and alignment.'},
 P33:{drawing:'Mark seal faces, thin sections, alloy and temper on the drawing.',check:'Specify flatness and mounting-pattern limits alongside the batch acceptance plan.'},
 P34:{drawing:'State functional requirements and identify any components that must fit together.',check:'Define the first-article report contents and the features to check during production.'},
};
