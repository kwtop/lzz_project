import {productPhotograph} from './productPhotography';

export const cataloguePreview=(slug:string)=>productPhotograph(slug)||{};
