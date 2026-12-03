// Contact form backend: Turnstile verification, then one email through Resend.
// Stays disabled (503, form hidden) until all four variables exist. Secrets never reach the client.

export interface ContactEnv{
  readonly [name:string]:string|undefined;
  RESEND_API_KEY?:string;
  CONTACT_FROM?:string;
  TURNSTILE_SITE_KEY?:string;
  TURNSTILE_SECRET_KEY?:string;
  CONTACT_ORIGIN?:string;
}
type Fetcher=(input:string,init?:RequestInit)=>Promise<Response>;

const RECIPIENT='davidpigeon@hotmail.com';
const MAX_BODY_BYTES=16384;
const PROVIDER_TIMEOUT_MS=8000;
const unavailableFr='Le formulaire est momentanément indisponible. Écrivez à davidpigeon@hotmail.com.';

// Visitor-facing replies follow the page language; French stays the default.
const messages={
  fr:{refused:'Message refusé.',name:'Indiquez votre nom (100 caractères maximum).',email:'Indiquez une adresse courriel valide.',message:'Votre message doit contenir entre 10 et 5 000 caractères.',fields:'Vérifiez les champs indiqués.',token:'La vérification anti-spam est nécessaire. Réessayez.',verifyDown:'La vérification anti-spam est indisponible. Réessayez.',verifyFailed:'La vérification anti-spam a expiré ou échoué. Réessayez.',sendDown:'Le service d’envoi est indisponible. Réessayez ou écrivez-moi par courriel.',unavailable:unavailableFr,sent:'Votre message a été envoyé. Merci, au plaisir d’échanger avec vous !',unconfirmed:'L’envoi n’a pas pu être confirmé. Réessayez ou écrivez-moi par courriel.'},
  en:{refused:'Message refused.',name:'Enter your name (100 characters maximum).',email:'Enter a valid email address.',message:'Your message must be between 10 and 5,000 characters.',fields:'Check the highlighted fields.',token:'The spam check is required. Try again.',verifyDown:'The spam check is unavailable. Try again.',verifyFailed:'The spam check expired or failed. Try again.',sendDown:'The email service is unavailable. Try again or email me.',unavailable:'The form is temporarily unavailable. Email davidpigeon@hotmail.com.',sent:'Your message was sent. Thank you, I look forward to talking with you!',unconfirmed:'Sending could not be confirmed. Try again or email me.'}
} as const;

const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const configured=(env:ContactEnv)=>Boolean(env.RESEND_API_KEY&&env.CONTACT_FROM&&env.TURNSTILE_SITE_KEY&&env.TURNSTILE_SECRET_KEY);
const CONTROL_CHARS=/[\r\n\x00-\x1f]/;

async function limitedJSON(request:Request):Promise<unknown>{
  const reader=request.body?.getReader();
  if(!reader)throw new Error('body');
  const chunks:Uint8Array[]=[];let length=0;
  try{
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      length+=value.byteLength;
      if(length>MAX_BODY_BYTES){await reader.cancel();throw new Error('size')}
      chunks.push(value);
    }
  }finally{reader.releaseLock()}
  const bytes=new Uint8Array(length);let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function contactConfig(env:ContactEnv){
  const ready=configured(env);
  return json({ready,siteKey:ready?env.TURNSTILE_SITE_KEY:null});
}

// `origin` is the site's public origin (Railway terminates HTTPS at its proxy).
export async function handleContact(request:Request,env:ContactEnv,origin:string,sendRequest:Fetcher=fetch):Promise<Response>{
  const expectedOrigin=env.CONTACT_ORIGIN||origin;
  if(request.headers.get('Origin')!==expectedOrigin)return json({error:'Rechargez la page avant de réessayer.'},403);
  if(!configured(env))return json({error:unavailableFr},503);
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Format de message invalide.'},415);
  let body:unknown;
  try{body=await limitedJSON(request)}catch{return json({error:'Message invalide ou trop volumineux.'},400)}
  if(!body||typeof body!=='object'||Array.isArray(body))return json({error:'Message invalide.'},400);
  const {name,email,message,token,website,lang}=body as Record<string,unknown>;
  const m=messages[lang==='en'?'en':'fr'];
  if(website)return json({error:m.refused},400);

  const fields:Record<string,string>={};
  if(typeof name!=='string'||!name.trim()||name.length>100||CONTROL_CHARS.test(name))fields.name=m.name;
  if(typeof email!=='string'||email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||CONTROL_CHARS.test(email))fields.email=m.email;
  if(typeof message!=='string'||message.trim().length<10||message.length>5000)fields.message=m.message;
  if(Object.keys(fields).length)return json({error:m.fields,fields},400);
  if(typeof token!=='string'||!token||token.length>2048)return json({error:m.token},400);

  try{
    const validationResponse=await sendRequest('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
      body:JSON.stringify({secret:env.TURNSTILE_SECRET_KEY,response:token})
    });
    if(!validationResponse.ok)return json({error:m.verifyDown},503);
    const validation=await validationResponse.json() as {success?:boolean;hostname?:string;action?:string};
    if(validation.success!==true||validation.hostname!==new URL(expectedOrigin).hostname||validation.action!=='contact')return json({error:m.verifyFailed},400);

    const normalized={name:(name as string).trim(),email:(email as string).trim(),message:(message as string).trim()};
    // Same message + same token = same idempotency key: a retried request never sends twice.
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({...normalized,token})));
    const key=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
    const sent=await sendRequest('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
      headers:{'Content-Type':'application/json',Authorization:`Bearer ${env.RESEND_API_KEY}`,'Idempotency-Key':`portfolio-${key}`},
      body:JSON.stringify({from:env.CONTACT_FROM,to:[RECIPIENT],reply_to:normalized.email,subject:'Nouveau message — Portfolio David Pigeon',text:`Nom : ${normalized.name}\nCourriel : ${normalized.email}\n\n${normalized.message}`})
    });
    if(!sent.ok)return json({error:m.sendDown},502);
    const result=await sent.json() as {id?:unknown};
    if(typeof result.id!=='string'||!result.id)return json({error:m.unavailable},502);
    return json({ok:true,message:m.sent});
  }catch{return json({error:m.unconfirmed},502)}
}

// Public origin of a request behind a TLS-terminating proxy.
export function publicOrigin(request:Request,env:ContactEnv=process.env):string{
  if(env.CONTACT_ORIGIN)return env.CONTACT_ORIGIN;
  const url=new URL(request.url);
  const forwardedProto=request.headers.get('x-forwarded-proto')?.split(',')[0].trim();
  const protocol=forwardedProto==='https'?'https':forwardedProto==='http'?'http':url.protocol.replace(':','');
  const host=request.headers.get('x-forwarded-host')?.split(',')[0].trim()||request.headers.get('host')||url.host;
  return `${protocol}://${host}`;
}
