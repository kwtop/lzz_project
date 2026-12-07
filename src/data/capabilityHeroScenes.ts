import manifest from './capabilityHeroScenes.generated.json';
import {capabilityScene,type InteriorImage} from './pentaInteriors';

type HeroScene={kind:'overview'|'process'|'material'|'planning';label:string;image:InteriorImage};

export const capabilityHeroScene=(slug:string):HeroScene=>{
 const scene=manifest[slug as keyof typeof manifest]||manifest.overview;
 return {kind:scene.kind as HeroScene['kind'],label:scene.label,image:capabilityScene(slug)};
};
