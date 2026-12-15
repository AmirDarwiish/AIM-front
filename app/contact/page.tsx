import { seo } from '@/lib/seo';
import { siteData } from '@/lib/construction-server';
import { language, imageUrl } from '@/lib/construction';
import { section, serviceItems } from '@/lib/corporate-content';
import Header from '@/components/construction/header';
import Footer from '@/components/construction/footer';
import PageHero from '@/components/construction/page-hero';
import Contact from '@/components/construction/contact';
import CompanyDetails from '@/components/construction/company-details';
export const dynamic='force-dynamic';
export async function generateMetadata({searchParams}:{searchParams:Promise<{lang?:string}>}){const lang=language((await searchParams).lang);return seo('/contact',lang,lang==='en'?'Request a project quotation | LA Construction':'اطلب عرض سعر لمشروعك | LA Construction',lang==='en'?'Share your project location, space and required work. Contact LA Construction about construction, finishing or renovation.':'شاركنا موقع المشروع والمساحة والأعمال المطلوبة. تواصل مع LA Construction لطلب عرض سعر للبناء أو التشطيب أو التجديد.');}
export default async function ContactPage({searchParams}:{searchParams:Promise<{lang?:string;service?:string}>}){
 const query=await searchParams,lang=language(query.lang),en=lang==='en',home=await siteData(lang),content=section(home,'la-contact'),services=serviceItems(home,lang);
 const lines=(content?.description||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
 const standardIntro=en?'Contact our team to discuss your project and scope of work.':'تواصل مع فريقنا لمناقشة مشروعك ونطاق الأعمال المطلوب.';
 const notes=lines.filter(line=>line!==standardIntro);
 const partners=notes.map(line=>({line,phone:line.match(/(?:—|–)\s*(\+?\d[\d ()-]{7,})$/)?.[1]}));
 const normalize=(phone:string)=>phone.replace(/\D/g,'').replace(/^20(?=1)/,'0');
 const partnerPhones=new Set(partners.flatMap(x=>x.phone?[normalize(x.phone)]:[]));
 const hasDetails=!!(home?.contactEmail||home?.contactPhone||home?.addressAr||home?.addressEn||home?.whatsappUrl||home?.instagramUrl||home?.linkedinUrl||notes.length);
 const title=content?.title&&!/^(Start your project with a clear first step|ابدأ مشروعك بخطوة واضحة)\.?$/i.test(content.title)?content.title:(en?'Request a quotation':'اطلب عرض سعر');
 return <div className="la-site" dir={en?'ltr':'rtl'} lang={lang}><Header lang={lang} logoUrl={imageUrl(home?.logoUrl)}/><main>
  <PageHero lang={lang} title={title}/>
  <section className={`la-wrap la-contact-page la-contact-first ${!hasDetails?'la-contact-centered':''}`}>
   <div className="la-contact-panel"><Contact lang={lang} enabled={!!home} services={services.map(s=>({id:String(s.id),title:s.title}))} initialService={services.some(s=>String(s.id)===query.service)?query.service:undefined}/></div>
   {hasDetails&&<aside><h2>{content?.subtitle||(en?'Contact details':'بيانات التواصل')}</h2>
    {partners.map(({line,phone},i)=><p key={i}>{phone?<>{line.slice(0,-phone.length)}<a dir="ltr" href={`tel:${phone.replace(/[^+\d]/g,'')}`}>{phone}</a></>:line}</p>)}
    <CompanyDetails home={home} lang={lang} showPhone={!home?.contactPhone||!partnerPhones.has(normalize(home.contactPhone))}/>
   </aside>}
  </section></main><Footer lang={lang} showContactLink={false}/></div>;
}
