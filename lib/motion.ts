// Section entrances: rules draw, titles unmask and website captures open from their centre.
// Everything is visible without JavaScript; the boot script hides targets before first paint
// only when this controller can run, so nothing shows, vanishes, then replays.

export interface SectionMotion{
  observe(root?:ParentNode):void;
  release(root:Node):void;
  destroy():void;
}

const EASE='cubic-bezier(0.16, 1, 0.3, 1)';
export const MOTION_SELECTOR='.section-meta, .motion-heading, .about-marker, .about-copy, .section-heading > div, .section-heading > p, .expertise-title > p, .project-card, .service, .stack-row, .philosophy-bottom, .contact-orb, .contact-layout';

let current:SectionMotion|null=null;
export const getSectionMotion=()=>current;

type Frames=Keyframe[];

export function createSectionMotion():SectionMotion|null{
  if(typeof window==='undefined'||!('IntersectionObserver' in window)||!Element.prototype.animate)return null;
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const seen=new WeakSet<Element>(),pending=new Set<Element>(),active=new Map<Element,Set<Animation>>();
  const controller=new AbortController(),{signal}=controller;

  function animate(owner:Element,element:Element|null,frames:Frames,duration=560,delay=0){
    if(!element)return;
    const animation=element.animate(frames,{duration,delay,easing:EASE,fill:'backwards'});
    if(!active.has(owner))active.set(owner,new Set());
    active.get(owner)!.add(animation);
    animation.finished.catch(()=>{}).finally(()=>{
      const group=active.get(owner);
      group?.delete(animation);
      if(!group?.size){active.delete(owner);owner.removeAttribute('data-motion-state')}
    });
  }

  function settle(element:Element){
    observer.unobserve(element);
    pending.delete(element);
    seen.add(element);
    element.setAttribute('data-motion-entered','');
    for(const animation of active.get(element)??[])animation.cancel();
    active.delete(element);
    element.removeAttribute('data-motion-state');
  }

  function enter(element:Element){
    observer.unobserve(element);pending.delete(element);seen.add(element);
    element.setAttribute('data-motion-entered','');
    if(preference.matches||document.hidden||element.contains(document.activeElement))return;
    (element as HTMLElement).dataset.motionState='entering';
    if(element.matches('.motion-heading')){
      element.querySelectorAll('.motion-line > span').forEach((line,index)=>{
        animate(element,line,[{transform:'translateY(112%)'},{transform:'translateY(0)'}],720,Math.min(index*85,255));
      });
    }else if(element.matches('.project-card')){
      animate(element,element.querySelector('.project-media'),[
        {clipPath:'inset(42% 0 42% 0)',transform:'translateY(22px)'},
        {clipPath:'inset(0% 0 0% 0)',transform:'translateY(0)'}
      ],760);
      animate(element,element.querySelector('.project-caption-link'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],440,130);
    }else if(element.matches('.section-meta')||element.matches('.about-marker')){
      animate(element,element,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],element.matches('.about-marker')?700:640);
    }else if(element.matches('.stack-row')){
      animate(element,element.querySelector('.stack-label'),[{opacity:0,transform:'translateX(-16px)'},{opacity:1,transform:'translateX(0)'}],460);
      element.querySelectorAll('.tech').forEach((tech,index)=>animate(element,tech,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],460,index*55));
    }else{
      animate(element,element,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],element.matches('.service')?420:520);
    }
  }

  const observer=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{if(isIntersecting)enter(target)});
  },{threshold:0,rootMargin:'0px 0px -7% 0px'});

  // If the boot script gave up (or never hid anything), targets are already on screen:
  // mark them entered instead of hiding and replaying them.
  const staticMode=()=>preference.matches||!document.documentElement.classList.contains('motion-ready');

  function observe(root:ParentNode=document){
    root.querySelectorAll(MOTION_SELECTOR).forEach(element=>{
      if(seen.has(element)||pending.has(element))return;
      if(staticMode()){seen.add(element);element.setAttribute('data-motion-entered','');return}
      pending.add(element);observer.observe(element);
    });
  }
  function release(root:Node){
    for(const element of [...pending,...active.keys()])if(root.contains(element))settle(element);
  }

  preference.addEventListener('change',()=>{
    document.documentElement.classList.toggle('motion-ready',!preference.matches);
    if(preference.matches){for(const element of [...pending,...active.keys()])settle(element)}
    else observe();
  },{signal});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)for(const element of [...active.keys()])settle(element);
  },{signal});
  document.addEventListener('focusin',({target})=>{
    for(const element of [...pending,...active.keys()])if(target instanceof Node&&element.contains(target))settle(element);
  },{signal});

  const motion:SectionMotion={
    observe,
    release,
    destroy(){controller.abort();observer.disconnect();if(current===motion)current=null}
  };
  current=motion;
  // Tells the boot script's load check that entrances are running.
  (window as Window&{portfolioMotion?:SectionMotion}).portfolioMotion=motion;
  observe();
  return motion;
}
