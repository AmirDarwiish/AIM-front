import type {Lang, Section} from './public-api';

type Field = 'title' | 'subtitle' | 'description';
type Copy = Partial<Record<Field, readonly [current: string, revised: string]>>;

const copy: Record<string, Record<Lang, Copy>> = {
 'la-services': {
  en: {title:['Integrated Services for Your Project.','From construction to finishing'],subtitle:['Our Services','Services'],description:['From structural works to finishing and design, supported by engineering management and supervision.','Structural work, interior design and building services, coordinated by one engineering team.']},
  ar: {title:['خدمات متكاملة لمشروعك.','من الإنشاء إلى التشطيب'],subtitle:['خدماتنا','الخدمات'],description:['من الأعمال الإنشائية إلى التشطيبات والتصميم، مع إدارة ومتابعة هندسية تربط مراحل المشروع.','أعمال إنشائية وتصميم داخلي وتجهيزات، بتنسيق فريق هندسي واحد.']},
 },
 'la-projects': {
  en:{title:['Work From Our Sites.','Our work on site'],subtitle:['Our Work','Selected work'],description:['Selected projects and mechanical and electrical works, with photographs documenting progress and site details.','See how selected projects took shape, with photos from our sites.']},
  ar:{title:['أعمال من واقع مواقعنا.','مشاريع من مواقعنا'],description:['مجموعة مختارة من مشاريع الشركة وأعمال الميكانيكا والكهرباء، بصور توثّق مراحل التنفيذ وتفاصيل العمل.','صور من مواقعنا توثّق مراحل التنفيذ وتفاصيله.']},
 },
 'la-about': {
  en:{title:['Your Partner in Building a Better Future.','Engineering oversight at every stage'],subtitle:['About LA Construction','About us']},
  ar:{title:['شريكك في بناء مستقبل أفضل.','إشراف هندسي في كل مرحلة'],subtitle:['عن LA Construction','عن الشركة']},
 },
 'la-faq': {
  en:{title:['Before Your Project Begins.','Questions before you get started']},
  ar:{title:['أسئلة قبل بداية المشروع.','أسئلة قبل بدء المشروع']},
 },
};

/** Update recognized homepage defaults without hiding newer edits made in the dashboard. */
export function homeSectionCopy(section: Section, lang: Lang): Section {
 const fields = copy[section.sectionKey]?.[lang];
 if(!fields) return section;
 const result = {...section};
 for(const field of Object.keys(fields) as Field[]){
  const [current,revised] = fields[field]!;
  if(section[field]?.trim() === current) result[field] = revised;
 }
 return result;
}
