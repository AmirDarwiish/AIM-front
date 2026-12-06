/** Shared image delivery, quality and fallback tokens for the public website. */
const colors={paper:'#f3f4f1',ink:'#303d37',line:'#d7ddd7',accent:'#82968a'};
const brandPaths=['M13 8H35L31 12V75H65V80H17V13Z','M61 29L98 103H78L53 49L26 103H17L61 29Z'];
const mark=brandPaths.map(d=>`<path d="${d}"/>`).join('');
const svgData=(svg:string)=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

export const IMAGE_CONFIG={
 brandPaths,
 quality:82,
 previewQuality:90,
 heroQuality:100,
 qualities:[75,82,90,100],
 deviceSizes:[360,480,640,768,1024,1280,1600,1920],
 imageSizes:[24,32,48,64,96,128,180,240,384],
 minimumCacheTTL:86400,
 mobileMedia:'(max-width:760px)',
 colors,
 localPatterns:[{pathname:'/**',search:''},{pathname:'/documents/portfolio-v3/**'}],
 remotePatterns:[
  {protocol:'https' as const,hostname:'aim.runasp.net',pathname:'/uploads/**',search:''},
  {protocol:'https' as const,hostname:'images.pexels.com',pathname:'/photos/**'},
 ],
 fallbackSrc:svgData(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480"><rect width="720" height="480" fill="${colors.paper}"/><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${colors.line}" stroke-width=".5"/></pattern></defs><rect x="32" y="32" width="656" height="416" fill="url(#grid)"/><g fill="none" stroke="${colors.accent}" stroke-width="1"><path d="M56 82V56H82M638 56H664V82M56 398V424H82M638 424H664V398"/></g><g fill="${colors.ink}" transform="translate(322 164) scale(.76)">${mark}</g><text x="360" y="284" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="3" fill="${colors.ink}">LA CONSTRUCTION</text><path d="M308 306H412" stroke="${colors.accent}"/></svg>`),
 brandFallbackSrc:svgData(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="110" viewBox="0 0 100 110"><g fill="${colors.ink}">${mark}</g></svg>`),
};

export function canOptimizeImage(src:unknown):boolean{
 if(typeof src!=='string')return true;
 if(src.startsWith('/')&&!src.startsWith('//')&&!src.includes('\\'))return true;
 try{
  const url=new URL(src);
  if(url.port||url.username||url.password)return false;
  return IMAGE_CONFIG.remotePatterns.some(pattern=>url.protocol===`${pattern.protocol}:`&&url.hostname===pattern.hostname&&url.pathname.startsWith(pattern.pathname.slice(0,-2))&&(!('search' in pattern)||url.search===pattern.search));
 }catch{return false;}
}

export type ImageAttempt='optimized'|'original'|'fallback';
/** Retry the original only when the image optimizer, rather than the original, failed. */
export function nextImageAttempt(attempt:ImageAttempt,failedSrc:string):ImageAttempt{
 if(attempt==='fallback')return 'fallback';
 if(attempt==='optimized'){
  try{if(new URL(failedSrc,'https://local.invalid').pathname==='/_next/image')return 'original';}catch{}
 }
 return 'fallback';
}
