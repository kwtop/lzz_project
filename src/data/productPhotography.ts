import sources from './productSourceMedia.generated.json';
import additional from './additionalMedia.generated.json';
import {listingSource,primaryReferenceIds} from './productIdentity';

export type ProductPhotograph={id:string;src:string;srcset?:string;width:number;height:number;nativeWidth:number;alt:string;caption:string;origin:string;sourceHref:string;sourceLabel:string;background?:'transparent';quality?:'low-resolution'};

export function productPhotograph(slug:string):ProductPhotograph|undefined{
 const source=sources[slug as keyof typeof sources];
 if(!source)return;
 const listing=listingSource(slug),primaryId=primaryReferenceIds[slug];
 const primary=primaryId?additional.photos[primaryId]:undefined;
 const origin=primary?.kind||(listing.origin==='source-listing'?'original-photo':listing.origin);
 const frame=primary||(source.backgroundEdited?{...listing,srcset:undefined}:source);
 const {src,srcset,width,height}=frame;
 return {
  id:source.id,src,srcset,width,height,nativeWidth:width,origin,
  alt:primary?.caption||listing.alt,caption:primary?.caption||listing.alt,
  sourceHref:src,sourceLabel:'Open image',quality:source.id==='P04'?'low-resolution':undefined,
 };
}
