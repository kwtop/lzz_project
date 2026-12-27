import {photo} from './evidence';
import type {InteriorImage} from './pentaInteriors';

// Keep documentary originals separate from the editorial crops used on service pages.
export function workshopPhoto(id:string,alt?:string):InteriorImage {
 const {src,srcset,width,height,caption,alt:label}=photo(id);
 return {src,srcset,width,height,alt:alt||label,caption,origin:'original-photo'};
}

export function workshopCover(key:'floor'|'housings'):InteriorImage {
 const stem='/media/workshop-20261227/'+key;
 const floor=key==='floor';
 return {
  src:stem+'-1440.webp',srcset:[480,800,1200,1440].map(w=>stem+'-'+w+'.webp '+w+'w').join(', '),
  width:1440,height:floor?960:1080,origin:'image-reference',caption:'',
  alt:floor?'Aisle beside a row of enclosed machine tools':'A group of open aluminum housings on a workbench',
  sourceHref:photo(floor?'workshop-floor':'aluminum-housings').src,
 };
}

export const workshopViews:Record<string,string>={
 P00:'multi-feature-milling-operation',P01:'workshop-operators-2025',P02:'five-axis-operation',
 P03:'turning-operation',P04:'five-axis-machine-wide',P05:'turning-operation',P06:'turning-operation',
 P07:'turning-operation',P08:'multi-feature-milling-operation',P09:'multi-feature-milling-operation',
 P10:'turning-operation',P11:'five-axis-machine-wide',P12:'workshop-floor',P13:'workshop-floor',
 P14:'workshop-operators-2025',P15:'workshop-floor',P16:'five-axis-machine-wide',P17:'workshop-aisle',
 P18:'workshop-operators-2025',P19:'turning-operation',P20:'workshop-floor',P21:'workshop-operators-2025',
 P22:'workshop-floor',P23:'workshop-aisle',P24:'workshop-operators-2025',P25:'workshop-wide',
 P26:'workshop-aisle',P27:'turning-operation',P28:'milling-enclosure-operation',P29:'workshop-floor',
 P30:'multi-feature-milling-operation',P31:'turning-operation',P32:'turning-operation',P33:'workshop-wide',
 P34:'turning-operation',
};
