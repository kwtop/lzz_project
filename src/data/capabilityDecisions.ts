import {manufacturingCapacity} from './factoryCapabilities';
/**
 * Buying guidance for the eight process/material pages, separate from the
 * source-backed grade, acceptance and order records. General selection advice
 * is conditional; it does not add stock, machine limits or test guarantees.
 */
export type CapabilityDecision = {feature:string;consider:string;reason:string};
export type CapabilityDecisionGuide = {
 lead:string;description:string;heading:string;intro:string;
 featureIntro:string;materialsIntro:string;
 decisions:[CapabilityDecision,CapabilityDecision,CapabilityDecision];
 links:{title:string;href:string}[];
};

export const capabilityDecisions:Record<string,CapabilityDecisionGuide>={
 'cnc-milling-service':{
  lead:"We mill pockets, mounting faces and hole patterns in custom housings and brackets, using the assembly datums to locate them.",
  description:'Custom CNC milling services in China for housings, brackets and pocketed parts. Plan corner radii, tool access and inspection from your drawing.',
  heading:'How your part shape guides milling',
  intro:"Mating surfaces tell us where to locate the part and which faces need to stay accessible.",
  featureIntro:"Deep pockets and small corner radii affect the tools we can use. With thin walls, we also plan where to support the workpiece during CNC milling.",
  materialsIntro:"Aluminum suits a lighter housing. We match grade and finish to the service conditions and the fit after treatment.",
  decisions:[
   {feature:'Pockets, slots and internal corners',consider:'Tool access and a usable corner radius',reason:'If your design allows a larger internal radius, we can use a sturdier cutter. Deep, narrow pockets may still need a slender tool.'},
   {feature:'Thin walls or broad mounting faces',consider:'Support during cutting and measurement',reason:'Clamping and cutting can distort thin walls. Good support keeps mating faces flat.'},
   {feature:'Holes and pockets on several faces',consider:'Additional setups or multi-axis access',reason:'Repositioning opens another face, and shared datums keep features aligned. Each cut’s shape decides whether the tool angle must change.'},
  ],
  links:[{title:'Aluminum machining',href:'/capabilities/aluminum-cnc-parts/'},{title:'Stainless steel machining',href:'/capabilities/stainless-steel-cnc-parts/'},{title:'Compare multi-axis access',href:'/capabilities/5-axis-cnc-machining/'}],
 },
 'aluminum-cnc-parts':{
  lead:"We machine lightweight aluminum housings, covers and structural components. When a finish adds thickness, we allow for it in the fit between parts.",
  description:'Aluminum CNC machining for housings, covers and structural parts. Compare alloy, temper, thin-wall support and finishing requirements for your drawing.',
  heading:'Choose aluminum for what the part does',
  intro:'Pick an alloy and temper that suit the job, then a finish that protects the mating faces.',
  featureIntro:"Recessed cavities reduce weight while leaving material for mounts and mating faces.",
  materialsIntro:"Consider 6061 for corrosion resistance, welding or anodized appearance, and 7075 when strength governs the design.",
  decisions:[
   {feature:'A housing or bracket with a weight target',consider:'Loads, section thickness and allowed deflection',reason:'Alloy and temper set the balance of strength, weight, corrosion resistance and finish.'},
   {feature:'Deep pockets and thin remaining walls',consider:'Stock removal, support and flatness',reason:'Heavy stock removal can leave walls sensitive to stress and clamping. Support and cutting order decide how tight a flatness limit can be.'},
   {feature:'Anodized parts with bores or sealing faces',consider:'The fit after the final treatment',reason:'Anodizing adds thickness, so a bore can end up undersize unless you mask it or we machine it oversize.'},
  ],
  links:[{title:'CNC milling for pockets and faces',href:'/capabilities/cnc-milling-service/'},{title:'CNC turning for round interfaces',href:'/capabilities/cnc-turning-service/'}],
 },
 'cnc-turning-service':{
  lead:"We turn shafts, sleeves and fittings around a shared axis, with secondary milling for features such as flats, slots and cross-holes.",
  description:'CNC turning services for shafts, bushings and fittings in Hangzhou, China. Review deep bores, shoulders and cross-holes before requesting a quote.',
  heading:'Choose the route around the axis',
  intro:'Tool reach and support decide which features we can cut in one setup.',
  featureIntro:"A shared axis ties fitted diameters, shoulders and bores to the same assembly reference.",
  materialsIntro:"The grade affects chip control, tool wear and finish. Service conditions and any sealing or contact role narrow the choice.",
  decisions:[
   {feature:'Stepped diameters, shoulders and threads',consider:'Turning as the starting operation',reason:'One datum axis gives a common reference for machining and measurement.'},
   {feature:'A round body with flats or cross-holes',consider:'Turning followed by secondary machining',reason:'Tooling and access decide whether off-axis cuts fit in the same setup or need another.'},
   {feature:'A long shaft, thin sleeve or deep bore',consider:'Support and internal tool reach',reason:'Wall thickness, support and bore reach limit the fit or runout we can hold.'},
  ],
  links:[{title:'Stainless shafts and fittings',href:'/capabilities/stainless-steel-cnc-parts/'},{title:'Copper and brass components',href:'/capabilities/copper-brass-cnc-parts/'},{title:'Secondary CNC milling',href:'/capabilities/cnc-milling-service/'}],
 },
 '5-axis-cnc-machining':{
  lead:`LZZ operates ${manufacturingCapacity.fiveAxisMachines} five-axis machines in Hangzhou for multi-face components, angled features and curved geometries, from prototypes to small production runs.`,
  description:`5-axis CNC machining in Hangzhou, China. We use ${manufacturingCapacity.fiveAxisMachines} machines for complex parts. Tolerances and inspection depend on the feature and setup.`,
  heading:'When changing the tool direction helps',
  intro:"Setups differ in tool reach, clearance and how well they carry datums from face to face.",
  featureIntro:'In five-axis machining, we choose between indexed positioning and simultaneous motion based on how the cutter must approach each surface.',
  materialsIntro:"When we plan how to remove the stock, we take into account the alloy, its hardness, any treatment and the required condition of the finished surfaces.",
  decisions:[
   {feature:'A few accessible faces in different directions',consider:'Several setups or indexed positioning',reason:'Fixed angles may suffice if each face stays accessible and the datums can be transferred.'},
   {feature:'Several angled faces or difficult side access',consider:'A multi-axis positioning review',reason:'Rotating the part can open side access, within fixture, tool and spindle clearance.'},
   {feature:'A continuous curved or blade-like surface',consider:'Whether orientation must change along the cut',reason:'A blade contour may need a changing tool angle to reach the root without interference.'},
  ],
  links:[{title:'CNC milling and additional setups',href:'/capabilities/cnc-milling-service/'},{title:'Aluminum parts and finishing',href:'/capabilities/aluminum-cnc-parts/'},{title:'Stainless material requirements',href:'/capabilities/stainless-steel-cnc-parts/'}],
 },
 'casting-machining':{
  lead:"We machine bores, seal seats and mounting faces on cast housings and pump bodies, leaving the other surfaces as cast. We can work with castings you supply after reviewing the blanks and drawings.",
  description:'Finish machining for customer-supplied castings in Hangzhou, China. Send blank and part drawings for a review of bore fits, stock allowance and inspection.',
  heading:'Decide which surfaces need machining',
  intro:'Accepting the raw casting and checking the finished part are two different steps.',
  featureIntro:'Where the drawing allows, we leave ribs and outer surfaces as cast and machine only fitted interfaces.',
  materialsIntro:'Blank variation, coating and heat treatment affect how much stock is available to reach the final dimensions.',
  decisions:[
   {feature:'Ribs and an outer shape that can stay as-cast',consider:'Machining only the functional faces',reason:'Marking as-cast surfaces keeps machining focused on bores and mating faces.'},
   {feature:'A bore or flange close to the blank surface',consider:'Machining allowance and blank variation',reason:'Shifted locating surfaces or blank variation can leave too little stock at a finished interface.'},
   {feature:'Several fitted interfaces on an irregular body',consider:'A consistent locating and inspection scheme',reason:'The fixture needs stable contacts on the blank and usable references for measuring the finished part.'},
  ],
  links:[{title:'CNC milling of finished interfaces',href:'/capabilities/cnc-milling-service/'},{title:'Aluminum alloy and finish review',href:'/capabilities/aluminum-cnc-parts/'}],
 },
 'stainless-steel-cnc-parts':{
  lead:"For stainless steel shafts, fittings and locking components, we review the load and operating environment with you before settling on a grade.",
  description:'Stainless steel CNC machining for shafts, fittings and locking parts. Review grade selection, service environment, machining sequence and final treatment.',
  heading:'Match the stainless grade to its use',
  intro:'The service environment and mating faces decide the grade. Condition and treatment follow from there.',
  featureIntro:"For stainless steel shafts, flanges and locking pins, specify the diameters that control the fit and the surfaces that must stand up to wear or corrosion in service.",
  materialsIntro:'304 suits general use, while 316 or 316L handles harsher exposure. Check the actual medium, temperature and surface treatment.',
  decisions:[
   {feature:'A fitting exposed to moisture or chemicals',consider:'Exposure and surface condition',reason:'Corrosion resistance depends on chemical concentration and surface condition as well as grade.'},
   {feature:'Many threads, small features or deep bores',consider:'Machinability alongside service requirements',reason:'Tool access, work hardening and deburring can change the cutting sequence.'},
   {feature:'A fitted shaft, locking pin or treated surface',consider:'The condition at final acceptance',reason:'Hardness, treatment and mating dimensions interact. Functional tests aren’t included unless requested.'},
  ],
  links:[{title:'CNC turning of shafts and fittings',href:'/capabilities/cnc-turning-service/'},{title:'CNC milling of secondary features',href:'/capabilities/cnc-milling-service/'}],
 },
 'copper-brass-cnc-parts':{
  lead:"On copper and brass contacts, connectors and fittings, we pay particular attention to the surfaces that carry current, transfer heat or form a seal.",
  description:'Copper and brass CNC machining for contacts, connectors and fittings. Compare functional needs, alloy selection, burr control and dimensions after plating.',
  heading:'Let the functional surface guide the alloy',
  intro:'Copper and brass behave differently. What the part does decides which grade, surfaces and treatment we review most closely.',
  featureIntro:"Identify the contact surfaces where a copper or brass part carries current or transfers heat. For a fluid connection, show the threads and the faces that form the seal.",
  materialsIntro:"Compare conductivity, machinability, corrosion exposure and material restrictions before choosing the alloy and finish.",
  decisions:[
   {feature:'An electrical contact or current-carrying part',consider:'A high-conductivity copper grade, such as C11000',reason:'Alloy, condition, contact area and plating affect conduction. Tell us the current and test conditions.'},
   {feature:'A heat-transfer part or mating thermal surface',consider:'Material properties and the contacting faces',reason:'Fit, contact area and coatings affect heat transfer, so only the assembled part shows real performance.'},
   {feature:'A threaded connector or fluid fitting',consider:'A machinable brass grade, if the application allows',reason:"C36000 machines well if the fluid and material rules allow it. Burrs and plating both affect the thread."},
  ],
  links:[{title:'CNC turning for connectors and fittings',href:'/capabilities/cnc-turning-service/'},{title:'CNC milling for blocks and passages',href:'/capabilities/cnc-milling-service/'}],
 },
 'plastic-machined-parts':{
  lead:"We mill and turn plastic guides, bushings, insulators and housings from solid stock in Hangzhou. No mold is needed for a prototype or a short run.",
  description:'Plastic CNC machining in China for custom guides, bushings, housings and insulators. Compare PEEK and PTFE fits, working loads and inspection conditions.',
  heading:'Choose the polymer for the working conditions',
  intro:'Several polymers may machine to the same shape but behave differently in the assembly. Start with the job the part must do.',
  featureIntro:"We review mating surfaces and fits for the loads and environment the plastic part will see in service.",
  materialsIntro:"We review the polymer grade and fillers against your wear, chemical exposure and insulation requirements. Allow for any dimensional changes caused by temperature or moisture.",
  decisions:[
   {feature:'A guide, bushing or sliding interface',consider:'POM or nylon grades, checked against the load and fit',reason:'Contact pressure, motion and temperature affect wear and deformation, so check the fit under real load.'},
   {feature:'An insulator or chemically exposed component',consider:'The specific medium and material requirements',reason:'Insulation, chemical resistance and temperature limits vary by grade and filler.'},
   {feature:'Close fits in changing temperature or humidity',consider:'Dimensional stability and measurement conditions',reason:'Measured size depends on temperature and conditioning, especially for moisture-sensitive grades such as nylon.'},
  ],
  links:[{title:'CNC milling for pockets and mounting faces',href:'/capabilities/cnc-milling-service/'},{title:'CNC turning for bushings and sleeves',href:'/capabilities/cnc-turning-service/'}],
 },
};
