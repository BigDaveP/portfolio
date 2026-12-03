import type {Metadata} from 'next';
import {mono,sans} from '@/lib/fonts';
import {EMAIL} from '@/lib/site';
import './not-found.css';

export const metadata:Metadata={
  title:'Page introuvable — David Pigeon',
  description:'Cette page n’existe pas. Le portfolio de David Pigeon, lui, est toujours là.',
  robots:{index:false}
};

// Any unmatched URL, in either language: French first, then a short English line.
export default function GlobalNotFound(){
  return(
    <html lang="fr-CA" className={`${sans.variable} ${mono.variable}`}>
      <body className="not-found">
        <a className="home" href="/" aria-label="David Pigeon, accueil">
          <svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M6 30V6H26M34 14V34H14" stroke="currentColor" strokeWidth="2.5"/><path d="M31 5h4v4h-4z" fill="#8caeff"/></svg>
          <span>David<br/>Pigeon</span>
        </a>
        <main>
          <p className="code">ERREUR 404</p>
          <h1>Cette page n’existe pas<span>.</span></h1>
          <p>Le lien est peut-être incomplet, ou la page a changé d’adresse. Le portfolio, lui, est toujours là.</p>
          <div className="links"><a href="/">Retour au portfolio</a><a href="/#projets">Voir les projets</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
          <div className="en" lang="en-CA">
            <p>This page doesn’t exist. The link may be incomplete or the page may have moved.</p>
            <div className="links"><a href="/en">Back to the English portfolio</a></div>
          </div>
        </main>
        <span className="code">© DAVID PIGEON</span>
      </body>
    </html>
  );
}
