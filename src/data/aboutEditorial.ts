import catalog from './catalog.json';
import newsPhotos from './companyNewsMedia.json';

// Printed document details describe the archived source, not current validity.
const certificateAssets=catalog.companyAssets.filter(asset=>asset.source.includes('/certificate/'));
export const recognitionDocuments=[
 {title:'Practical training center for AI and precision manufacturing',kind:'Teaching partnership',description:'This plaque marks Lizhizao as a practical teaching base of the Zhejiang Institute of Mechanical & Electrical Engineering.',date:'November 2023',scope:'Education collaboration',width:1127,height:815},
 {title:'High-tech enterprise certificate (2023 archive)',kind:'Enterprise recognition',description:'Issued to Hangzhou Lizhizao Precision Machinery Co., Ltd., with seals from the Zhejiang science and technology, finance and tax authorities.',date:'Issued December 8, 2023 for three years. This copy is for historical reference. Contact us for current status.',scope:'High-tech enterprise recognition',width:650,height:456},
 {title:'Zhejiang science & technology SME',kind:'Provincial recognition',description:'Zhejiang’s provincial science and technology authority recognizes Lizhizao as a science and technology SME.',date:'No issue date shown on the document',scope:'Provincial enterprise recognition',width:549,height:776},
].map((document,i)=>({...document,image:certificateAssets[i].image,source:certificateAssets[i].source}));

export const aboutIllustrations={
 drawing:{stem:'/media/about-redesign-20261014/drawing-review',alt:'Pocketed metal component beside a drawing and an unbranded caliper',caption:'Drawing review'},
 inquiry:{stem:'/media/about-redesign-20261014/inquiry-parts',alt:'Machined housing, brass fitting and stepped shaft',caption:'Custom part forms'},
};
export const qualificationEmail='mailto:roger@lzz-cnc.com?subject='+encodeURIComponent('Supplier qualification documents')+'&body='+encodeURIComponent('Please send the current ISO 9001 certificate and scope for Hangzhou Lizhizao Precision Machinery Co., Ltd.\n\nProject / part reference:\nOther documents required:');
export const visitEmail='mailto:roger@lzz-cnc.com?subject='+encodeURIComponent('Workshop visit enquiry')+'&body='+encodeURIComponent('I would like to arrange a visit to your Hangzhou workshop.\n\nCompany:\nPreferred dates:\nParts or processes to discuss:');
export const photoById=(id:string)=>{const item=newsPhotos.find(photo=>photo.id===id);if(!item)throw new Error('Unknown news photograph: '+id);return item;};
type NewsSection={title:string;text:string;photos:string[];layout:'essay'|'pair'|'wide'};
export type NewsPlan={category:'Workshop & events'|'Team life';cover:string;hero:'wide'|'portrait';intro:string;sections:NewsSection[];extra?:string[]};
export const newsPlans:Record<string,NewsPlan>={
 'november-2025-hangzhou-lizhizao-group-activity':{category:'Team life',cover:'team-november-2025-01',hero:'wide',intro:"The LZZ team spent November 30, 2025, beside the water, sharing a barbecue and meal under a canopy. We took group photographs by the water and beneath the company activity banner.",sections:[
  {title:'A day beside the water',text:'The team gathered beneath the activity banner for a group photograph in the outdoor setting.',photos:['team-november-2025-02'],layout:'wide'},
  {title:'Around the barbecue and table',text:'Food was prepared at the barbecue and colleagues shared a meal beneath the canopy.',photos:['team-november-2025-03','team-november-2025-05'],layout:'pair'},
 ],extra:['team-november-2025-04']},
 'china-africa-west-lake-summit-2025':{category:'Workshop & events',cover:'china-africa-summit-01',hero:'wide',intro:"On November 19, 2025, LZZ representatives attended the China-Africa West Lake Summit in Hangzhou. Our display introduced our custom machining services with examples of machined components.",sections:[
  {title:'Introducing custom machining',text:"We used the LZZ display to introduce our custom machining work. Our representatives posed for photographs beside the display.",photos:['china-africa-summit-02','china-africa-summit-03'],layout:'pair'},
  {title:'Inside the conference hall',text:'The source collection also includes the conference hall and an event-backdrop photograph.',photos:['china-africa-summit-04','china-africa-summit-05'],layout:'essay'},
 ]},
 'may-2025-lzz-team-outing':{category:'Team life',cover:'team-may-2025-01',hero:'wide',intro:"We shared an outdoor meal under a canopy during the May 2025 team outing, then took photographs together along lantern-lit streets in the evening.",sections:[
  {title:'An outdoor meal together',text:'The daytime photographs show colleagues around the table beneath a canopy.',photos:['team-may-2025-02'],layout:'wide'},
  {title:'Evening streets and food stops',text:'Later photographs include a group portrait outside a building and a stop for food.',photos:['team-may-2025-03','team-may-2025-04'],layout:'essay'},
 ]},
 'australian-customer-workshop-visit-january-2025':{category:'Workshop & events',cover:'australian-visit-01',hero:'portrait',intro:"On January 7, 2025, an Australian customer visited our Hangzhou workshop to tour the CNC machines and discuss machined components with the LZZ team.",sections:[
  {title:'On the workshop floor',text:'The customer and LZZ team visited a CNC machine and gathered for photographs on the production floor.',photos:['australian-visit-04','australian-visit-02','australian-visit-05'],layout:'pair'},
  {title:'Looking closely at a component',text:'A component was examined on the workshop floor, with further discussion at the table shown in the opening photograph.',photos:['australian-visit-03'],layout:'essay'},
 ]},
 'lzz-team-outing-2024':{category:'Team life',cover:'team-2024-01',hero:'wide',intro:"Our 2024 team outing was a rainy day beside the water. We traveled by coach, shared a meal and gathered with umbrellas for a photograph beneath the company banner.",sections:[
  {title:'The journey and a shared meal',text:'The source photographs follow the coach trip and the meal during the outing.',photos:['team-2024-02','team-2024-03'],layout:'essay'},
  {title:'A day away from the machines',text:'Later photographs show a group portrait on the steps, a stop at the bumper cars and a walk through the visitor area.',photos:['team-2024-04','team-2024-05','team-2024-06'],layout:'essay'},
 ]},
};
