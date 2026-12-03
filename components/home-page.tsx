import Image from 'next/image';
import {getDictionary,type Locale} from '@/lib/i18n';
import {EMAIL,GITHUB_URL,LINKEDIN_URL} from '@/lib/site';
import {getProjects,getStack} from '@/lib/content';
import {ContactForm} from './contact-form';
import {BrandSymbol,EnvelopeIcon,GitHubIcon,LinkedInIcon} from './icons';
import {PageEffects} from './page-effects';
import {ProjectGrid} from './project-grid';
import {Services} from './services';
import {SiteHeader} from './site-header';
import {StructuredData} from './structured-data';

function SectionMeta({items}:{items:readonly string[]}){
  return <div className="section-meta"><span>{items[0]}</span><span>{items[1]}</span></div>;
}

// A heading whose lines unmask one after another (see lib/motion.ts).
function MotionHeading({lines,muted=[],accent,as:Tag='h2'}:{lines:readonly string[];muted?:readonly string[];accent?:string;as?:'h2'|'p'}){
  return(
    <Tag className="motion-heading">
      {lines.map((line,index)=>(
        <span key={line} className="motion-line"><span>{line}{accent&&index===lines.length-1&&!muted.length?<span className="accent">{accent}</span>:null}</span></span>
      ))}
      {muted.map(line=><span key={line} className="motion-line is-muted"><span>{line}</span></span>)}
    </Tag>
  );
}

function HeroName(){
  const glyphs=(word:string)=>[...word].map((letter,index)=>(
    <span key={index} className="name-clip"><span className="name-glyph" style={{'--letter':index} as React.CSSProperties}>{letter}</span></span>
  ));
  return(
    <h1 className="hero-name" aria-label="David Pigeon">
      <span className="first-name" aria-hidden="true">{glyphs('DAVID')}</span>
      <span className="last-name" aria-hidden="true">{glyphs('PIGEON')}</span>
    </h1>
  );
}

export async function HomePage({locale}:{locale:Locale}){
  const t=getDictionary(locale);
  const [projects,stack]=await Promise.all([getProjects(locale),getStack(locale)]);
  const year=new Date().getFullYear();
  const marquee=t.marquee.map(word=><span key={word}>{word} <b>/</b> </span>);

  return(
    <>
      <StructuredData locale={locale} projects={projects} stack={stack}/>
      <a className="skip-link" href="#apropos">{t.nav.skip}</a>
      <div className="scroll-progress" aria-hidden="true"/>
      <SiteHeader locale={locale} nav={t.nav}/>
      <main>
        <section className="hero" id="accueil" aria-label={t.hero.label}>
          <Image className="hero-portrait" src="/assets/david-pigeon.png" quality={90} alt={t.hero.portraitAlt} width={1672} height={941} sizes="100vw" preload fetchPriority="high"/>
          <div className="hero-shade" aria-hidden="true"/>
          <div className="opening-frame" aria-hidden="true"><i/><i/></div>
          <HeroName/>
          <div className="hero-side mono"><span>{year}</span><i/><span>{t.hero.side}</span></div>
          <div className="hero-intro">
            <span className="mono">{t.hero.role}</span>
            <p>{t.hero.intro[0]}<br/>{t.hero.intro[1]}<br/>{t.hero.intro[2]}</p>
            <a className="hero-discover" href="#projets">{t.hero.discover} <span className="discover-line" aria-hidden="true"/></a>
          </div>
          <div className="hero-note mono">{t.hero.note[0]}<br/>{t.hero.note[1]}</div>
        </section>

        <section className="about section-pad" id="apropos">
          <SectionMeta items={t.about.meta}/>
          <div className="about-layout">
            <div className="about-marker" aria-hidden="true"><BrandSymbol/></div>
            <div>
              <MotionHeading lines={t.about.title} accent="."/>
              <div className="about-copy reveal">{t.about.copy.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div>
              <a className="text-link" href="#stack">{t.about.stackLink}<span aria-hidden="true">+</span></a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true"><div className="marquee-track"><span>{marquee}</span><span>{marquee}</span></div></div>

        <section className="projects section-pad" id="projets">
          <SectionMeta items={t.projects.meta}/>
          <div className="section-heading">
            <MotionHeading lines={t.projects.title}/>
            <div>
              <p>{t.projects.lead[0]}<br/>{t.projects.lead[1]}</p>
              <p className="project-preview-hint">
                <span className="hint-hover">{t.projects.hintHover[0]}<br/>{t.projects.hintHover[1]}</span>
                <span className="hint-touch">{t.projects.hintTouch[0]}<br/>{t.projects.hintTouch[1]}</span>
              </p>
              <span className="mono">{t.projects.kinds}</span>
            </div>
          </div>
          <ProjectGrid projects={projects} copy={t.projects}/>
        </section>

        <section className="expertise section-pad" id="expertises">
          <SectionMeta items={t.expertise.meta}/>
          <div className="expertise-layout">
            <div className="expertise-title"><MotionHeading lines={t.expertise.title} muted={t.expertise.titleMuted}/><p>{t.expertise.lead}</p></div>
            <Services services={t.expertise.services}/>
          </div>
        </section>

        <section className="stack section-pad" id="stack">
          <SectionMeta items={t.stack.meta}/>
          <div className="section-heading"><MotionHeading lines={t.stack.title} accent="."/><p>{t.stack.lead}</p></div>
          <div className="stack-groups">
            {stack.map(group=>(
              <div key={group.id} className="stack-row reveal">
                <div className="stack-label"><span className="mono">{group.label}</span><h3>{group.title}</h3></div>
                <div className="tech-list">
                  {group.technologies.map(tech=>(
                    <div key={tech.id} className="tech">
                      {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG logos, nothing to optimize */}
                      <img src={tech.logo} alt="" width={46} height={46} loading="lazy" decoding="async"/>
                      <span>{tech.name}{tech.note?<> <small>{tech.note}</small></>:null}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="philosophy section-pad">
          <span className="mono">{t.philosophy.kicker}</span>
          <p className="motion-heading">
            <span className="motion-line"><span>{t.philosophy.quote[0]}</span></span>
            <span className="motion-line"><span>{t.philosophy.quote[1]}<em>{t.philosophy.quote[2]}</em></span></span>
          </p>
          <div className="philosophy-bottom">
            <span>{t.philosophy.bottom[0]}<br/>{t.philosophy.bottom[1]}</span>
            <span className="signature-lockup" aria-hidden="true"><BrandSymbol/></span>
          </div>
        </section>

        <footer className="contact section-pad" id="contact">
          <SectionMeta items={t.contact.meta}/>
          <div className="contact-main">
            <h2 className="motion-heading">
              <span className="motion-line"><span>{t.contact.title[0]}<span className="accent">?</span></span></span>
              <span className="motion-line"><span>{t.contact.title[1]}<span className="accent">.</span></span></span>
            </h2>
            <a className="contact-orb" href={`mailto:${EMAIL}`}><span>{t.contact.orb[0]}<br/>{t.contact.orb[1]}</span><EnvelopeIcon/></a>
          </div>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="social-links">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer me" aria-label={`GitHub ${t.contact.newTab}`}><GitHubIcon/><span>GitHub</span></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me" aria-label={`LinkedIn ${t.contact.newTab}`}><LinkedInIcon/><span>LinkedIn</span></a>
          </div>
          <ContactForm locale={locale} copy={t.contact}/>
          <div className="footer-bottom mono">
            <span>© {year} DAVID PIGEON</span>
            <span>{t.contact.footer[0]}</span>
            <a href="#accueil">{t.contact.footer[1]} <span aria-hidden="true">+</span></a>
          </div>
          <div className="footer-name" aria-hidden="true">DAVID PIGEON</div>
        </footer>
      </main>
      <PageEffects/>
    </>
  );
}
