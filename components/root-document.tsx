import type {ReactNode} from 'react';
import type {Locale} from '@/lib/i18n';
import {bootScript} from '@/lib/boot-script';
import {mono,sans} from '@/lib/fonts';
import '@/app/styles.css';

export function RootDocument({locale,children}:{locale:Locale;children:ReactNode}){
  return(
    // The boot script adds classes to <html> before hydration.
    <html lang={locale==='fr'?'fr-CA':'en-CA'} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:bootScript}}/>
      </head>
      <body>{children}</body>
    </html>
  );
}
