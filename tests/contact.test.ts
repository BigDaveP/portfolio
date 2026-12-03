import {describe,expect,it} from 'vitest';
import {contactConfig,handleContact,publicOrigin,type ContactEnv} from '@/lib/contact';

const origin='https://portfolio.example';
const env:ContactEnv={RESEND_API_KEY:'test-resend-secret',CONTACT_FROM:'David <portfolio@example.com>',TURNSTILE_SITE_KEY:'public-site-key',TURNSTILE_SECRET_KEY:'test-turnstile-secret'};
const body={name:'Jean Test',email:'jean@example.com',message:'Un projet de boutique en ligne.',token:'challenge-token',website:''};
const validated={success:true,hostname:'portfolio.example',action:'contact'};

const request=(payload:unknown=body,headers:Record<string,string>={})=>new Request(`${origin}/api/contact`,{
  method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...headers},body:JSON.stringify(payload)
});
const noNetwork=async():Promise<Response>=>{throw new Error('must not call providers')};

describe('contact configuration',()=>{
  it('reports unavailable without exposing secrets',async()=>{
    expect(await contactConfig({}).json()).toEqual({ready:false,siteKey:null});
    expect(await contactConfig(env).json()).toEqual({ready:true,siteKey:'public-site-key'});
  });

  it('returns 503 and calls no provider when unconfigured',async()=>{
    let called=false;
    const response=await handleContact(request(),{},origin,async()=>{called=true;return new Response()});
    expect(response.status).toBe(503);
    expect(called).toBe(false);
  });
});

describe('contact validation',()=>{
  it('rejects other origins',async()=>{
    expect((await handleContact(request(body,{Origin:'https://attacker.example'}),env,origin,noNetwork)).status).toBe(403);
  });

  it.each([
    ['null body',null],
    ['array body',[]],
    ['header injection in name',{...body,name:'\r\ninject'}],
    ['invalid email',{...body,email:'invalid'}],
    ['message too short',{...body,message:'short'}],
    ['honeypot filled',{...body,website:'bot'}],
    ['missing token',{...body,token:''}],
    ['oversized token',{...body,token:'x'.repeat(2049)}],
    ['body over 16 KB',{...body,message:'x'.repeat(17000)}]
  ])('returns 400 for %s without network calls',async(_label,payload)=>{
    expect((await handleContact(request(payload),env,origin,noNetwork)).status).toBe(400);
  });

  it('returns 415 for non-JSON content',async()=>{
    expect((await handleContact(request(body,{'Content-Type':'text/plain'}),env,origin,noNetwork)).status).toBe(415);
  });

  it('answers in English when the page is English',async()=>{
    const response=await handleContact(request({...body,email:'invalid',lang:'en'}),env,origin,noNetwork);
    expect((await response.json() as {fields:{email:string}}).fields.email).toBe('Enter a valid email address.');
  });
});

describe('contact delivery',()=>{
  it.each([
    {success:false},
    {...validated,hostname:'attacker.example'},
    {...validated,action:'signup'}
  ])('blocks email when Turnstile says %o',async validation=>{
    let calls=0;
    const response=await handleContact(request(),env,origin,async url=>{calls++;expect(url).toMatch(/siteverify$/);return Response.json(validation)});
    expect(response.status).toBe(400);
    expect(calls).toBe(1);
  });

  it('sends one plain-text email to David with the visitor as reply-to',async()=>{
    const calls:{url:string;init?:RequestInit}[]=[];
    const response=await handleContact(request(),env,origin,async(url,init)=>{
      calls.push({url,init});
      return Response.json(calls.length===1?validated:{id:'email-test-id'});
    });
    expect(response.status).toBe(200);
    expect((await response.json() as {ok:boolean}).ok).toBe(true);
    expect(calls).toHaveLength(2);
    expect(JSON.parse(calls[0].init!.body as string).secret).toBe(env.TURNSTILE_SECRET_KEY);
    const email=JSON.parse(calls[1].init!.body as string);
    expect(email.to).toEqual(['davidpigeon@hotmail.com']);
    expect(email.reply_to).toBe(body.email);
    expect(email.text).toMatch(/Un projet de boutique/);
    expect(email.html).toBeUndefined();
    const headers=calls[1].init!.headers as Record<string,string>;
    expect(headers.Authorization).toBe(`Bearer ${env.RESEND_API_KEY}`);
    expect(headers['Idempotency-Key']).toMatch(/^portfolio-[a-f0-9]{64}$/);
  });

  it('never reports success when a provider fails or times out',async()=>{
    expect((await handleContact(request(),env,origin,async()=>{throw new Error('timeout')})).status).toBe(502);
    let calls=0;
    expect((await handleContact(request(),env,origin,async()=>++calls===1?Response.json(validated):Response.json({error:'provider failure'},{status:429}))).status).toBe(502);
    expect((await handleContact(request(),env,origin,async()=>Response.json({},{status:503}))).status).toBe(503);
  });
});

describe('publicOrigin',()=>{
  it('uses the forwarded protocol and host behind Railway’s proxy',()=>{
    const proxied=new Request('http://10.0.0.5:8080/api/contact',{headers:{host:'portfolio.example','x-forwarded-proto':'https'}});
    expect(publicOrigin(proxied,{})).toBe('https://portfolio.example');
  });
  it('prefers CONTACT_ORIGIN when set',()=>{
    expect(publicOrigin(new Request('http://internal/api/contact'),{CONTACT_ORIGIN:'https://davidpweb.ca'})).toBe('https://davidpweb.ca');
  });
});
