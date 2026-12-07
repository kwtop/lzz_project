import manifest from './siteImages.generated.json';
import {evidence,photo} from './evidence';
import additional from './additionalMedia.generated.json';
import newsImages from './companyNewsMedia.json';
import type {InteriorImage} from './pentaInteriors';

export type SiteImageId=keyof typeof manifest;

// The old IDs still identify placement. Original media and its description
// travel together so a replacement cannot inherit details from a rendered scene.
const photoByPlacement:Partial<Record<SiteImageId,string>>={
 'casting-machining':'milling-enclosure-operation',
 'copper-turning':'brass-plugs',
 'small-batch-planning':'metal-turned-batch',
 'quotation-comparison':'visitor-part-discussion',
 'critical-feature-review':'multi-feature-milling-parts',
 'process-selection':'multi-feature-milling-operation',
 'sample-definition':'visitor-part-discussion',
 'home-machining':'milling-enclosure-operation',
 'home-drawing-review':'visitor-part-discussion',
 'home-setup':'two-stage-first',
 'home-tooling':'five-axis-operation',
 'home-inspection':'cmm-room',
 'home-project-support':'visitor-part-discussion',
 'service-milling':'milling-enclosure-operation',
 'service-turning':'turning-operation',
 'service-five-axis':'five-axis-machine-wide',
 'service-aluminum':'aluminum-housings',
 'service-casting':'milling-enclosure-operation',
 'service-brass':'metal-brass-batch',
 'service-polymer':'plastic-ptfe-batch',
 'service-prototype':'milling-enclosure-parts',
 'service-small-batch':'metal-turned-batch',
 'guide-rfq':'visitor-part-discussion',
 'guide-quotations':'visitor-part-discussion',
 'guide-sample-approval':'cmm-detail',
 'guide-prototype-batch':'milling-enclosure-parts',
 'guide-packing':'shipment-2022-order-packing',
 'guide-process-selection':'turning-operation',
 'guide-critical-features':'multi-feature-milling-parts',
 'guide-materials':'finish-coated-bars',
 'factory-aisle':'workshop-wide',
 'workshop-craft':'workshop-operators-2025',
 'cnc-equipment':'workshop-wide',
 'inspection-room':'cmm-room',
 'packing-bench':'shipment-2022-order-packing',
 'brass-presentation':'brass-plugs',
 'enclosures-presentation':'aluminum-housings',
 'turned-presentation':'metal-turned-batch',
 'inspection-workbench':'cmm-detail',
 'home-immersive-cnc':'milling-enclosure-operation',
 'inner-parts-scene':'aluminum-housings',
 'inner-factory-scene':'workshop-wide',
 'inner-resources-scene':'visitor-part-discussion',
 'inner-about-scene':'workshop-operators-2025',
 'two-stage-inspection':'cmm-detail',
 'turn-mill-inspection':'cmm-detail',
};

const originalFiles:Partial<Record<SiteImageId,InteriorImage>>={
 'service-stainless':{
  src:'/media/Custom-CNC-Turned-Stainless-Steel-Components-Manufacturer-and-Precision-Shaft-Supplier-1764816944325--cacdc81da0.webp',
  width:800,height:800,alt:'Circular flanged components with bores, a handle and separate screws',caption:'Flanged components from the parts archive.',origin:'original-photo',
 },
 'impeller-machining':{
  src:'/media/source-details/impeller-machining-original.webp',
  width:500,height:559,alt:'A cutter above the curved blades of an impeller on a tilted rotary fixture',caption:'Impeller machining setup.',origin:'original-photo',
 },
 'news-visit-machine':{
  src:'/media/company-visit-20261030/customer-at-machine-original.jpg',
  width:1279,height:1706,alt:'A visitor beside a CNC machine',caption:'Workshop visit at a CNC machine.',origin:'original-photo',
 },
};

const frames:Partial<Record<SiteImageId,{video:keyof typeof additional.videos;width:number;height:number;alt:string}>>={
 'pom-gear-reference':{video:'plastic-pom-gears',width:480,height:853,alt:'Dark polymer gears from the workshop video'},
 'pe-guide-reference':{video:'plastic-pe-guides',width:480,height:853,alt:'Machined polymer guide pieces from the workshop video'},
 'acrylic-panel-reference':{video:'plastic-acrylic-parts',width:480,height:853,alt:'Clear acrylic pieces from the workshop video'},
 'cleaned-metal-reference':{video:'metal-cleaned-parts',width:360,height:640,alt:'Metal parts shown in the workshop handling video'},
 'peek-components-reference':{video:'peek-parts',width:480,height:847,alt:'Machined PEEK pieces from the workshop video'},
};

export function siteImage(id:SiteImageId):InteriorImage{
 const record=manifest[id];
 const sourceId=photoByPlacement[id]||('sourceId' in record?record.sourceId:undefined);
 if(sourceId&&evidence[sourceId]){
  const {src,srcset,width,height,alt,caption,kind}=photo(sourceId);
  return {id,src,srcset,width,height,alt,caption,origin:kind};
 }
 const file=originalFiles[id];
 if(file)return {id,...file};
 const frame=frames[id];
 if(frame)return {id,src:additional.videos[frame.video].poster,width:frame.width,height:frame.height,alt:frame.alt,caption:'Frame from the original workshop video.',origin:'original-video-frame'};
 if(id==='news-visit-reframed'){
  const original=newsImages.find(image=>image.id==='australian-visit-03');
  if(original)return {id,src:original.src,srcset:original.srcset,width:original.width,height:original.height,alt:original.caption,caption:original.caption,origin:'original-photo'};
 }
 throw new Error('No original media registered for placement '+id);
}
