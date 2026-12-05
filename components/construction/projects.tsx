import SiteImage from './site-image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { imageUrl, type Project } from '@/lib/construction';
import type { Lang } from '@/lib/public-api';

/** Editorial portfolio grid. All content and image URLs still come from the public API. */
export default function Projects({
  items,
  lang,
  featured = false,
}: {
  items: Project[];
  lang: Lang;
  featured?: boolean;
}) {
  return (
    <div className={`la-project-grid ${featured ? 'la-featured-grid' : ''}`} data-count={items.length}>
      {items.map((project) => {
        const cover = imageUrl(featured&&project.slug==='purity'?'/assets/home/drone-enhanced.webp':project.coverUrl);
        return (
          <Link
            href={`/projects/${encodeURIComponent(project.slug)}?lang=${lang}`}
            className="la-project-card"
            key={project.id}
          >
            <div className="la-project-image">
              {cover ? (
                <SiteImage
                  src={cover}
                  alt={project.title}
                  width="1200"
                  height="900"
                  sizes="(max-width:760px) 90vw, (max-width:1100px) 46vw, 32vw"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="la-project-placeholder" aria-hidden="true">LA</span>
              )}
              <span className="la-project-arrow" aria-hidden="true">
                <ArrowUpRight size={23} />
              </span>
            </div>
            <div className="la-project-body">
            {(project.category||project.year)&&<div className="la-project-meta">
              {project.category&&<span>{project.category}</span>}
              {project.year&&<span>{project.year}</span>}
            </div>}
            <h3>{project.title}</h3>
            {featured&&project.summary&&<span className="la-project-scope-label">{lang==='en'?'Work shown':'نطاق الأعمال المعروض'}</span>}
            {project.summary && <p className="la-project-summary">{project.summary}</p>}
            {project.location && <p>{project.location}</p>}
            {featured&&<span className="la-project-detail-link">{lang==='en'?'View execution details':'شاهد تفاصيل التنفيذ'}<ArrowUpRight className="la-home-symbol" aria-hidden="true"/></span>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
