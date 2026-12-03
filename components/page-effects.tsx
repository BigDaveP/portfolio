'use client';

import {useEffect} from 'react';
import {createSectionMotion} from '@/lib/motion';

// Page-wide effects that need the DOM: section entrances, the scroll progress bar,
// the hero parallax and the marquee, which pauses off screen and in hidden tabs.
export function PageEffects(){
  useEffect(()=>{
    const motion=createSectionMotion();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const progress=document.querySelector<HTMLElement>('.scroll-progress');
    const portrait=document.querySelector<HTMLElement>('.hero-portrait');
    const marquee=document.querySelector<HTMLElement>('.marquee');
    const track=document.querySelector<HTMLElement>('.marquee-track');
    const controller=new AbortController(),{signal}=controller;

    let ticking=false;
    const onScroll=()=>{
      if(ticking)return;
      ticking=true;
      requestAnimationFrame(()=>{
        const max=document.documentElement.scrollHeight-window.innerHeight;
        if(progress)progress.style.transform=`scaleX(${max?window.scrollY/max:0})`;
        if(portrait&&!reduced.matches&&window.scrollY<window.innerHeight)portrait.style.translate=`0 ${window.scrollY*.12}px`;
        ticking=false;
      });
    };
    window.addEventListener('scroll',onScroll,{passive:true,signal});
    onScroll();

    let marqueeVisible=true;
    const updateMarquee=()=>{if(track)track.style.animationPlayState=marqueeVisible&&!document.hidden?'running':'paused'};
    const marqueeObserver=new IntersectionObserver(([entry])=>{marqueeVisible=entry.isIntersecting;updateMarquee()},{threshold:0});
    if(marquee)marqueeObserver.observe(marquee);
    document.addEventListener('visibilitychange',updateMarquee,{signal});

    return()=>{controller.abort();marqueeObserver.disconnect();motion?.destroy()};
  },[]);
  return null;
}
