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
 return <a className="la-whatsapp-float" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}${phone?` — ${phone}`:''}`} title={`${label}${phone?` · ${phone}`:''}`}>
  <span className="la-whatsapp-label"><span>{label}</span>{phone&&<b dir="ltr">{phone}</b>}</span>
  <span className="la-whatsapp-icon" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path className="la-whatsapp-guide" d="M6 16V6h10M32 6h10v10M42 32v10H32M16 42H6V32"/>
    <path d="M24 10 35 16v13l-11 7-7-3-7 3 2-8-1-12 13-6Z" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="m19 17-3 3c1 6 6 11 12 12l3-3-5-4-2 2-4-4 2-2-3-4Z" strokeWidth="1.7" strokeLinejoin="round"/>
   </svg>
  </span>
 </a>;
}
