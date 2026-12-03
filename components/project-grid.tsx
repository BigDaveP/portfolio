'use client';

import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import type {Dictionary,Locale} from '@/lib/i18n';
import {projects,type ProjectFilter} from '@/lib/projects';
import {getSectionMotion} from '@/lib/motion';
import {ArrowIcon} from './icons';
import {ProjectCard,type PreviewControls} from './project-card';

type Filter='all'|ProjectFilter;
const FILTERS:Filter[]=['all','hospitality','business','digital'];
const COLLAPSED_COUNT=6;
const isFilter=(value:string|null):value is Filter=>FILTERS.includes(value as Filter);
const pad=(value:number)=>String(value).padStart(2,'0');

interface ActivePreview{name:string;explicit:boolean}

export function ProjectGrid({locale,copy}:{locale:Locale;copy:Dictionary['projects']}){
  const [filter,setFilter]=useState<Filter>('all');
  const [expanded,setExpanded]=useState(false);
  const [active,setActive]=useState<ActivePreview|null>(null);
  const gridRef=useRef<HTMLDivElement>(null);
  const hoverRef=useRef<()=>boolean>(()=>false);

  const visibleProjects=useMemo(()=>projects.filter(project=>filter==='all'||project.filter===filter),[filter]);
  const shown=expanded?visibleProjects.length:Math.min(COLLAPSED_COUNT,visibleProjects.length);

  // A shared link opens the same selection (?filter=…).
  useEffect(()=>{
    const requested=new URLSearchParams(window.location.search).get('filter');
    if(isFilter(requested)&&requested!=='all')setFilter(requested);
  },[]);

  // Previews: hover only with a fine pointer and motion allowed; stop when the page hides.
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const hover=matchMedia('(hover:hover) and (pointer:fine)');
    hoverRef.current=()=>hover.matches&&!reduced.matches;
    const controller=new AbortController(),{signal}=controller;
    const stopAll=()=>setActive(null);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll()},{signal});
    window.addEventListener('pagehide',stopAll,{signal});
    reduced.addEventListener('change',stopAll,{signal});
    document.querySelector('.menu-button')?.addEventListener('click',stopAll,{signal});
    return()=>controller.abort();
  },[]);

  // New cards enter like the rest of the page.
  useEffect(()=>{
    if(gridRef.current)getSectionMotion()?.observe(gridRef.current);
  },[filter,expanded]);

  function selectFilter(next:Filter){
    if(gridRef.current)getSectionMotion()?.release(gridRef.current);
    setActive(null);
    setFilter(next);
    setExpanded(false);
    const url=new URL(window.location.href);
    if(next==='all')url.searchParams.delete('filter');else url.searchParams.set('filter',next);
    window.history.replaceState(window.history.state,'',url);
  }

  function toggleExpanded(){
    const collapsing=expanded;
    setExpanded(!expanded);
    if(collapsing){
      setActive(null);
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('projets')?.scrollIntoView({behavior:reduced?'instant':'smooth'});
    }
  }

  const stop=useCallback(()=>setActive(null),[]);
  const controlsFor=(name:string):PreviewControls=>({
    active:active?.name===name,
    explicit:active?.name===name&&active.explicit,
    canHover:()=>hoverRef.current(),
    start:(explicit:boolean)=>setActive({name,explicit}),
    stop
  });

  return(
    <>
      <div className="project-filters" role="group" aria-label={copy.filterLabel}>
        {FILTERS.map(value=>(
          <button key={value} type="button" className={filter===value?'active':undefined} aria-pressed={filter===value} onClick={()=>selectFilter(value)}>
            {copy.filters[value]}
          </button>
        ))}
      </div>
      <div id="project-grid" ref={gridRef} className="project-grid" data-expanded={expanded}>
        {visibleProjects.map(project=>(
          <ProjectCard key={project.name} project={project} locale={locale} labels={copy.card} preview={controlsFor(project.name)}/>
        ))}
      </div>
      <div className="project-bottom">
        <span id="project-count" className="mono" role="status" aria-live="polite">{`${pad(shown)} / ${pad(visibleProjects.length)} ${copy.count}`}</span>
        {visibleProjects.length>COLLAPSED_COUNT?(
          <button id="show-projects" type="button" className="pill-button" aria-controls="project-grid" aria-expanded={expanded} onClick={toggleExpanded}>
            {expanded?copy.showLess:copy.showAll.replace('{n}',String(visibleProjects.length))} <span aria-hidden="true">{expanded?'−':'+'}</span>
          </button>
        ):null}
      </div>
      <p className="more-work">{copy.more}<a href="#contact">{copy.moreLink} <ArrowIcon/></a></p>
    </>
  );
}
