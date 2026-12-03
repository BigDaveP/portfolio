import localFont from 'next/font/local';

// Self-hosted, subset WOFF2 files: preloaded, with metric-matched fallbacks to avoid layout shift.
export const sans=localFont({
  variable:'--font-sans',
  display:'swap',
  fallback:['Arial','sans-serif'],
  src:[
    {path:'../app/fonts/space-grotesk-400.woff2',weight:'400'},
    {path:'../app/fonts/space-grotesk-500.woff2',weight:'500'},
    {path:'../app/fonts/space-grotesk-600.woff2',weight:'600'},
    {path:'../app/fonts/space-grotesk-700.woff2',weight:'700'}
  ]
});
export const mono=localFont({
  variable:'--font-mono',
  display:'swap',
  fallback:['monospace'],
  src:[
    {path:'../app/fonts/ibm-plex-mono-400.woff2',weight:'400'},
    {path:'../app/fonts/ibm-plex-mono-500.woff2',weight:'500'}
  ]
});
