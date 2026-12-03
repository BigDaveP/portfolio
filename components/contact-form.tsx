'use client';

import {useEffect,useRef,useState} from 'react';
import type {Dictionary,Locale} from '@/lib/i18n';
import {ArrowIcon} from './icons';

type Copy=Dictionary['contact'];
type StatusTone=''|'error'|'success';

interface Turnstile{
  render(target:string|HTMLElement,options:Record<string,unknown>):string;
  reset(id?:string):void;
}
declare global{interface Window{turnstile?:Turnstile}}

const TURNSTILE_SRC='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// The form stays hidden until the email service is configured (Resend + Turnstile):
// until then the mailto link above it is the way to write.
export function ContactForm({locale,copy}:{locale:Locale;copy:Copy}){
  const t=copy.status;
  const [ready,setReady]=useState(false);
  const [visible,setVisible]=useState(false);
  const [token,setToken]=useState('');
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState<{message:string;tone:StatusTone}>({message:'',tone:''});
  const formRef=useRef<HTMLFormElement>(null);
  const widgetRef=useRef<HTMLDivElement>(null);
  const widgetId=useRef<string|undefined>(undefined);
  const busyRef=useRef(false);

  useEffect(()=>{
    let cancelled=false;
    const report=(message:string,tone:StatusTone='')=>{if(!cancelled)setStatus({message,tone})};
    (async()=>{
      try{
        const response=await fetch('/api/contact-config',{signal:AbortSignal.timeout(8000)});
        if(!response.ok)return;
        const config=await response.json() as {ready?:boolean;siteKey?:string|null};
        if(cancelled||!config.ready||!config.siteKey)return;
        setVisible(true);
        const script=document.createElement('script');
        script.src=TURNSTILE_SRC;script.async=true;
        script.onerror=()=>report(t.scriptError,'error');
        script.onload=()=>{
          if(cancelled||!window.turnstile||!widgetRef.current)return;
          try{
            widgetId.current=window.turnstile.render(widgetRef.current,{
              sitekey:config.siteKey,action:'contact',theme:'dark',language:locale,size:'flexible',
              callback:(value:string)=>{setToken(value);if(!busyRef.current)report(t.canSend)},
              'expired-callback':()=>{setToken('');report(t.expired)},
              'error-callback':()=>{setToken('');report(t.verifyFailed,'error')}
            });
            setReady(true);report(t.start);
          }catch{report(t.unavailable,'error')}
        };
        document.head.append(script);
      }catch{/* The form stays hidden; the email link remains. */}
    })();
    return()=>{cancelled=true};
  },[locale,t]);

  async function onSubmit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    if(busy||!ready)return;
    if(!form.reportValidity())return;
    if(!token){setStatus({message:t.verify,tone:'error'});return}
    setBusy(true);busyRef.current=true;
    setStatus({message:t.inProgress,tone:''});
    const data=new FormData(form);
    try{
      const response=await fetch('/api/contact',{
        method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(22000),
        body:JSON.stringify({name:data.get('name'),email:data.get('email'),message:data.get('message'),website:data.get('website'),token,lang:locale})
      });
      const result=await response.json() as {message?:string;error?:string;fields?:Record<string,string>};
      if(!response.ok){
        for(const [field,message] of Object.entries(result.fields??{})){
          const input=form.elements.namedItem(field);
          if(input instanceof HTMLInputElement||input instanceof HTMLTextAreaElement){
            input.setCustomValidity(message);
            input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});
          }
        }
        form.reportValidity();
        throw new Error(result.error||t.failed);
      }
      form.reset();
      setStatus({message:result.message??'',tone:'success'});
    }catch(error){
      const err=error as Error;
      setStatus({message:err.name==='TimeoutError'?t.timeout:err.message==='Failed to fetch'?t.offline:err.message,tone:'error'});
    }finally{
      setBusy(false);busyRef.current=false;
      setToken('');
      if(widgetId.current!==undefined)window.turnstile?.reset(widgetId.current);
    }
  }

  return(
    <div className="contact-layout">
      <div className="contact-copy">
        <h3>{copy.heading[0]}<br/>{copy.heading[1]}</h3>
        <p>{copy.text}</p>
        <p className="contact-privacy" hidden={!visible}>{copy.privacy}</p>
      </div>
      <form ref={formRef} id="contact-form" className="contact-form" action="/api/contact" method="post" hidden={!visible} aria-busy={busy||undefined} onSubmit={onSubmit}>
        <div className="form-row">
          <div className="field"><label htmlFor="contact-name">{copy.name}</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100}/></div>
          <div className="field"><label htmlFor="contact-email">{copy.email}</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254}/></div>
        </div>
        <div className="field"><label htmlFor="contact-message">{copy.message}</label><textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={5000} required placeholder={copy.placeholder}/></div>
        <div className="form-trap" aria-hidden="true"><label htmlFor="contact-website">{copy.website}</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off"/></div>
        <div id="turnstile-widget" ref={widgetRef}/>
        <div className="form-actions">
          <button type="submit" id="contact-submit" className="pill-button" disabled={!ready||!token||busy}>
            {busy?t.sending:<>{copy.send} <ArrowIcon/></>}
          </button>
          <p id="contact-status" role="status" aria-live="polite" data-state={status.tone}>{status.message}</p>
        </div>
      </form>
    </div>
  );
}
