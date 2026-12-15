'use client';
import SiteImage from './site-image';

import Link from 'next/link';
import { captureLeadSource } from '@/lib/lead-attribution';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang } from '@/lib/public-api';

export default function Header({ lang, logoUrl }: { lang: Lang; logoUrl?: string }) {
  const [open, setOpen] = useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  const nav=useRef<HTMLElement>(null);
  const keyboardOpen=useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const en = lang === 'en';
  const pathname = usePathname();
  const showContact = pathname !== '/contact';

  useEffect(() => {
    captureLeadSource();
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
  }, [lang, en]);

  useEffect(() => { setOpen(false); }, [pathname, lang]);

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 36);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {setOpen(false);menuButton.current?.focus()}
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  useEffect(()=>{
    if(!open)return;
    const previous=document.body.style.overflow;
    document.body.style.overflow='hidden';
    if(keyboardOpen.current)nav.current?.querySelector<HTMLAnchorElement>('a')?.focus({preventScroll:true});
    const trap=(event:KeyboardEvent)=>{
      if(event.key!=='Tab')return;
      const controls=Array.from(document.querySelectorAll<HTMLElement>('.la-header a, .la-header button')).filter(el=>el.getClientRects().length);
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}
    };
    document.addEventListener('keydown',trap);
    const desktop=window.matchMedia('(min-width:981px)');
    const closeOnDesktop=()=>{if(desktop.matches)setOpen(false)};
    desktop.addEventListener('change',closeOnDesktop);
    return()=>{document.body.style.overflow=previous;document.removeEventListener('keydown',trap);desktop.removeEventListener('change',closeOnDesktop)};
  },[open]);

  const links = [
    ['/', en ? 'Home' : 'الرئيسية'],
    ['/about', en ? 'About' : 'عن الشركة'],
    ['/services', en ? 'Services' : 'الخدمات'],
    ['/projects', en ? 'Projects' : 'المشاريع'],
    ['/portfolio', en ? 'Portfolio' : 'البورتفوليو'],
  ];

  return (
    <><header className={`la-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu-open' : ''}`}>
      <Link className="la-brand" href={`/?lang=${lang}`} aria-label="LA Construction">
        <SiteImage fallbackKind="brand" sizes="54px" loading="eager" src={logoUrl || '/assets/la-mark.svg'} alt="" width="54" height="60" />
        <span><b>LA</b> CONSTRUCTION</span>
      </Link>
      <nav
        ref={nav}
        id="la-navigation"
        className={open ? 'la-nav is-open' : 'la-nav'}
        aria-label={en ? 'Main navigation' : 'القائمة الرئيسية'}
      >
        {links.map(([path, label], index) => (
          <Link
            onClick={() => setOpen(false)}
            href={`${path}?lang=${lang}`}
            key={path}
            aria-current={(path === '/' ? pathname === '/' : pathname.startsWith(path)) ? 'page' : undefined}
          >
            <span className="la-nav-count" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {label}
          </Link>
        ))}
        {showContact&&<Link className="la-nav-contact" onClick={()=>setOpen(false)} href={`/contact?lang=${lang}`}>{en ? 'Start a project' : 'ابدأ مشروعك'}</Link>}
      </nav>
      <div className="la-header-actions">
        <Link
          className="la-language"
          onClick={event=>{setOpen(false);if(event.detail>0)event.currentTarget.blur()}}
          href={`${pathname}?lang=${en ? 'ar' : 'en'}`}
          aria-label={en ? 'العربية' : 'English'}
        >{en ? 'عربي' : 'EN'}</Link>
        {showContact&&<Link onClick={()=>setOpen(false)} className="la-contact-link" href={`/contact?lang=${lang}`}>
          {en ? 'Start a project' : 'ابدأ مشروعك'}
        </Link>}
        <button
          ref={menuButton}
          type="button"
          className="la-menu"
          onClick={event=>{keyboardOpen.current=event.detail===0;if(event.detail>0)event.currentTarget.focus({preventScroll:true});setOpen(value=>!value)}}
          aria-expanded={open}
          aria-controls="la-navigation"
          aria-label={en ? (open ? 'Close menu' : 'Open menu') : (open ? 'إغلاق القائمة' : 'فتح القائمة')}
        >{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
    </header>{open&&<button type="button" className="la-nav-scrim" aria-label={en?'Close navigation':'إغلاق القائمة الخارجية'} onClick={()=>{setOpen(false);menuButton.current?.focus()}}/>}</>
  );
}
