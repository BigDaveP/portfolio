import {defineQuery} from 'next-sanity';

// Both languages come back; lib/content.ts keeps the requested one, on the server.
// Order follows the Studio's drag-and-drop lists.
export const PROJECTS_QUERY=defineQuery(`*[_type=="project"]|order(orderRank){
  "id":_id,
  name,
  url,
  filter,
  display,
  category,
  role,
  collaboration,
  "image":image{alt,"url":asset->url,"width":asset->metadata.dimensions.width,"height":asset->metadata.dimensions.height},
  "preview":preview.asset->url
}`);

export const STACK_QUERY=defineQuery(`*[_type=="stackGroup"]|order(orderRank){
  "id":_id,
  label,
  title,
  "technologies":technologies[]->{"id":_id,name,"logo":logo.asset->url,note}
}`);
