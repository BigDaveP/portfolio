import type {NextConfig} from 'next';

const securityHeaders=[
  {key:'X-Content-Type-Options',value:'nosniff'},
  {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
  {key:'X-Frame-Options',value:'DENY'},
  {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=(), payment=()'},
  {key:'Strict-Transport-Security',value:'max-age=63072000; includeSubDomains'}
];

const nextConfig:NextConfig={
  reactStrictMode:true,
  poweredByHeader:false,
  // One page: inlining its CSS removes the only render-blocking request.
  experimental:{globalNotFound:true,inlineCss:true},
  // WebP only: AVIF smooths skin texture on the hero portrait, even at high quality.
  images:{formats:['image/webp'],qualities:[75,90],deviceSizes:[480,640,828,1080,1280,1600,1920,2560]},
  async headers(){
    return[
      {source:'/:path*',headers:securityHeaders},
      // Screenshots, logos and previews keep their file names: cache them for a day, revalidate after.
      {source:'/assets/:path*',headers:[{key:'Cache-Control',value:'public, max-age=86400, stale-while-revalidate=604800'}]}
    ];
  },
  async redirects(){
    return[
      {source:'/index.html',destination:'/',permanent:true},
      {source:'/en/index.html',destination:'/en',permanent:true},
      {source:'/fr',destination:'/',permanent:true}
    ];
  }
};

export default nextConfig;
