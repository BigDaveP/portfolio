'use client';

import {useEffect,useRef} from 'react';
import type {Dictionary} from '@/lib/i18n';

const EASE='cubic-bezier(.16,1,.3,1)';

interface PanelState{summary:HTMLElement;panel:HTMLElement;expanded:boolean;animation:Animation|null}

// Exclusive accordion. Native <details name> works without JavaScript; once hydrated,
// the panels animate both ways and exclusivity is kept while a sibling closes.
export function Services({services}:{services:Dictionary['expertise']['services']}){
  const rootRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const root=rootRef.current;
    if(!root)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const details=[...root.querySelectorAll<HTMLDetailsElement>('details.service')];
    const states=new Map<HTMLDetailsElement,PanelState>();
    const controller=new AbortController(),{signal}=controller;

    const settle=(detail:HTMLDetailsElement)=>{
      const state=states.get(detail)!;
      detail.open=state.expanded;
      state.panel.style.height='';
      state.panel.style.opacity='';
      state.animation?.cancel();
      state.animation=null;
    };

    const toggle=(detail:HTMLDetailsElement,expanded:boolean)=>{
      const state=states.get(detail)!;
      if(state.expanded===expanded)return;
      const height=detail.open?state.panel.getBoundingClientRect().height:0;
      const opacity=detail.open?getComputedStyle(state.panel).opacity:'0';
      state.animation?.cancel();
      state.expanded=expanded;
      detail.dataset.expanded=String(expanded);
      state.summary.setAttribute('aria-expanded',String(expanded));
      state.panel.setAttribute('aria-hidden',String(!expanded));
      state.panel.inert=!expanded;
      if(reduced.matches){settle(detail);return}
      detail.open=true;
      state.panel.style.height=`${height}px`;
      const target=expanded?state.panel.scrollHeight:0;
      const animation=state.panel.animate([
        {height:`${height}px`,opacity},
        {height:`${target}px`,opacity:expanded?1:0}
      ],{duration:expanded?320:240,easing:EASE,fill:'both'});
      state.animation=animation;
      animation.onfinish=()=>{if(state.animation===animation)settle(detail)};
    };

    details.forEach(detail=>{
      const summary=detail.querySelector<HTMLElement>('summary'),panel=detail.querySelector<HTMLElement>('.service-panel');
      if(!summary||!panel)return;
      detail.removeAttribute('name');
      summary.setAttribute('aria-controls',panel.id);
      summary.setAttribute('aria-expanded',String(detail.open));
      detail.dataset.expanded=String(detail.open);
      panel.setAttribute('aria-hidden',String(!detail.open));
      panel.inert=!detail.open;
      states.set(detail,{summary,panel,expanded:detail.open,animation:null});
      summary.addEventListener('click',event=>{
        event.preventDefault();
        const opening=!states.get(detail)!.expanded;
        if(opening)details.forEach(other=>{if(other!==detail&&states.has(other))toggle(other,false)});
        toggle(detail,opening);
      },{signal});
    });
    reduced.addEventListener('change',()=>{if(reduced.matches)states.forEach((_,detail)=>settle(detail))},{signal});
    return()=>controller.abort();
  },[]);

  return(
    <div className="services" ref={rootRef}>
      {services.map((service,index)=>(
        <details key={service.title} name="expertise" open={index===0} className="service reveal">
          <summary><h3>{service.title}</h3><span className="toggle" aria-hidden="true"/></summary>
          <div className="service-panel" id={`expertise-panel-${index}`}>
            <div className="service-description"><p>{service.text}</p><span className="mono">{service.tags}</span></div>
          </div>
        </details>
      ))}
    </div>
  );
}
