import type { Language } from '@/lib/i18n';
import type { LandingSlug } from '@/lib/i18n/paths';
import type { ServiceKey } from '@/lib/i18n/types';

export interface LandingPageCopy {
  title: string;
  description: string;
  h1: string;
  lead: string;
  body: readonly string[];
  bullets: readonly string[];
  cta: string;
}

export interface LandingPageDef {
  slug: LandingSlug;
  service: ServiceKey;
  copy: Record<Language, LandingPageCopy>;
}

export const LANDING_PAGES: readonly LandingPageDef[] = [
  {
    slug: 'villa-renovation-marbella',
    service: 'construction',
    copy: {
      en: {
        title: 'Villa Renovation Marbella | SPS Marbella',
        description:
          'Luxury villa renovation in Marbella and Costa del Sol. Complete renovations delivered by one experienced SPS team from concept to completion.',
        h1: 'Villa Renovation in Marbella',
        lead: 'Complete villa renovations shaped around how you want to live — with architecture, construction and interiors under one roof.',
        body: [
          'SPS Marbella plans and delivers full villa renovations across Marbella, Benahavís, Nueva Andalucía and the wider Costa del Sol.',
          'One project director coordinates design, licences, construction and finishing, so every decision stays connected from the first site visit to handover.',
        ],
        bullets: [
          'Full villa and apartment renovations',
          'Structural works, extensions and reconfigurations',
          'Turnkey delivery with interiors and custom joinery',
          'Swedish-, English- and Spanish-speaking team',
        ],
        cta: 'Discuss your renovation',
      },
      sv: {
        title: 'Villarenovering Marbella | SPS Marbella',
        description:
          'Exklusiv villarenovering i Marbella och Costa del Sol. Totalrenoveringar av ett erfaret SPS-team från idé till färdigt hem.',
        h1: 'Villarenovering i Marbella',
        lead: 'Totalrenoveringar utformade efter hur du vill leva — med arkitektur, byggnation och inredning under samma tak.',
        body: [
          'SPS Marbella planerar och genomför villarenoveringar i Marbella, Benahavís, Nueva Andalucía och hela Costa del Sol.',
          'En projektledare samordnar design, lov, produktion och finish så att varje beslut hänger ihop från första platsbesök till överlämning.',
        ],
        bullets: [
          'Totalrenovering av villor och lägenheter',
          'Stomme, tillbyggnader och omdisponering',
          'Nyckelfärdigt med inredning och specialsnickeri',
          'Svensk-, engelskspråkigt och spansktalande team',
        ],
        cta: 'Berätta om din renovering',
      },
      es: {
        title: 'Renovación de Villas Marbella | SPS Marbella',
        description:
          'Renovación de villas de lujo en Marbella y Costa del Sol. Reformas integrales con un equipo SPS experimentado de principio a fin.',
        h1: 'Renovación de villas en Marbella',
        lead: 'Reformas integrales pensadas para su forma de vivir — con arquitectura, construcción e interiores en un solo equipo.',
        body: [
          'SPS Marbella planifica y ejecuta renovaciones de villas en Marbella, Benahavís, Nueva Andalucía y la Costa del Sol.',
          'Un director de proyecto coordina diseño, licencias, obra y acabados para que cada decisión esté conectada hasta la entrega.',
        ],
        bullets: [
          'Reformas integrales de villas y apartamentos',
          'Obra estructural, ampliaciones y redistribuciones',
          'Llave en mano con interiores y carpintería a medida',
          'Equipo en sueco, inglés y español',
        ],
        cta: 'Hablemos de su reforma',
      },
    },
  },
  {
    slug: 'construction-company-marbella',
    service: 'construction',
    copy: {
      en: {
        title: 'Construction Company Marbella | SPS Marbella',
        description:
          'SPS Marbella is a construction company for luxury villas on the Costa del Sol — renovations, new builds and turnkey delivery.',
        h1: 'Construction Company in Marbella',
        lead: 'A construction partner for demanding villa projects — clear process, careful detailing, one point of contact.',
        body: [
          'Whether you are renovating an existing home or building new, SPS brings construction knowledge from two decades of delivery.',
          'We work across Marbella and neighbouring areas including Estepona, San Pedro and Benahavís.',
        ],
        bullets: [
          'New builds from the ground up',
          'Complete renovations and extensions',
          'Planning, coordination and site delivery',
          'Joined-up finishes and handover',
        ],
        cta: 'Start a conversation',
      },
      sv: {
        title: 'Byggföretag Marbella | SPS Marbella',
        description:
          'SPS Marbella är ett byggföretag för exklusiva villor på Costa del Sol — renovering, nybyggnation och nyckelfärdig leverans.',
        h1: 'Byggföretag i Marbella',
        lead: 'En byggpartner för krävande villaprojekt — tydlig process, omsorgsfulla detaljer, en kontaktperson.',
        body: [
          'Oavsett om du renoverar eller bygger nytt tillför SPS två decenniers erfarenhet från projektleverans.',
          'Vi arbetar i Marbella och närområden som Estepona, San Pedro och Benahavís.',
        ],
        bullets: [
          'Nybyggnation från grunden',
          'Totalrenoveringar och tillbyggnader',
          'Planering, samordning och produktion',
          'Sammanhållen finish och överlämning',
        ],
        cta: 'Starta en dialog',
      },
      es: {
        title: 'Empresa de Construcción Marbella | SPS Marbella',
        description:
          'SPS Marbella es una empresa de construcción para villas de lujo en la Costa del Sol — reformas, obra nueva y entrega llave en mano.',
        h1: 'Empresa de construcción en Marbella',
        lead: 'Un partner de construcción para proyectos exigentes — proceso claro, detalle cuidado, un interlocutor.',
        body: [
          'Tanto si reforma como si construye de nuevo, SPS aporta dos décadas de experiencia en entrega de proyectos.',
          'Trabajamos en Marbella y zonas próximas como Estepona, San Pedro y Benahavís.',
        ],
        bullets: [
          'Obra nueva desde cero',
          'Reformas integrales y ampliaciones',
          'Planificación, coordinación y ejecución',
          'Acabados y entrega unidos',
        ],
        cta: 'Empezar la conversación',
      },
    },
  },
  {
    slug: 'luxury-renovation-costa-del-sol',
    service: 'construction',
    copy: {
      en: {
        title: 'Luxury Renovation Costa del Sol | SPS Marbella',
        description:
          'Luxury home renovation on the Costa del Sol. SPS Marbella delivers premium renovations with architecture and interiors included.',
        h1: 'Luxury Renovation on the Costa del Sol',
        lead: 'Premium renovations for homeowners who want one team to own the whole journey.',
        body: [
          'From Golden Mile villas to hillside homes inland, we renovate with the same standard of care: clear scope, careful craftsmanship and calm project leadership.',
        ],
        bullets: [
          'High-spec material and finish selection',
          'Coordination of specialists and trades',
          'Interiors and custom furniture options',
          'Discreet, organised site management',
        ],
        cta: 'Plan your renovation',
      },
      sv: {
        title: 'Lyxrenovering Costa del Sol | SPS Marbella',
        description:
          'Lyxrenovering på Costa del Sol. SPS Marbella levererar premiumrenoveringar med arkitektur och inredning inkluderat.',
        h1: 'Lyxrenovering på Costa del Sol',
        lead: 'Premiumrenoveringar för dig som vill att ett team ska äga hela resan.',
        body: [
          'Från Golden Mile till hus i bergen renoverar vi med samma omsorg: tydlig omfattning, hantverk och lugn projektledning.',
        ],
        bullets: [
          'Material- och finishval i hög klass',
          'Samordning av specialister och yrkesgrupper',
          'Inredning och måttanpassade möbler',
          'Diskret och organiserad platsledning',
        ],
        cta: 'Planera din renovering',
      },
      es: {
        title: 'Renovación de Lujo Costa del Sol | SPS Marbella',
        description:
          'Renovación de lujo en la Costa del Sol. SPS Marbella entrega reformas premium con arquitectura e interiores incluidos.',
        h1: 'Renovación de lujo en la Costa del Sol',
        lead: 'Reformas premium para quienes quieren un solo equipo en todo el proceso.',
        body: [
          'Desde villas en Golden Mile hasta casas en la sierra, renovamos con el mismo cuidado: alcance claro, oficio y dirección serena.',
        ],
        bullets: [
          'Selección de materiales y acabados de alto nivel',
          'Coordinación de especialistas y oficios',
          'Interiores y mobiliario a medida',
          'Gestión de obra discreta y ordenada',
        ],
        cta: 'Planifique su reforma',
      },
    },
  },
  {
    slug: 'interior-design-marbella',
    service: 'interiors',
    copy: {
      en: {
        title: 'Interior Design Marbella | SPS Marbella',
        description:
          'Luxury interior design and bespoke joinery in Marbella. Interiors designed with the build so every detail fits.',
        h1: 'Interior Design in Marbella',
        lead: 'Interiors made for your home — and made to fit — with custom joinery and a calm, lasting atmosphere.',
        body: [
          'SPS interiors sit inside the same project as architecture and construction, so finishes, furniture and spatial decisions stay coherent.',
        ],
        bullets: [
          'Interior concepts and material palettes',
          'Bespoke kitchens, wardrobes and joinery',
          'Furniture and styling coordination',
          'Delivery aligned with the building programme',
        ],
        cta: 'Explore interiors',
      },
      sv: {
        title: 'Inredning Marbella | SPS Marbella',
        description:
          'Exklusiv inredning och specialsnickeri i Marbella. Interiörer designade tillsammans med bygget så varje detalj passar.',
        h1: 'Inredning i Marbella',
        lead: 'Inredning skapad för ditt hem — och anpassad efter det — med specialsnickeri och en lugn, bestående känsla.',
        body: [
          'SPS inredning ingår i samma projekt som arkitektur och byggnation, så finish, möbler och rumsliga beslut hänger ihop.',
        ],
        bullets: [
          'Inredningskoncept och materialpaletter',
          'Måttanpassade kök, garderober och snickerier',
          'Möbler och styling',
          'Leverans i takt med byggprogrammet',
        ],
        cta: 'Utforska inredning',
      },
      es: {
        title: 'Diseño de Interiores Marbella | SPS Marbella',
        description:
          'Interiorismo de lujo y carpintería a medida en Marbella. Interiores diseñados con la obra para que cada detalle encaje.',
        h1: 'Diseño de interiores en Marbella',
        lead: 'Interiores hechos para su hogar — y a medida — con carpintería personalizada y una atmósfera serena.',
        body: [
          'Los interiores SPS forman parte del mismo proyecto que arquitectura y construcción, para que acabados y mobiliario sean coherentes.',
        ],
        bullets: [
          'Conceptos de interior y paletas materiales',
          'Cocinas, vestidores y carpintería a medida',
          'Mobiliario y styling',
          'Entrega alineada con el programa de obra',
        ],
        cta: 'Descubrir interiores',
      },
    },
  },
  {
    slug: 'architecture-villa-design-marbella',
    service: 'architecture',
    copy: {
      en: {
        title: 'Architecture & Villa Design Marbella | SPS',
        description:
          'Villa architecture and design in Marbella. Concepts, drawings and licence support from SPS Marbella.',
        h1: 'Architecture & Villa Design in Marbella',
        lead: 'A clear architectural vision for a home that belongs to its site — and can be built with confidence.',
        body: [
          'We develop architectural concepts around lifestyle, light and landscape, then take drawings through to buildable documentation and licence support.',
        ],
        bullets: [
          'Architectural concepts and massing',
          'Detailed drawings and documentation',
          'Building licence application support',
          'Handover into construction with the same team',
        ],
        cta: 'Talk about design',
      },
      sv: {
        title: 'Arkitektur & Villadesign Marbella | SPS',
        description:
          'Villaarkitektur och design i Marbella. Koncept, ritningar och lovstöd från SPS Marbella.',
        h1: 'Arkitektur och villadesign i Marbella',
        lead: 'En tydlig arkitektonisk vision för ett hem som hör till platsen — och går att bygga tryggt.',
        body: [
          'Vi tar fram arkitektkoncept utifrån livsstil, ljus och landskap, och för ritningar till byggbara underlag och lovstöd.',
        ],
        bullets: [
          'Arkitektkoncept och volymstudier',
          'Detaljritningar och dokumentation',
          'Stöd med bygglovsansökan',
          'Överlämning till produktion i samma team',
        ],
        cta: 'Prata design',
      },
      es: {
        title: 'Arquitectura y Diseño de Villas Marbella | SPS',
        description:
          'Arquitectura y diseño de villas en Marbella. Conceptos, planos y apoyo de licencias con SPS Marbella.',
        h1: 'Arquitectura y diseño de villas en Marbella',
        lead: 'Una visión arquitectónica clara para un hogar que pertenece a su entorno — y se puede construir con seguridad.',
        body: [
          'Desarrollamos conceptos según estilo de vida, luz y paisaje, y llevamos los planos a documentación ejecutable y apoyo de licencia.',
        ],
        bullets: [
          'Conceptos arquitectónicos y volumetría',
          'Planos detallados y documentación',
          'Apoyo en solicitud de licencia',
          'Paso a obra con el mismo equipo',
        ],
        cta: 'Hablar de diseño',
      },
    },
  },
  {
    slug: 'property-development-marbella',
    service: 'development',
    copy: {
      en: {
        title: 'Property Development Marbella | SPS Marbella',
        description:
          'Property development in Marbella with SPS — from opportunity assessment to a completed, well-built home.',
        h1: 'Property Development in Marbella',
        lead: 'A considered route from property to potential, with construction expertise built in.',
        body: [
          'SPS supports development projects where design quality and buildability matter as much as the opportunity itself.',
        ],
        bullets: [
          'Feasibility and project framing',
          'Design and construction coordination',
          'Delivery to a finished standard',
          'One accountable project lead',
        ],
        cta: 'Discuss a development',
      },
      sv: {
        title: 'Fastighetsutveckling Marbella | SPS Marbella',
        description:
          'Fastighetsutveckling i Marbella med SPS — från möjlighet till ett färdigt, välbyggt hem.',
        h1: 'Fastighetsutveckling i Marbella',
        lead: 'En genomtänkt väg från fastighet till potential, med byggkompetens inbyggd.',
        body: [
          'SPS stöttar utvecklingsprojekt där designkvalitet och byggbarhet väger lika tungt som själva möjligheten.',
        ],
        bullets: [
          'Genomförbarhet och projektram',
          'Samordning av design och produktion',
          'Leverans till färdig standard',
          'En ansvarig projektledare',
        ],
        cta: 'Diskutera ett projekt',
      },
      es: {
        title: 'Desarrollo Inmobiliario Marbella | SPS Marbella',
        description:
          'Desarrollo inmobiliario en Marbella con SPS — de la oportunidad a un hogar bien construido.',
        h1: 'Desarrollo inmobiliario en Marbella',
        lead: 'Una ruta considerada de la propiedad al potencial, con expertise de construcción integrada.',
        body: [
          'SPS apoya desarrollos donde la calidad de diseño y la constructibilidad importan tanto como la oportunidad.',
        ],
        bullets: [
          'Viabilidad y marco de proyecto',
          'Coordinación de diseño y obra',
          'Entrega a estándar terminado',
          'Un responsable de proyecto',
        ],
        cta: 'Hablar de un desarrollo',
      },
    },
  },
];

export function getLandingPage(slug: string): LandingPageDef | undefined {
  return LANDING_PAGES.find((page) => page.slug === slug);
}
