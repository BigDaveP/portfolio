import type {ReactNode} from 'react';

// The Studio has its own document: none of the portfolio's CSS, fonts or scripts load here.
export default function StudioLayout({children}:{children:ReactNode}){
  return <html lang="fr"><body style={{margin:0}}>{children}</body></html>;
}
