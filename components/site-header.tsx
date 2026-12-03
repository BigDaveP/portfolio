'use client';

import {useCallback,useEffect,useRef,useState} from 'react';
import type {Dictionary,Locale} from '@/lib/i18n';
import {localePath} from '@/lib/i18n';
import {BrandSymbol,EnvelopeIcon} from './icons';

const MOBILE_BREAKPOINT=760;
const SECTION_LINKS=[['apropos','about'],['projets','projects'],['expertises','expertise'],['stack','stack']] as const;

export function SiteHeader({locale,nav}:{locale:Locale;nav:Dictionary['nav']}){
  const [open,setOpen]=useState(false);
  const buttonRef=useRef<HTMLButtonElement>(null);
  const otherLocale:Locale=locale==='fr'?'en':'fr';
  const switchHref=localePath[otherLocale];

  const close=useCallback(()=>setOpen(false),[]);

  useEffect(()=>{
    if(!open)return;
    const onResize=()=>{if(window.innerWidth>MOBILE_BREAKPOINT)close()};
    const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape'){close();buttonRef.current?.focus()}};
    window.addEventListener('resize',onResize);
    document.addEventListener('keydown',onKey);
    return()=>{window.removeEventListener('resize',onResize);document.removeEventListener('keydown',onKey)};
  },[open,close]);

  // After a mobile jump, move focus to the target section so keyboard and screen reader users follow.
  function followLink(event:React.MouseEvent<HTMLAnchorElement>){
    close();
    const hash=event.currentTarget.hash;
    const target=hash?document.querySelector<HTMLElement>(hash):null;
    if(!target)return;
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true});
  }

  return(
    <>
      <header className="site-header">
        <a className="wordmark" href="#accueil" aria-label={nav.home}><BrandSymbol/><span className="brand-name">David<br/>Pigeon</span></a>
        <nav aria-label={nav.main}>
          {SECTION_LINKS.map(([id,key])=><a key={id} href={`#${id}`}>{nav[key]}</a>)}
          <a className="lang-switch" href={switchHref} hrefLang={otherLocale} lang={otherLocale} aria-label={nav.switchLabel}>{nav.switchShort}</a>
        </nav>
        <a className="header-contact" href="#contact">{nav.headerContact}<EnvelopeIcon/></a>
        <button ref={buttonRef} className="menu-button" type="button" aria-label={open?nav.closeMenu:nav.openMenu} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(value=>!value)}>
          Menu <span>{open?'−':'+'}</span>
        </button>
      </header>
      <nav id="mobile-nav" className="mobile-nav" aria-label={nav.mobile} hidden={!open}>
        {SECTION_LINKS.map(([id,key])=><a key={id} href={`#${id}`} onClick={followLink}>{nav[key]}</a>)}
        <a href="#contact" onClick={followLink}>{nav.contact}</a>
        <a className="lang-switch" href={switchHref} hrefLang={otherLocale} lang={otherLocale}>{nav.switchLong}</a>
      </nav>
    </>
  );
}
