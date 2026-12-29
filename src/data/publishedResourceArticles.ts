import type {MarkdownInstance} from 'astro';
import type {InteriorImage} from './pentaInteriors';

export type ResourceArticleCategory = 'technical-guides' | 'ordering';
interface ArticleFrontmatter {
 sourceId:string;
 category:ResourceArticleCategory;
 slug:string;
 title:string;
 seoTitle:string;
 description:string;
 published?:string;
 replacesGuide?:boolean;
 image:InteriorImage;
 sources:string[];
}

export type PublishedArticle=MarkdownInstance<ArticleFrontmatter>&{href:string};
const drafts=Object.values(import.meta.glob<MarkdownInstance<ArticleFrontmatter>>('../content/resource-articles/*.md',{eager:true}));
const routes=new Set<string>();
const sourceIds=new Set<string>();

const articles:PublishedArticle[]=drafts.map(draft=>{
 const {category,slug,sourceId,title,seoTitle,description,published,image,sources}=draft.frontmatter;
 if(!['technical-guides','ordering'].includes(category)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||!/^(?:G\d{2}-A[12]|WB-T\d+-N\d+)$/.test(sourceId)){
  throw new Error('Invalid resource article route or source ID: '+draft.file);
 }
 if(!title?.trim()||!seoTitle?.trim()||!description?.trim()||(!draft.frontmatter.replacesGuide&&!/^\d{4}-\d{2}-\d{2}$/.test(published||''))||
    !image?.src?.startsWith('/media/')||!image.alt?.trim()||!image.caption?.trim()||!image.origin||image.width<=0||image.height<=0||
    !Array.isArray(sources)||sources.some(source=>!source.startsWith('https://'))){
  throw new Error('Incomplete resource article metadata: '+draft.file);
 }
 const href='/resources/'+category+'/'+slug+'/';
 if(routes.has(href)||sourceIds.has(sourceId))throw new Error('Duplicate publication: '+sourceId+' '+href);
 routes.add(href);
 sourceIds.add(sourceId);
 return {...draft,href};
}).sort((a,b)=>(b.frontmatter.published||'').localeCompare(a.frontmatter.published||'')||a.frontmatter.sourceId.localeCompare(b.frontmatter.sourceId));

// Revised technical guides keep their directory position and URL, but supply the current cover.
export const revisedTechnicalCovers=Object.fromEntries(articles
 .filter(({frontmatter})=>frontmatter.replacesGuide&&frontmatter.category==='technical-guides')
 .map(({frontmatter})=>[frontmatter.slug,frontmatter.image]));
export const publishedResourceArticles=articles.filter(item=>!item.frontmatter.replacesGuide);
export function guidePublications(category:ResourceArticleCategory,guides:{slug:string}[]){
 const matches=articles.filter(item=>item.frontmatter.category===category);
 const existing=new Set(guides.map(item=>item.slug));
 for(const {frontmatter:entry} of matches){
  if(existing.has(entry.slug)!==!!entry.replacesGuide)throw new Error('Unexpected guide replacement: '+entry.slug);
 }
 return matches;
}
