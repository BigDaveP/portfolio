import type {ImageLoader} from 'next/image';

// Sanity's CDN resizes and picks WebP/AVIF at the edge, so next/image skips the Node optimizer.
export const sanityImageLoader:ImageLoader=({src,width,quality})=>{
  const url=new URL(src);
  url.searchParams.set('w',String(width));
  url.searchParams.set('q',String(quality??75));
  url.searchParams.set('auto','format');
  url.searchParams.set('fit','max');
  return url.toString();
};
