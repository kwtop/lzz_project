export type ContentImage = {evidence:string;caption:string};

const inspection:ContentImage={evidence:'cmm-room',caption:'Coordinate measuring machine in the LZZ workshop archive.'};

export const resourceImagePlan:Record<string,Record<string,ContentImage>>={
 'compare-cnc-machining-quotations':{'unresolved-items':inspection},
 'machined-prototype-approval-checklist':{
  evaluation:{evidence:'milling-enclosure-parts',caption:'Machined enclosures from the LZZ workshop archive.'},
  'batch-release':{evidence:'aluminum-housings',caption:'Machined aluminum housings from the LZZ workshop archive.'},
 },
 'cnc-process-selection':{accuracy:inspection},
 'prototype-vs-small-batch-cnc':{'section-2':inspection},
 'custom-cnc-parts-shipping-checklist':{
  'transport-title':{evidence:'shipment-2022-prepared-load',caption:'Prepared load from the November 2022 shipment archive.'},
  'delivery-package':{evidence:'shipment-2022-order-packing',caption:'Protected parts from the November 2022 packing archive.'},
 },
};
