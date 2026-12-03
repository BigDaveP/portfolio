import {createClient} from 'next-sanity';
import {apiVersion,dataset,projectId} from './env';

// Published content only, read through Sanity's CDN. The dataset is public: no token on the site.
export const client=createClient({projectId,dataset,apiVersion,useCdn:true,perspective:'published'});

// Pages stay pre-rendered; a change published in the Studio goes live within this delay.
export const REVALIDATE_SECONDS=60;
