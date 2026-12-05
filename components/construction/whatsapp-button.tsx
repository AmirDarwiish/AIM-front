import type {Lang} from '@/lib/public-api';

/** Egyptian local contact numbers become international click-to-chat numbers. */
export default function WhatsAppButton({phone,url,lang}:{phone?:string;url?:string;lang:Lang}){
 let digits=phone?.replace(/\D/g,'')||'';
 if(digits.startsWith('00'))digits=digits.slice(2);
 if(/^01\d{9}$/.test(digits))digits=`20${digits.slice(1)}`;
 let href=/^[1-9]\d{7,14}$/.test(digits)?`https://wa.me/${digits}`:undefined;
 if(url){try{const configured=new URL(url);if(configured.protocol==='https:'&&['wa.me','api.whatsapp.com','www.whatsapp.com'].includes(configured.hostname))href=configured.href;}catch{}}
 if(!href)return null;
 const label=lang==='en'?'Chat on WhatsApp':'تواصل عبر واتساب';
 return <a className="la-whatsapp-float" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
  <span className="la-whatsapp-icon" aria-hidden="true">
   <svg viewBox="0 0 96 104" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
     <linearGradient id="la-wa-glass" x1="19" y1="13" x2="79" y2="86" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".98"/><stop offset=".5" stopColor="var(--la-wa-glass-mid)" stopOpacity=".94"/><stop offset="1" stopColor="var(--la-wa-glass-end)" stopOpacity=".98"/></linearGradient>
     <linearGradient id="la-wa-face" x1="28" y1="28" x2="68" y2="74" gradientUnits="userSpaceOnUse"><stop stopColor="var(--la-wa-face-start)"/><stop offset="1" stopColor="var(--la-wa-face-end)"/></linearGradient>
     <linearGradient id="la-wa-edge" x1="16" y1="67" x2="80" y2="91" gradientUnits="userSpaceOnUse"><stop stopColor="var(--la-wa-edge-start)"/><stop offset="1" stopColor="var(--la-wa-edge-end)"/></linearGradient>
    </defs>
    <g className="la-whatsapp-drafting" stroke="currentColor" strokeWidth=".65" opacity=".55">
     <path d="M5 24 45 1M5 20v9M42 1h8M85 26v48M82 26h7M82 74h7M11 88l33 19M8 90l5-5"/>
     <path d="m48 4 37 21v44L48 91 11 69V25L48 4Z" strokeDasharray="2 4" opacity=".45"/>
    </g>
    <g className="la-whatsapp-prism">
     <path d="m16 65 32 19 32-19v9L48 93 16 74v-9Z" fill="url(#la-wa-edge)" stroke="var(--la-wa-stroke)" strokeWidth=".7" strokeLinejoin="round"/>
     <path d="m48 10 32 19v36L48 84 16 65V29l32-19Z" fill="url(#la-wa-glass)" stroke="var(--la-wa-stroke)" strokeWidth=".8" strokeLinejoin="round"/>
     <path d="m48 16 27 16v30L48 78 21 62V32l27-16Z" stroke="#fff" strokeWidth="1"/>
     <path d="M48 10v12M16 29l10 6M80 29l-10 6M48 84V72M16 65l10-6M80 65l-10-6" stroke="var(--la-wa-stroke)" strokeWidth=".7"/>
     <path d="m48 23 21 12v25L48 72 27 60V35l21-12Z" fill="url(#la-wa-face)" stroke="var(--la-wa-face-stroke)" strokeWidth=".7"/>
     <path d="m48 23 21 12-21 12-21-12 21-12Z" fill="#fff" opacity=".08"/>
     <g stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M61 46a13 13 0 0 1-19.5 11.3L35 59l1.7-6.4A13 13 0 1 1 61 46Z"/>
      <path d="m43 39-2 2c0 5 5 10 10 10l2-2-4-3-1.5 1.5-3-3L46 43l-3-4Z" fill="#fff" strokeWidth=".6"/>
     </g>
     <path d="M48 93v-9M16 65l32 19 32-19" stroke="var(--la-wa-highlight)" strokeWidth=".7" opacity=".8"/>
    </g>
   </svg>
  </span>
 </a>;
}
