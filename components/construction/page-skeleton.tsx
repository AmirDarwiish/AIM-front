export default function PageSkeleton(){
 return <div className="la-site la-loading" role="status" aria-busy="true"><span className="la-loading-label">جارٍ التحميل · Loading</span><div aria-hidden="true">
  <div className="la-loading-top"><span className="la-skeleton la-loading-logo"/><span className="la-skeleton la-loading-nav"/></div>
  <div className="la-loading-hero"><div className="la-loading-copy"><span className="la-skeleton la-loading-title"/><span className="la-skeleton la-loading-title la-loading-short"/><span className="la-skeleton"/><span className="la-skeleton"/><span className="la-skeleton la-loading-short"/><div className="la-loading-actions"><span className="la-skeleton la-loading-button"/><span className="la-skeleton la-loading-button"/></div></div><span className="la-skeleton la-loading-photo"/></div>
  <div className="la-loading-cards">{[0,1,2].map(i=><span className="la-skeleton la-loading-card" key={i}/>)}</div>
 </div></div>;
}
