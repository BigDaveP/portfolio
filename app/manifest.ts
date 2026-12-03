import type {MetadataRoute} from 'next';

export default function manifest():MetadataRoute.Manifest{
  return{
    name:'David Pigeon — Développeur web Fullstack',
    short_name:'David Pigeon',
    description:'Portfolio de David Pigeon, développeur web Fullstack.',
    start_url:'/',
    display:'browser',
    background_color:'#080f20',
    theme_color:'#080f20',
    lang:'fr-CA',
    icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml'}]
  };
}
