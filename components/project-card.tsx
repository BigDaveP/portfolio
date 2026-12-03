'use client';

import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import type {Project} from '@/lib/content';
import type {Dictionary} from '@/lib/i18n';
import {sanityImageLoader} from '@/lib/sanity-image';
import {ArrowIcon,PlayIcon,StopIcon} from './icons';

type CardLabels=Dictionary['projects']['card'];
type PreviewState='idle'|'playing'|'error';

export interface PreviewControls{
  active:boolean;
  explicit:boolean;
  canHover:()=>boolean;
  start(explicit:boolean):void;
  stop():void;
}

const hostOf=(url:string)=>new URL(url).hostname.replace('www.','');

// One card per project. Its silent site tour (WebM) loads only on demand, and only one plays at a time.
export function ProjectCard({project,labels,preview}:{project:Project;labels:CardLabels;preview:PreviewControls}){
  const videoRef=useRef<HTMLVideoElement>(null);
  const mediaRef=useRef<HTMLDivElement>(null);
  const suppressHover=useRef(false);
  const [state,setState]=useState<PreviewState>('idle');
  const {active,explicit,stop}=preview;

  useEffect(()=>{
    const video=videoRef.current;
    if(!video||!active)return;
    let cancelled=false;
    if(!video.getAttribute('src'))video.src=project.preview;
    video.muted=true;
    video.currentTime=0;
    video.play()
      .then(()=>{if(!cancelled)setState('playing')})
      .catch(()=>{if(!cancelled){setState('error');stop()}});
    return()=>{cancelled=true;video.pause();setState(previous=>previous==='error'?previous:'idle')};
  },[active,project.preview,stop]);

  // A preview that scrolls out of view stops.
  useEffect(()=>{
    const media=mediaRef.current;
    if(!active||!media)return;
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()},{threshold:0});
    observer.observe(media);
    return()=>observer.disconnect();
  },[active,stop]);

  const playing=active&&state==='playing';
  const name=project.name;
  const buttonLabel=playing?`${labels.stop} ${name}`:state==='error'?`${labels.retryPreview} ${name}`:`${labels.preview} ${name}`;
  const imageClass=project.display==='cover'?'':project.display;

  return(
    <article
      className={`project-card reveal${playing?' is-previewing':''}`}
      data-category={project.filter}
      data-preview="true"
      onKeyDown={event=>{if(event.key==='Escape'&&active){event.preventDefault();stop();suppressHover.current=true}}}
      onBlur={event=>{
        const card=event.currentTarget;
        requestAnimationFrame(()=>{if(active&&explicit&&!card.contains(document.activeElement))stop()});
      }}
    >
      <div
        ref={mediaRef}
        className="project-media"
        onPointerEnter={()=>{if(preview.canHover()&&!suppressHover.current)preview.start(false)}}
        onPointerLeave={()=>{suppressHover.current=false;if(active&&!explicit)stop()}}
      >
        <a className="project-image-link" href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <div className={`project-image ${imageClass}`}>
            <Image loader={sanityImageLoader} src={project.image.url} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"/>
            <video ref={videoRef} className="project-film" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}/>
          </div>
        </a>
        <button
          className="preview-toggle"
          type="button"
          aria-label={buttonLabel}
          aria-pressed={playing}
          onClick={()=>{
            if(active&&explicit){stop();suppressHover.current=true}
            else{suppressHover.current=false;setState('idle');preview.start(true)}
          }}
        >
          {playing?<StopIcon/>:<PlayIcon/>}
          <span>{playing?labels.stopLabel:state==='error'?labels.retry:labels.previewLabel}</span>
        </button>
      </div>
      <a className="project-caption-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name}, ${labels.open}`}>
        <div className="project-info"><h3>{project.name}</h3><span className="project-type mono">{project.category}</span></div>
        <div className="project-contribution"><p>{project.role}</p>{project.collaboration?<span>{project.collaboration}</span>:null}</div>
        <div className="project-caption mono"><span>{hostOf(project.url)}</span><span className="project-visit">{labels.visit} <ArrowIcon/></span></div>
      </a>
    </article>
  );
}
