import type {Project} from './construction';
import type {Lang} from './public-api';

/** Service IDs belong to the existing CMS; explicit links survive renamed categories. */
const relationships:Record<number,{slugs:string[];categories:string[]}>= {
 27:{slugs:['al-amir','purity','m-residential-building'],categories:['construction works','أعمال إنشائية','مقاولات وإنشاءات']},
 28:{slugs:['ap-apartment'],categories:['interior finishing','تشطيبات داخلية','تشطيبات وديكور']},
 29:{slugs:[],categories:['interior design','interior design & décor','تصميم داخلي','ديكور وتصميم داخلي']},
 43:{slugs:['mep-site-works'],categories:['mechanical & electrical works','أعمال كهروميكانيكية','mep']},
 44:{slugs:[],categories:['project management','إدارة المشاريع','إشراف هندسي']},
};
const normalize=(s:string)=>s.trim().toLocaleLowerCase().replace(/\s+/g,' ');
export function projectsForService(serviceId:number,projects:Project[]):Project[]{
 const relation=relationships[serviceId];if(!relation)return [];
 return projects.filter(p=>relation.slugs.includes(p.slug)||relation.categories.some(category=>normalize(category)===normalize(p.category||'')));
}
export function servicesForProject(project:Project):number[]{return Object.keys(relationships).map(Number).filter(id=>projectsForService(id,[project]).length>0)}
type Assets=NonNullable<Project['assets']>;
type Copy={summary:string;description:string};
type StoryGroup={keys:string[];ar:{title:string;description:string};en:{title:string;description:string}};
type CaseStudy={ar:Copy;en:Copy;groups:StoryGroup[]};

/** Reviewed against all 174 supplied photographs and the company profile. */
export const caseStudies:Record<string,CaseStudy>={
  "al-amir": {
    "ar": {
      "summary": "أعمال خرسانية وهياكل معدنية ومبانٍ، مع تجهيز الأرضيات والمنشآت الخارجية في أجزاء مختلفة من الموقع.",
      "description": "يجمع مشروع الأمير بين مبانٍ بهياكل خرسانية ومساحات مغطاة بهياكل معدنية. يركّز نطاق الأعمال المعروض على مراحل التأسيس والهيكل والمباني والمحارة، إلى جانب الأرضيات والقواعد الخرسانية والشبكات الخارجية.\n\nرُتّبت الصور بحسب نوع الأعمال لتوضيح العلاقة بين تجهيز العناصر الإنشائية وتنفيذها ثم استكمال القواطيع والأسطح. وتُظهر اللقطات تفاوت التقدم بين أجزاء الموقع؛ فبعضها في مرحلة التسليح والصب، وأخرى وصلت إلى المحارة وتجهيز الأرضيات."
    },
    "en": {
      "summary": "Concrete structures, steel-framed spaces and masonry, alongside floor preparation and external site structures.",
      "description": "The Al-Amir record includes reinforced-concrete buildings and spaces covered by steel frames. The scope shown spans foundations, structural work, masonry and plastering, together with floors, concrete bases and external networks.\n\nPhotographs are arranged by work type to connect structural preparation and placement with the subsequent enclosure and surface work. Different site areas appear at different stages, from reinforcement and concrete placement to plastering and floor preparation."
    },
    "groups": [
      {
        "keys": [
          "al-amir-1",
          "al-amir-7",
          "al-amir-2",
          "al-amir-3",
          "al-amir-4",
          "al-amir-5",
          "al-amir-6",
          "al-amir-8",
          "al-amir-9",
          "al-amir-29",
          "al-amir-30",
          "al-amir-31",
          "al-amir-34",
          "al-amir-39",
          "al-amir-45",
          "al-amir-49",
          "al-amir-50",
          "al-amir-57"
        ],
        "ar": {
          "title": "الحفر وتجهيز الأساسات",
          "description": "تُظهر الصور الحفر وتسوية أجزاء من الموقع، ثم خرسانة النظافة والقوالب الخشبية وتسليح عناصر التأسيس. وتجمع اللقطات بين قواعد منفصلة وعناصر ممتدة داخل الحفر، مع اختلاف مرحلة التجهيز من منطقة لأخرى."
        },
        "en": {
          "title": "Excavation and foundation preparation",
          "description": "Excavation and site levelling are followed by concrete blinding, timber formwork and foundation reinforcement. The views include individual bases and continuous elements within excavations, with preparation at different stages across the site."
        }
      },
      {
        "keys": [
          "al-amir-17",
          "al-amir-18",
          "al-amir-19",
          "al-amir-20",
          "al-amir-21",
          "al-amir-22",
          "al-amir-23",
          "al-amir-24",
          "al-amir-25",
          "al-amir-26",
          "al-amir-27",
          "al-amir-28",
          "al-amir-10",
          "al-amir-11",
          "al-amir-32",
          "al-amir-33",
          "al-amir-35",
          "al-amir-38",
          "al-amir-40",
          "al-amir-41",
          "al-amir-62",
          "al-amir-67",
          "al-amir-70"
        ],
        "ar": {
          "title": "تسليح الأسقف وصب الهيكل الخرساني",
          "description": "شبكات تسليح الأسقف وأشاير الأعمدة تظهر قبل الصب، مع لقطات لمضخة الخرسانة أثناء العمل. وتوضح الصور الأخرى الشدات والدعامات الخشبية ثم الأعمدة والكمرات والبلاطات بعد فك أجزاء من الشدة."
        },
        "en": {
          "title": "Slab reinforcement and concrete frame",
          "description": "Slab reinforcement meshes and projecting column bars are shown before placement, alongside concrete pumping in progress. Other views document timber formwork and props, followed by exposed columns, beams and slabs as formwork is removed."
        }
      },
      {
        "keys": [
          "al-amir-43",
          "al-amir-44",
          "al-amir-46",
          "al-amir-47",
          "al-amir-51",
          "al-amir-55",
          "al-amir-58",
          "al-amir-60",
          "al-amir-78",
          "al-amir-98",
          "al-amir-99",
          "al-amir-100",
          "al-amir-105"
        ],
        "ar": {
          "title": "الهياكل المعدنية وتغطية الفراغات",
          "description": "توضح اللقطات الأعمدة والكمرات والجمالونات المعدنية، وعناصر الربط والتدعيم بين الإطارات. وتُظهر المشاهد الداخلية تغطية السقف والبحور المفتوحة، بينما تسجّل اللقطات الخارجية تركيب إطارات معدنية بين المباني."
        },
        "en": {
          "title": "Steel frames and roof structure",
          "description": "Steel columns, beams and roof trusses are visible together with frame connections and bracing. Interior views show the roof covering and open spans; exterior photographs record the installation of steel frames between buildings."
        }
      },
      {
        "keys": [
          "al-amir-12",
          "al-amir-13",
          "al-amir-14",
          "al-amir-15",
          "al-amir-16",
          "al-amir-36",
          "al-amir-37",
          "al-amir-42",
          "al-amir-48",
          "al-amir-52",
          "al-amir-53",
          "al-amir-54",
          "al-amir-56",
          "al-amir-59",
          "al-amir-61",
          "al-amir-63",
          "al-amir-64",
          "al-amir-68",
          "al-amir-77",
          "al-amir-83",
          "al-amir-90",
          "al-amir-91",
          "al-amir-95",
          "al-amir-102",
          "al-amir-106",
          "al-amir-107",
          "al-amir-115",
          "al-amir-121",
          "al-amir-122",
          "al-amir-123"
        ],
        "ar": {
          "title": "المباني والمحارة والواجهات",
          "description": "تنتقل هذه المجموعة من حوائط البلوك والقواطيع داخل الهيكل إلى تجهيز الأسطح وتنفيذ المحارة. وتوضح الصور معالجة المساحات حول الفتحات والأعمدة، مع واجهات في مراحل متفاوتة من المحارة والدهان."
        },
        "en": {
          "title": "Masonry, plastering and elevations",
          "description": "This group moves from block walls and internal partitions to surface preparation and plastering. Openings and the interfaces around columns remain visible, with elevations at different stages of plastering and painting."
        }
      },
      {
        "keys": [
          "al-amir-65",
          "al-amir-66",
          "al-amir-69",
          "al-amir-72",
          "al-amir-73",
          "al-amir-74",
          "al-amir-75",
          "al-amir-76",
          "al-amir-81",
          "al-amir-82",
          "al-amir-93",
          "al-amir-94",
          "al-amir-109",
          "al-amir-112",
          "al-amir-113",
          "al-amir-124"
        ],
        "ar": {
          "title": "تجهيز الأرضيات والمساحات الخرسانية",
          "description": "تُظهر الصور تجهيز مساحات الصب داخل الهياكل المعدنية وحول المباني، مع تسليح بعض الأجزاء وقوالب تحدد حدودها. وتوثّق لقطات أخرى أسطحًا خرسانية بعد الصب والتسوية، قبل استكمال الأعمال المحيطة بها."
        },
        "en": {
          "title": "Floor preparation and concrete surfaces",
          "description": "Photographs show areas prepared for concrete inside the steel-framed spaces and around the buildings, including reinforcement and edge formwork in some areas. Other views record placed and levelled concrete surfaces before surrounding work is complete."
        }
      },
      {
        "keys": [
          "al-amir-84",
          "al-amir-85",
          "al-amir-86",
          "al-amir-87",
          "al-amir-88"
        ],
        "ar": {
          "title": "قواعد خرسانية بمسامير تثبيت",
          "description": "لقطات علوية لقواعد خرسانية داخل المبنى، تظهر فيها مسامير التثبيت والفتحات والتجاويف ضمن سطح القاعدة. وتوضح الصور القوالب والتسليح ثم شكل القواعد بعد الصب."
        },
        "en": {
          "title": "Concrete bases with fixing bolts",
          "description": "Overhead views show concrete bases within the building, including fixing bolts, openings and recesses in their surfaces. The photographs document formwork and reinforcement followed by the placed bases."
        }
      },
      {
        "keys": [
          "al-amir-71",
          "al-amir-79",
          "al-amir-80",
          "al-amir-89",
          "al-amir-92",
          "al-amir-96",
          "al-amir-97",
          "al-amir-101",
          "al-amir-103",
          "al-amir-104",
          "al-amir-108",
          "al-amir-110",
          "al-amir-111",
          "al-amir-114",
          "al-amir-116",
          "al-amir-117",
          "al-amir-118",
          "al-amir-119",
          "al-amir-120"
        ],
        "ar": {
          "title": "المنشآت الخرسانية والشبكات الخارجية",
          "description": "تضم المجموعة تسليح وصب حوائط وقواعد خرسانية خارج المباني، إلى جانب غرف ومواسير داخل خنادق الموقع. وتوضح اللقطات تداخل أعمال الخرسانة والمباني والتمديدات، مع بقاء أجزاء من الحفر مكشوفة أثناء التنفيذ."
        },
        "en": {
          "title": "External concrete structures and networks",
          "description": "This group includes reinforcement and placement of external concrete walls and bases, together with chambers and pipework within site trenches. The views show concrete, masonry and service routes being coordinated while parts of the excavation remain open."
        }
      }
    ]
  },
  "purity": {
    "ar": {
      "summary": "من تجهيز وتسليح الأساسات إلى صب الأسقف، مع لقطات جوية توضّح تكوين الهيكل وفتحات البلاطات.",
      "description": "يركّز مشروع بيورتي على مراحل تنفيذ الهيكل الخرساني الظاهرة في صور الموقع: تجهيز الأساسات وتسليحها، ثم الأعمدة والكمرات والبلاطات. وتُظهر لقطات الصب استخدام مضخة الخرسانة وتوزيع فرق العمل حول العناصر الجاري تنفيذها.\n\nتربط الصور الأرضية والعلوية بين تفاصيل التسليح والشدة وتكوين المبنى بعد الصب. كما تظهر أعمال مبانٍ في أحد الأجزاء، بجوار أجزاء أخرى لا تزال في مرحلة الهيكل."
    },
    "en": {
      "summary": "Foundation preparation and reinforcement through slab placement, with aerial views of the frame and slab openings.",
      "description": "The Purity photographs focus on the concrete frame: foundation preparation and reinforcement, followed by columns, beams and slabs. Placement photographs show concrete pumping and work around the elements under construction.\n\nGround-level and aerial views connect reinforcement and formwork details with the building after placement. Masonry is visible in one area while other parts remain at the structural stage."
    },
    "groups": [
      {
        "keys": [
          "purity-4",
          "purity-5",
          "purity-8",
          "purity-11"
        ],
        "ar": {
          "title": "تجهيز وتسليح الأساسات",
          "description": "لقطات عامة وتفصيلية لتوزيع عناصر التأسيس، وتسليحها وقوالبها قبل الصب. وتساعد الصورة العلوية على قراءة مواقع القواعد والعناصر الرابطة بينها داخل حدود الحفر."
        },
        "en": {
          "title": "Foundation layout and reinforcement",
          "description": "General and close views record foundation positions, reinforcement and formwork before placement. The overhead photograph helps relate the bases and connecting elements to the excavation layout."
        }
      },
      {
        "keys": [
          "purity-2",
          "purity-9",
          "purity-10",
          "purity-12"
        ],
        "ar": {
          "title": "صب العناصر الخرسانية للأساسات",
          "description": "تُظهر الصور مضخة الخرسانة وخلاطة التوريد أثناء صب عناصر التأسيس. وتوضح زوايا التصوير توزيع مناطق الصب بالنسبة إلى القوالب وأشاير العناصر الرأسية."
        },
        "en": {
          "title": "Foundation concrete placement",
          "description": "The concrete pump and delivery mixer are shown during foundation placement. The photographs relate the placement areas to the formwork and projecting reinforcement for vertical elements."
        }
      },
      {
        "keys": [
          "purity-3",
          "purity-15",
          "purity-1",
          "purity-13",
          "purity-14"
        ],
        "ar": {
          "title": "الأعمدة والأسقف وتكوين الهيكل",
          "description": "من الأعمدة القائمة وشدة السقف إلى البلاطات بعد الصب؛ توضح اللقطات الجوية مسطحات الأسقف وفتحاتها. وتظهر الدعامات أسفل الكمرات والبلاطات في الأجزاء التي ما زالت الشدة بها قائمة."
        },
        "en": {
          "title": "Columns, slabs and structural form",
          "description": "Standing columns and slab formwork lead into views of placed slabs. Aerial photographs show slab areas and openings, while props remain visible beneath beams and slabs where formwork is still in place."
        }
      },
      {
        "keys": [
          "purity-6",
          "purity-7"
        ],
        "ar": {
          "title": "المباني وقراءة الفراغ من أعلى",
          "description": "تُظهر اللقطة الجانبية حوائط البلوك وفتحات الواجهة داخل الهيكل الخرساني. وتوضح اللقطة الرأسية حدود الفراغ والجدران المحيطة به، بما يكمل قراءة العلاقة بين المباني والعناصر الإنشائية."
        },
        "en": {
          "title": "Masonry and overhead spatial view",
          "description": "The elevation view shows block walls and facade openings within the concrete frame. The vertical view records the enclosed space and surrounding walls, complementing the relationship between masonry and structural elements."
        }
      }
    ]
  },
  "ap-apartment": {
    "ar": {
      "summary": "تجهيز حوائط الطوب وتنفيذ المحارة حول الفتحات وداخل الغرف، قبل الدهانات والتشطيبات النهائية.",
      "description": "تعرض شقة سكنية بمدينة السادات مرحلة تجهيز الحوائط والمحارة الداخلية. تبدأ الصور بأسطح الطوب وأجزاء جرى تجهيزها، ثم توثّق فرد المونة وتسوية أسطح الحوائط وحواف الفتحات داخل الغرف.\n\nتظهر الأسقف الخرسانية والأرضيات دون تشطيب نهائي، مع علب ومسارات تأسيس في بعض المواضع. ويركّز العرض على تهيئة أسطح الغرف لاستكمال طبقات التشطيب في المراحل التالية."
    },
    "en": {
      "summary": "Brick-wall preparation and plastering around openings and within rooms, ahead of painting and final finishes.",
      "description": "Residential Apartment in Sadat City is shown during internal wall preparation and plastering. The photographs move from brick surfaces and prepared areas to mortar application and the levelling of walls and opening reveals.\n\nConcrete ceilings and unfinished floors remain visible, with first-fix boxes and routes in some areas. The record focuses on preparing the rooms for the subsequent finish layers."
    },
    "groups": [
      {
        "keys": [
          "ap-1",
          "ap-4",
          "ap-5",
          "ap-7",
          "ap-10"
        ],
        "ar": {
          "title": "تجهيز الحوائط والفتحات",
          "description": "تُظهر الصور حوائط الطوب والأسطح التي يجري تجهيزها، مع ترطيب الحوائط بالمياه ضمن أعمال المحارة وتنفيذها حول الفتحات. وتظل أجزاء من المباني والأسقف والأرضيات مكشوفة في هذه المرحلة."
        },
        "en": {
          "title": "Wall and opening preparation",
          "description": "Brick walls and surfaces under preparation are visible alongside wall wetting during plastering work and plaster around openings. Portions of the masonry, concrete ceilings and floors remain exposed at this stage."
        }
      },
      {
        "keys": [
          "ap-2",
          "ap-3",
          "ap-6",
          "ap-8",
          "ap-9",
          "ap-11",
          "ap-12"
        ],
        "ar": {
          "title": "فرد المحارة وتسوية أسطح الغرف",
          "description": "زوايا داخلية توضّح أسطح الحوائط بعد تغطية أجزاء منها بالمحارة، مع وجود القدد وأدوات الفرد بالموقع. وتظهر حواف الفتحات ومواضع التأسيس والأسقف الخرسانية قبل بدء طبقات الدهان والأرضيات."
        },
        "en": {
          "title": "Plaster application and wall levelling",
          "description": "Interior views show plastered wall areas, with straightedges and plastering tools present on site. Opening reveals, first-fix positions and concrete ceilings remain visible ahead of paint coats and floor finishes."
        }
      }
    ]
  },
  "m-residential-building": {
    "ar": {
      "summary": "هيكل خرساني ومبانٍ بالطوب الأحمر لمبنى متعدد الطوابق، مع بروزات الشرفات وفتحات الواجهات قبل المحارة.",
      "description": "تُظهر صور قطعة ٥٤ منطقة الأكثر تميزًا مدينة السادات الهيكل الخرساني وحوائط الطوب الأحمر في واجهات مبنى متعدد الطوابق. ويمكن قراءة توزيع النوافذ والشرفات من خلال الفتحات والبلاطات البارزة في أكثر من زاوية.\n\nالصور مأخوذة قبل المحارة والتشطيبات الخارجية، وتسمح بمتابعة تفاصيل التقاء الحوائط بالعناصر الخرسانية وتكوين الواجهات في هذه المرحلة."
    },
    "en": {
      "summary": "Concrete frame and red-brick masonry in a multi-storey building, with projecting balconies and facade openings before plastering.",
      "description": "Plot 54, Most Distinguished Area, Sadat City is shown with its concrete frame and red-brick external walls. Window and balcony positions can be read through the facade openings and projecting slabs across several views.\n\nThe photographs precede plastering and external finishes. The views allow the masonry-to-concrete interfaces and facade form to be read at this construction stage."
    },
    "groups": [
      {
        "keys": [
          "m-1",
          "m-2",
          "m-3",
          "m-4"
        ],
        "ar": {
          "title": "الهيكل والمباني وتشكيل الواجهات",
          "description": "زوايا متكاملة توضّح الأعمدة والكمرات والبلاطات بين حوائط الطوب الأحمر. وتبرز الشرفات وفتحات النوافذ وتدرّج الأدوار قبل تنفيذ المحارة وطبقات التشطيب الخارجي."
        },
        "en": {
          "title": "Structure, masonry and facade form",
          "description": "Complementary views show columns, beams and slabs between red-brick walls. Projecting balconies, window openings and the floor arrangement remain exposed before plastering and external finishes."
        }
      }
    ]
  },
  "mep-site-works": {
    "ar": {
      "summary": "تمديدات كهربائية ظاهرة، وتأسيس تغذية وسباكة، ومسارات مواسير وغرف شبكات خارجية أثناء التنفيذ.",
      "description": "تجمع صفحة MEP نماذج من أعمال التأسيس والتمديدات بالمواقع. وتشمل الصور مواسير كهربائية مثبتة أسفل الأسقف، وشبكات تغذية وسباكة داخلية، ومسارات مواسير وغرفًا خارج المباني.\n\nرُتّبت المجموعة بحسب التخصص ومكان التنفيذ لتوضيح انتقال الخدمات من الفراغات الداخلية إلى ممرات الشبكات الخارجية. وتُظهر اللقطات نقاط التفرع والربط وتغيّر الاتجاهات قبل استكمال الإغلاق والردم والتشطيبات."
    },
    "en": {
      "summary": "Visible electrical conduits, internal plumbing first fix, and external pipe routes and network chambers during construction.",
      "description": "The MEP page brings together examples of site installation work. Photographs show electrical conduits below ceilings, internal supply and plumbing first fix, and pipe routes and chambers outside the buildings.\n\nThe collection is grouped by trade and installation area to connect internal services with external network corridors. The views record branches, connections and direction changes before closing, backfilling and finishing work."
    },
    "groups": [
      {
        "keys": [
          "mep-3",
          "mep-4",
          "mep-5"
        ],
        "ar": {
          "title": "المواسير الكهربائية أسفل الأسقف",
          "description": "مسارات متوازية لمواسير الكهرباء مثبتة أسفل البلاطات، مع تغيّر الاتجاهات والنزول إلى نقاط على الحوائط. وتوضح الصور توزيع المسارات داخل الغرف قبل أعمال الإخفاء أو التشطيبات اللاحقة."
        },
        "en": {
          "title": "Electrical conduits below slabs",
          "description": "Parallel electrical conduits are fixed below concrete slabs, with changes of direction and drops to wall points. The views show route distribution within rooms before concealment or subsequent finishes."
        }
      },
      {
        "keys": [
          "mep-1",
          "mep-2"
        ],
        "ar": {
          "title": "تأسيس التغذية والسباكة الداخلية",
          "description": "تُظهر الصور مواسير وتفرعات داخلية على الحوائط وأسفل السقف، مع نقاط توصيل وتغيّر في الأقطار والاتجاهات. وتوثّق المجموعة مرحلة تركيب المسارات قبل تغطيتها أو استكمال التشطيبات."
        },
        "en": {
          "title": "Internal supply and plumbing first fix",
          "description": "Internal pipe runs and branches are visible on walls and beneath the ceiling, including connection points and changes in diameter and direction. The group records installation before covering or subsequent finishing work."
        }
      },
      {
        "keys": [
          "mep-12",
          "mep-13",
          "mep-14",
          "mep-15",
          "mep-16",
          "mep-19"
        ],
        "ar": {
          "title": "مسارات المواسير في ممرات الخدمات",
          "description": "توضح اللقطات مواسير ممتدة داخل خنادق بمحاذاة المباني والسور، مع عناصر تثبيت وتدعيم خرسانية في بعض المواضع. وتظهر أيضًا مواسير ظاهرة مثبتة على الجدار، إلى جانب نقاط اتصال المسارات بالعناصر الخرسانية."
        },
        "en": {
          "title": "Pipe routes in external service corridors",
          "description": "Pipework runs in trenches alongside buildings and the boundary wall, with concrete support or restraint elements at some positions. Exposed wall-mounted pipework is also visible alongside connections between the routes and concrete elements."
        }
      },
      {
        "keys": [
          "mep-6",
          "mep-7",
          "mep-8",
          "mep-9",
          "mep-10",
          "mep-11",
          "mep-17",
          "mep-18"
        ],
        "ar": {
          "title": "غرف الشبكات ونقاط الربط الخارجية",
          "description": "تضم الصور غرفًا دائرية وأخرى مستطيلة، ومسارات مواسير عند نقاط الربط داخل الحفر. وتظهر مراحل بناء الغرف وتجهيزها قبل استكمال الأغطية والردم وتسوية ممرات الخدمات."
        },
        "en": {
          "title": "External network chambers and connections",
          "description": "Circular and rectangular chambers are shown alongside pipe routes at connection points within excavations. The views document chamber construction and preparation before completing covers, backfilling and levelling the service corridors."
        }
      }
    ]
  }
};

// CMS URL identities verified by SHA-256 against the supplied archive, not list position.
const cmsPhotoKeys:Record<string,string>={
  "https://aim.runasp.net/uploads/b1ecd6b93daaf37633807078ad279786.webp": "al-amir-121",
  "https://aim.runasp.net/uploads/10f5eba530001e26c9e67c05eac0502a.webp": "al-amir-1",
  "https://aim.runasp.net/uploads/4f8d16023a2effe696fb2b3aaff860da.webp": "al-amir-4",
  "https://aim.runasp.net/uploads/29eec70994b9ef15aa2e49edf6d5545f.webp": "al-amir-8",
  "https://aim.runasp.net/uploads/d3b05283c3e0ce3c7193d664586a31bd.webp": "al-amir-19",
  "https://aim.runasp.net/uploads/aa6fbe446b5c3770b909e9f83ca88eea.webp": "al-amir-24",
  "https://aim.runasp.net/uploads/f28e5ed1e0e66bfe99bf4ba66c6e0b03.webp": "al-amir-32",
  "https://aim.runasp.net/uploads/9bf84c40faf5b44d61206cc02ab25cf4.webp": "al-amir-35",
  "https://aim.runasp.net/uploads/0659818031410b83a4d603e047f95839.webp": "al-amir-45",
  "https://aim.runasp.net/uploads/6a391bb2afe95d2612c5656cdccc4b9d.webp": "al-amir-50",
  "https://aim.runasp.net/uploads/bdf6d8c48945cbc93bed6e927e0a8e17.webp": "al-amir-55",
  "https://aim.runasp.net/uploads/50d19b6b075a1b109fdc27b59a4d97c9.webp": "al-amir-61",
  "https://aim.runasp.net/uploads/bc223121467fa6ec6930838330a6d975.webp": "al-amir-65",
  "https://aim.runasp.net/uploads/a9a2068d7414ff5b30a2b5ccf2371ea3.webp": "al-amir-74",
  "https://aim.runasp.net/uploads/e77167ea96f3b44b0d0f64f4ea73c75d.webp": "al-amir-77",
  "https://aim.runasp.net/uploads/9ad21ea9ffb30b36b31d359a6269e557.webp": "al-amir-82",
  "https://aim.runasp.net/uploads/67a7f52ba3c0366d12b59dfd6927016a.webp": "al-amir-90",
  "https://aim.runasp.net/uploads/5cf2a812620bff1db8302f6ac03598c6.webp": "al-amir-93",
  "https://aim.runasp.net/uploads/e7d0853c621b33825348442a3c9e0f60.webp": "al-amir-100",
  "https://aim.runasp.net/uploads/310d68488cd627bd16c1c57f0743a321.webp": "al-amir-105",
  "https://aim.runasp.net/uploads/603941d8f6a713b38d0d0acf3e05fd61.webp": "al-amir-111",
  "https://aim.runasp.net/uploads/254e6178e4818fddce83a399ad7d30ca.webp": "al-amir-117",
  "https://aim.runasp.net/uploads/77b2676839d367ede58972337c482d32.webp": "purity-14",
  "https://aim.runasp.net/uploads/7b0e4e47bfd9b1d024bef82675a5457f.webp": "purity-2",
  "https://aim.runasp.net/uploads/e2d6e6d9dcfabf584dfbc1e3d0abb931.webp": "purity-5",
  "https://aim.runasp.net/uploads/c2d465048e05a7f3284ed4de8a804d9d.webp": "purity-8",
  "https://aim.runasp.net/uploads/880e0798ea7ce1865302b2c5caf1d99f.webp": "purity-9",
  "https://aim.runasp.net/uploads/8beb1dd9fbb5ac2f241fc4e3b0f3ae03.webp": "purity-10",
  "https://aim.runasp.net/uploads/64a23eaa2bdc9705640a9d95db6eef6e.webp": "purity-11",
  "https://aim.runasp.net/uploads/0aae923195026f4603249d472a5388e6.webp": "purity-12",
  "https://aim.runasp.net/uploads/8ea68b25e68f67b68ef6c49297fc339e.webp": "purity-3",
  "https://aim.runasp.net/uploads/bfe98ce6d4c73a0d3abb4ece342eb6da.webp": "purity-6",
  "https://aim.runasp.net/uploads/08de2f4bf44253ff912ab7321ad0cf55.webp": "purity-7",
  "https://aim.runasp.net/uploads/f3a3cdc44cda6c8767cf4b9e70dea4d7.webp": "purity-13",
  "https://aim.runasp.net/uploads/71a2f9523cd21738247e1207d8780f58.webp": "purity-15",
  "https://aim.runasp.net/uploads/300eb856284466ba70bc2fcaca82be87.webp": "ap-11",
  "https://aim.runasp.net/uploads/35b48a3a39b47523dd595ac2d12bea7d.webp": "ap-1",
  "https://aim.runasp.net/uploads/0e3d0a2d6be3ec7db170615efa04a102.webp": "ap-4",
  "https://aim.runasp.net/uploads/89e02870cde64809d1025797fc4c846c.webp": "ap-5",
  "https://aim.runasp.net/uploads/52c5f6aaad1bfcc8c59fdd2dbed61973.webp": "ap-7",
  "https://aim.runasp.net/uploads/cb39a39cd6a547edf48692eed825e76a.webp": "ap-9",
  "https://aim.runasp.net/uploads/6fae0a1cac9ed312922d2b285a7825a6.webp": "ap-10",
  "https://aim.runasp.net/uploads/60b3582d5f8253b4218c8e7184561a65.webp": "ap-12",
  "https://aim.runasp.net/uploads/71ec8f9578fd92559de2e5288949a466.webp": "m-3",
  "https://aim.runasp.net/uploads/fe01d24f59f3b90d974a6a96400858b7.webp": "m-1",
  "https://aim.runasp.net/uploads/53050291226aa8c1ab93057af3958fdd.webp": "m-2",
  "https://aim.runasp.net/uploads/e39c9d769cb71710368cdc834c77f0cf.webp": "m-4",
  "https://aim.runasp.net/uploads/7a1213036c282240c36594a0d5b557e4.webp": "mep-3",
  "https://aim.runasp.net/uploads/77ea7710aba140c0b592275e54678bbb.webp": "mep-1",
  "https://aim.runasp.net/uploads/733304e485e31fcbb81cd8a7df195ece.webp": "mep-2",
  "https://aim.runasp.net/uploads/c3044be9a6a9660d1ff23cc3c3358934.webp": "mep-4",
  "https://aim.runasp.net/uploads/91f0e05675e180d8a0ee801f3624ee68.webp": "mep-5",
  "https://aim.runasp.net/uploads/683df7413dddbe75571aac1633fa4e56.webp": "mep-7",
  "https://aim.runasp.net/uploads/900902cf56a8298ec33b79f3e8268fe1.webp": "mep-8",
  "https://aim.runasp.net/uploads/50b9e3d1a16d02fb56da6767f2c30994.webp": "mep-10",
  "https://aim.runasp.net/uploads/e25a9e948c1b8a65392455457cb3e558.webp": "mep-12",
  "https://aim.runasp.net/uploads/39ba9f79834620a0c7bda505c156567a.webp": "mep-14",
  "https://aim.runasp.net/uploads/478c5427525200586bb79e3cfbf5d36e.webp": "mep-16",
  "https://aim.runasp.net/uploads/c7c4743ad8cafa69e6d3107ef605a5e4.webp": "mep-17",
  "https://aim.runasp.net/uploads/19533ccee567473ea51aeddb3c9978be.webp": "mep-18",
  "https://aim.runasp.net/uploads/cd9399c3224c01e65987e88987725b30.webp": "mep-19"
};

export function projectPhotoKey(url?:string):string|undefined{
 if(!url)return undefined;
 if(cmsPhotoKeys[url])return cmsPhotoKeys[url];
 // Remaining source photographs use descriptive, versioned archive paths.
 return /^\/assets\/project-archive\/((?:al-amir|purity|ap|mep|m)-\d+)\.webp$/.exec(url)?.[1];
}

export function projectChapters(project:Project,assets:Assets,lang:Lang){
 const study=caseStudies[project.slug];
 if(!study)return assets.length?[{assets,title:lang==='en'?'Project photographs':'صور المشروع',description:''}]:[];
 const assigned=new Set<Assets[number]>();
 const result=study.groups.map(group=>{
  const byKey=new Map(group.keys.map((key,index)=>[key,index]));
  const items=assets.filter(asset=>asset.kind==='image'&&byKey.has(projectPhotoKey(asset.url)||''));
  items.sort((a,b)=>byKey.get(projectPhotoKey(a.url)!)!-byKey.get(projectPhotoKey(b.url)!)!);
  items.forEach(asset=>assigned.add(asset));
  return {assets:items,...group[lang]};
 }).filter(group=>group.assets.length);
 // New CMS media remains visible without assigning it an unverified construction stage.
 const additional=assets.filter(asset=>!assigned.has(asset));
 if(additional.length)result.push({assets:additional,title:lang==='en'?'Further project photographs':'صور إضافية من المشروع',description:''});
 return result;
}

/** Edit only known case studies. New CMS projects and unknown media remain intact. */
export function withProjectEditorial(project:Project,lang:Lang):Project{
 const study=caseStudies[project.slug];if(!study)return project;
 const assets=projectChapters(project,project.assets||[],lang).flatMap(group=>group.assets.map(asset=>{
  const known=projectPhotoKey(asset.url);
  return known?{...asset,caption:group.title}:asset;
 }));
 return {...project,...study[lang],assets};
}
