import {capabilityPage} from './capabilityDesign';
import type {CheckRow} from './serviceReading';

export const orderConditions="Order from 1 piece. Production typically takes 7–14 business days once we confirm your drawing and order. That includes finishing, but not shipping time. See your quote for the schedule.";
export const materialGuide='/resources/technical-guides/material-and-finish-checklist/';
export const processSlugs=['cnc-milling-service','cnc-turning-service','5-axis-cnc-machining','casting-machining'];
export const materialSlugs=['aluminum-cnc-parts','stainless-steel-cnc-parts','copper-brass-cnc-parts','plastic-machined-parts'];
// Consolidate the former drawing/inspection paragraphs into the matching
// decision row. Unchanged fields continue to come from the original plan.
type AcceptanceEdit=Partial<CheckRow>;
const acceptanceEdits:Record<string,Record<string,AcceptanceEdit>>={
 'cnc-milling-service':{
  'Faces & mounting holes':{drawing:'Assembly datums, mounting faces, hole positions, bore fits and relationships between faces.',inspection:'Measuring methods, and the dimensions and positions we record from your datums.'},
  'Pockets & thin walls':{drawing:'Pocket depths, minimum walls, internal radii, tool access and any radius or geometry changes allowed.'},
  'Finish & protected areas':{drawing:'Finish, masking, cosmetic faces and dimensions that apply before or after treatment.',inspection:'Finish acceptance stage and finishing records. Cleanliness, chemical-contact or ESD tests need their own procedures.'},
 },
 'cnc-turning-service':{
  'Diameters & axial lengths':{inspection:'Measuring methods, acceptance limits, and the diameter and axial results we record under your measuring conditions.'},
  'Datum axis & runout':{drawing:'Datum references, surfaces sharing an axis, assembly controls and off-axis features located from the turned datum axis.',inspection:'Locating method and the runout or positional results to record.'},
 },
 '5-axis-cnc-machining':{
  'Profiles & contours':{drawing:'Current 3D model revision, datum scheme, surface profile and acceptable tool marks.',inspection:'Measurement method, surfaces compared with the model and recorded profile results.'},
  'Features across faces':{inspection:'Locating method and recorded position results for features reached across faces.'},
 },
 'casting-machining':{
  'Incoming blank':{drawing:'Alloy, standard, condition, machining allowance and acceptable blank variation.',inspection:'Blank supplier, incoming measurement methods, material records and responsibility for rejected blanks.'},
  'Bores & mounting datums':{inspection:'Where to measure the irregular blank and the finished part, and which interface results to record.'},
 },
 'aluminum-cnc-parts':{
  'Walls & datum faces':{drawing:'Alloy, temper, wall thickness, stock dimensions, mounting datums and fixture support.',inspection:'Flatness method, and how thin sections are held for measuring.'},
  'Bores & sealing interfaces':{inspection:'Dimensional checks and records for mating interfaces. Pressure, leak or vehicle-performance tests need separate procedures, limits and responsibility.'},
  'Surface treatment':{inspection:'Judge the finish after final treatment, and list any material or finishing records you need.'},
 },
 'stainless-steel-cnc-parts':{
  'Diameters & runout':{inspection:'Locating setup, measurement methods and recorded diameter or runout results.'},
  'Threads & sliding features':{drawing:'Thread designation, engagement, grooves, sealing or sliding surfaces and mating components.',inspection:'Thread gauges, fit checks, burr limits and acceptable handling marks.'},
 },
 'copper-brass-cnc-parts':{
  'Threads & sealing faces':{inspection:'Thread gauges, dimensional measurement methods and burr checks for contact or sealing surfaces. Pressure tests need separate criteria.'},
  'Contact & plated surfaces':{inspection:'Post-plating dimensional records, with separate methods and limits for conductivity or thermal tests.'},
 },
 'plastic-machined-parts':{
  'Fits, walls & inserts':{drawing:'Press fits, inserts, hole positions, thin walls, deep pockets and assembly loads.',inspection:'Measuring methods, records and limits for dimensions and flatness at your stated temperature, moisture and conditioning.'},
 },
 'starting-with-a-sample':{
  'First-part review':{inspection:'Test or measuring method, limits, records and first-part approver, settled before repeat production starts.'},
 },
};
const acceptanceExtras:Record<string,CheckRow[]>={
 '5-axis-cnc-machining':[{feature:'Traceability & final end use',drawing:'End use, any export rules that apply, and the material or part traceability you need.',inspection:'Traceability documents and acceptance records for the current model revision.'}],
};
export const scopeQuestions:Record<string,number[]>={
 'cnc-milling-service':[1,2], 'cnc-turning-service':[1,2], '5-axis-cnc-machining':[3],
 'casting-machining':[2,3], 'aluminum-cnc-parts':[1,3], 'stainless-steel-cnc-parts':[0,2],
 'copper-brass-cnc-parts':[0,3], 'plastic-machined-parts':[1,3],
};
export const studyLinks:Record<string,{href:string;title:string;text:string}>={
 'cnc-milling-service':{href:'/machined-parts/machining-examples/two-stage-cnc-milling/',title:'Two milling operations on one part',text:"Two milling operations on one part, with guidance on locating it after repositioning."},
 'cnc-turning-service':{href:'/machined-parts/machining-examples/turning-then-milling-cylindrical-parts/',title:'Turning followed by milling',text:"How a secondary milling setup locates features from a turned body."},
 '5-axis-cnc-machining':{href:'/machined-parts/machining-examples/five-axis-machining-multi-face-parts/',title:'Multi-face machining setup',text:"Rotary workholding and cutter access around a multi-face part."},
 'aluminum-cnc-parts':{href:'/machined-parts/machining-examples/milling-a-pocketed-enclosure-form/',title:'Milling a pocketed enclosure',text:"Cutter access to a pocketed enclosure and its mating interfaces."},
 'copper-brass-cnc-parts':{href:'/machined-parts/machining-examples/custom-metal-parts-batch-examples/',title:'Metal part collection',text:"Threaded and turned part forms, each with its own material requirements."},
 'plastic-machined-parts':{href:'/machined-parts/machining-examples/custom-plastic-parts-ptfe-pom-pe-acrylic/',title:'Polymer part collection',text:"Solid-polymer parts and coated components, with their different material requirements."},
};
export function revisedCapability(slug:string){
 const page=capabilityPage(slug);
 const selected=scopeQuestions[slug]||[];
 const acceptanceChecks=[...page.plan.checks.map(row=>({...row,...acceptanceEdits[slug]?.[row.feature]})),...(acceptanceExtras[slug]||[])];
 return {...page,acceptanceChecks,scopeQuestions:selected.map(index=>page.plan.questions[index]),study:studyLinks[slug]};
}
export type RevisedCapability=ReturnType<typeof revisedCapability>;

export const prototypeApproval=[
 {stage:'Decide what to test',input:'Current STEP or IGES model and drawing revision. Fit, assembly, appearance or a function to check.',method:'Mark fixed mating interfaces, mounting datums and clearances. Note open design decisions and approved material or finish alternatives.',result:'A confirmed revision, what the prototype checks and the decisions it supports.'},
 {stage:'Make the confirmed version',input:'Material, condition, finish, prototype quantity and critical interfaces.',method:'Before machining, settle the measurements, locating fixtures, test procedures and acceptance limits. Pressure or vehicle tests need their own procedure and someone to run them.',result:'The prototype and the dimensional or functional records you asked for.'},
 {stage:'Review and approve',input:'Measured interfaces, fit or test results and any remaining issues.',method:'Tell us who approves. We note acceptance, deviations and changes for the next revision.',result:'A written approval or change list. Approve the revision before the next prototype or batch.'},
];
export const batchReleaseFields=[
 ['Part identity','Part number, units and current model / drawing revision. If files conflict, tell us which one controls.'],
 ['Quantity and dates','Quantity per line item, requested dates and destination. Give expected repeat demand as a forecast, not as part of the order.'],
 ['Material and finish','Exact grade, condition, stock form, treatment and approved alternatives for every part number.'],
 ['Appearance and packing','Cosmetic faces, protected fits, edges, part identification and packaging requirements for each item.'],
 ['Shared interfaces','Which parts fit together, their datums and the inspection results that decide assembly fit.'],
];
export const sampleReview=[
 ['Retain','Overall dimensions, functional faces, mating parts and the features to keep.'],
 ['Resolve','Wear, damage, hidden geometry, unknown material or treatment, and requested changes.'],
 ['Approve','The intended fit, material, finish, model and drawing revision, and acceptance requirements for the new part.'],
];
export const sampleOutputs=[
 {stage:'Sample review',input:'Photos, overall dimensions, mating parts and any drawings. Mark wear, damage and changes.',output:'A list of features to keep, open questions and measurements we need. Photos help us get started.',approval:'Before we rebuild anything, confirm what we review and measure.'},
 {stage:'Geometry measurement and reconstruction',input:'The sample and measurements or scanning needed for accessible and hidden geometry, including datum relationships.',output:'The confirmed model and 2D / 3D drawings, with tolerances, material, finish and mating-fit requirements.',approval:'Which files and formats your quote covers, and who can approve them.'},
 {stage:'Approved manufacturing definition',input:'Reviewed geometry, material, condition, finish, tolerances and acceptance requirements.',output:'The approved model / drawing revision and a first-part acceptance plan.',approval:'You approve the model and drawing before machining. Repeat production waits for the first-part review.'},
];
