// ================================================================
// DILO DIGITAL MX — CENTRALIZED SEO CONFIGURATION & HEAD MANAGER
// Shared across client SPA router (src/main.js) and static HTML
// post-build prerenderer (scripts/prerender-seo.mjs).
// ================================================================

import { CATEGORIES } from '../data/categories.js';
import { SERVICE_BLUEPRINTS } from '../data/serviceBlueprints.js';
import { PROJECTS } from '../data/projects.js';

export const SITE_ORIGIN = 'https://www.dilodigitalmx.com';
export const SITE_NAME = 'Dilo Digital MX';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/brand/dilo-logo-dark.png`;

function toAbsoluteImage(img) {
  if (!img) return DEFAULT_OG_IMAGE;
  if (img.startsWith('http://') || img.startsWith('https://')) return img;
  return `${SITE_ORIGIN}${img.startsWith('/') ? '' : '/'}${img}`;
}

function buildCanonical(cleanPath) {
  if (!cleanPath || cleanPath === '/') return `${SITE_ORIGIN}/`;
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${SITE_ORIGIN}${normalized.replace(/\/+$/, '')}`;
}

function buildAgencyJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: DEFAULT_OG_IMAGE,
    image: DEFAULT_OG_IMAGE,
    description:
      'Agencia creativa, jurídica y digital en CDMX especializada en Branding, Registro de Marca ante el IMPI, Desarrollo Web Headless, Meta & Google Ads, SEO/GEO y Producción UGC.',
    telephone: '+52-55-9244-1070',
    email: 'hola@dilodigitalmx.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ciudad de México',
      addressRegion: 'CDMX',
      addressCountry: 'MX'
    },
    areaServed: {
      '@type': 'Country',
      name: 'México'
    }
  };
}

function buildServiceJsonLd({ name, description, cleanPath }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: buildCanonical(cleanPath),
    provider: {
      '@type': 'ProfessionalService',
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`
    },
    areaServed: {
      '@type': 'Country',
      name: 'México'
    }
  };
}

function buildCreativeWorkJsonLd(project, cleanPath) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${project.title} — Caso de Éxito ${SITE_NAME}`,
    headline: project.title,
    description: project.summary,
    url: buildCanonical(cleanPath),
    image: toAbsoluteImage(project.coverImage),
    datePublished: `${project.year || '2025'}-01-01`,
    creator: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`
    }
  };
}

function buildWebPageJsonLd({ title, description, cleanPath }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: buildCanonical(cleanPath),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`
    }
  };
}

// Static core & legal routes
const STATIC_ROUTE_CONFIGS = [
  {
    cleanPath: '/',
    title: 'Dilo Digital MX | Agencia de Branding, Headless Web & Performance en CDMX',
    description:
      'En un mundo donde eres lo que dices, Dilo Digital. Agencia creativa y digital en CDMX: Branding, Registro de Marca IMPI, Desarrollo Web Headless, Meta & Google Ads y Producción UGC.',
    h1: 'Agencia de Branding, Desarrollo Web Headless y Performance en CDMX',
    lead:
      'Creamos identidades de alto impacto, blindamos tu marca ante el IMPI, desarrollamos plataformas web sub-segundo y escalamos tus ventas con campañas medidas a ROAS.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: buildAgencyJsonLd()
  },
  {
    cleanPath: '/branding',
    title: 'Paquetes de Branding e Identidad Visual en México | Dilo Digital MX',
    description:
      'Cotiza y contrata tu paquete de branding estratégico en línea: diseño de logotipo, manual de identidad corporativa, papelería y registro de marca IMPI con precios cerrados y CFDI.',
    h1: 'Paquetes de Branding Estratégico e Identidad Visual',
    lead:
      'Construimos marcas memorables con sistemas gráficos a medida, manual de identidad completo, cesión total de derechos y opción de blindaje legal ante el IMPI.',
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-branding.jpg`
  },
  {
    cleanPath: '/registro-marca',
    title: 'Registro de Marca ante el IMPI en Línea | Búsqueda Fonética | Dilo Digital MX',
    description:
      'Registra tu marca ante el IMPI 100% en línea. Búsqueda fonética en las 45 clases NIZA, dictamen legal en 24h, gestión con abogados especialistas y protección por 10 años en México.',
    h1: 'Registra tu Marca ante el IMPI en Línea',
    lead:
      'Blindaje legal por 10 años en todo México con análisis de viabilidad fonética, clasificación NIZA, presentación oficial del expediente y portal de seguimiento 24/7.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  },
  {
    cleanPath: '/portafolio',
    title: 'Portafolio y Casos de Éxito de Branding, Web & Ads | Dilo Digital MX',
    description:
      'Explora los casos de éxito de Dilo Digital MX: marcas registradas ante el IMPI, plataformas ecommerce Headless de 0.7s FCP y campañas Performance Ads con ROAS superior a 5x.',
    h1: 'Proyectos y Casos de Éxito que Dejan Marca',
    lead:
      'Conoce resultados reales en branding, blindaje IMPI, arquitectura web Headless, posicionamiento SEO/GEO, producción 4K y crecimiento comercial en México.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  },
  {
    cleanPath: '/nosotros',
    title: 'Nosotros | Agencia Creativa, Jurídica y Digital en CDMX | Dilo Digital MX',
    description:
      'Conoce al equipo multidisciplinario de Dilo Digital MX en Ciudad de México: estrategas de marca, abogados de propiedad industrial, ingenieros web Headless y especialistas en performance.',
    h1: 'En un Mundo donde Eres lo que Dices, Dilo Digital',
    lead:
      'Somos una agencia creativa, jurídica y de performance con sede en CDMX dedicada a construir activos de marca protegidos y plataformas digitales que facturan.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  },
  {
    cleanPath: '/contacto',
    title: 'Contacto y Cotización de Proyectos Digitales en CDMX | Dilo Digital MX',
    description:
      'Agenda una consultoría o solicita una cotización personalizada con Dilo Digital MX. Atención directa por WhatsApp y correo en menos de 24 horas hábiles desde Ciudad de México.',
    h1: 'Hablemos de tu Próximo Gran Proyecto Digital',
    lead:
      'Cuéntanos tus objetivos de negocio y recibe una propuesta estratégica a la medida para branding, registro IMPI, desarrollo web o campañas de adquisición.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  },
  {
    cleanPath: '/aviso-de-privacidad',
    title: 'Aviso de Privacidad Integral | Dilo Digital MX',
    description:
      'Consulta el Aviso de Privacidad Integral de Dilo Digital MX conforme a la LFPDPPP: tratamiento de datos personales, finalidades, medidas de seguridad y ejercicio de derechos ARCO.',
    h1: 'Aviso de Privacidad Integral',
    lead:
      'En cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, informamos cómo recabamos, utilizamos y protegemos tus datos.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  },
  {
    cleanPath: '/terminos-y-condiciones',
    title: 'Términos y Condiciones de Contratación | Dilo Digital MX',
    description:
      'Revisa los términos y condiciones de contratación en línea de Dilo Digital MX: alcances de servicio, trámites ante el IMPI, esquemas de pago, facturación CFDI 4.0 y propiedad intelectual.',
    h1: 'Términos y Condiciones de Contratación',
    lead:
      'Condiciones legales que regulan la contratación de servicios creativos, desarrollo tecnológico y gestión de propiedad industrial en Dilo Digital MX.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  },
  {
    cleanPath: '/terminos',
    title: 'Términos de Servicio Online y Facturación | Dilo Digital MX',
    description:
      'Condiciones generales de servicio en línea de Dilo Digital MX: pagos con tarjeta, SPEI y OXXO, anticipos 50/50, emisión de CFDI y políticas aplicables en México.',
    h1: 'Términos y Condiciones de Servicio',
    lead:
      'Lineamientos comerciales, métodos de pago certificados, plazos de entrega y cesión de derechos patrimoniales para clientes de Dilo Digital MX.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE
  }
];

// Tailored SEO metadata for each Category (/categoria/<slug>)
const CATEGORY_SEO_OVERRIDES = {
  'branding-diseno': {
    title: 'Branding & Diseño de Identidad Corporativa en CDMX | Dilo Digital MX',
    description:
      'Agencia de Branding y Diseño en CDMX: naming, diseño de logotipo, manual de identidad corporativa, packaging, papelería comercial y registro de marca ante el IMPI.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-branding.jpg`
  },
  'marketing-digital': {
    title: 'Agencia de Marketing Digital & Performance Ads en México | Dilo Digital MX',
    description:
      'Estrategias de Marketing Digital orientadas a ventas y ROAS: Google Ads, Meta Ads, TikTok Ads, LinkedIn B2B, gestión de redes sociales y funnels automatizados a WhatsApp.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-marketing.jpg`
  },
  'desarrollo-web-ecommerce': {
    title: 'Desarrollo Web Corporativo & Tiendas Ecommerce en México | Dilo Digital MX',
    description:
      'Diseño y desarrollo web UX/UI de velocidad extrema (0.8s FCP), tiendas online B2C/B2B con Stripe, Mercado Pago y SPEI, y arquitectura moderna Wix Studio & Headless.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-web.jpg`
  },
  'seo-posicionamiento': {
    title: 'Agencia SEO & Posicionamiento Orgánico en Google e IA | Dilo Digital MX',
    description:
      'Posicionamiento web SEO técnico, SEO Local en México y optimización GEO para motores de IA (Google Gemini, ChatGPT y Perplexity) orientado a captar demanda calificada.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-seo.jpg`
  },
  'produccion-digital': {
    title: 'Producción Audiovisual 4K, Fotografía & Contenido UGC | Dilo Digital MX',
    description:
      'Casa productora creativa en CDMX: video comercial 4K, fotografía de producto en estudio, tomas aéreas con drone certificado y red de creadores UGC para anuncios de alto CTR.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-produccion.jpg`
  },
  'tecnologia-soluciones': {
    title: 'Automatización Comercial, WhatsApp IA & Integración CRM | Dilo Digital MX',
    description:
      'Soluciones tecnológicas a medida: agentes conversacionales de IA en WhatsApp Business API, integración con HubSpot y Kommo, automatizaciones n8n/Make y portales privados.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-tecnologia.jpg`
  }
};

// Tailored SEO metadata for every Service (/servicio/<slug>)
const SERVICE_ROUTE_CONFIGS = [
  {
    slug: 'branding-diseno',
    blueprintId: 'branding',
    title: 'Servicio de Creación de Marca, Logotipo y Blindaje IMPI | Dilo Digital MX',
    description:
      'Construimos activos de marca sin plantillas: arquitectura visual, retícula de logotipo, guías de estilo editables, packaging y protección territorial por 10 años ante el IMPI.',
    h1: 'Servicio de Branding Estratégico y Blindaje Legal IMPI',
    lead:
      'Unificamos dirección de arte, diseño de identidad visual y registro oficial ante el IMPI bajo un mismo sprint con entregables editables y cesión patrimonial.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-branding.jpg`
  },
  {
    slug: 'marketing-digital',
    blueprintId: 'marketing',
    title: 'Servicio de Campañas Digitales y Adquisición de Clientes | Dilo Digital MX',
    description:
      'Arquitectura integral de adquisición digital: planeación de medios, atribución con Conversion API, testing semanal de creativos y optimización continua de costo por lead.',
    h1: 'Servicio de Marketing Digital y Adquisición Medida a Ventas',
    lead:
      'Conectamos estrategia comercial, anuncios de alta retención, landing pages veloces y trazabilidad en CRM para convertir presupuesto publicitario en margen neto.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-marketing.jpg`
  },
  {
    slug: 'meta-google-ads-performance',
    blueprintId: 'marketing',
    title: 'Agencia de Meta Ads, Google Ads & TikTok Performance | Dilo Digital MX',
    description:
      'Gestión experta de pauta en Google Search, Shopping, Performance Max, Meta Ads y TikTok Ads con ROAS promedio de 4.8x y dashboards de atribución en tiempo real.',
    h1: 'Performance Ads en Meta, Google y TikTok con ROAS Comprobado',
    lead:
      'Operamos campañas de respuesta directa hacia ecommerce y WhatsApp Business con segmentación avanzada, CAPI server-side y rotación creativa constante.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-marketing.jpg`
  },
  {
    slug: 'desarrollo-web-wix-headless',
    blueprintId: 'web-ecommerce',
    title: 'Desarrollo Web Wix Headless & Vite en México | Dilo Digital MX',
    description:
      'Especialistas en Wix Studio Headless + Vite y React en México: gestiona tu catálogo sin código con tiempos de carga de 0.8s, Core Web Vitals en verde y pasarelas mexicanas.',
    h1: 'Desarrollo Web en Arquitectura Wix Headless + Vite',
    lead:
      'Combinamos el panel autoadministrable de Wix Studio con un frontend desacoplado ultrarrápido sobre CDN global para maximizar conversión móvil y SEO.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-web.jpg`
  },
  {
    slug: 'desarrollo-web-ecommerce',
    blueprintId: 'web-ecommerce',
    title: 'Servicio de Desarrollo de Tiendas en Línea y Ecommerce B2B/D2C | Dilo Digital MX',
    description:
      'Creamos tiendas ecommerce de alta conversión con checkout Stripe, Mercado Pago, SPEI, OXXO, meses sin intereses y logística automatizada con Skydropx y Envia.com.',
    h1: 'Desarrollo de Plataformas Ecommerce B2C y Mayoristas B2B',
    lead:
      'Tiendas en línea robustas con catálogos sincronizados, filtros instantáneos, suscripciones recurrentes y experiencia de compra móvil sin fricción.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-web.jpg`
  },
  {
    slug: 'desarrollo-web',
    blueprintId: 'web-ecommerce',
    title: 'Diseño y Desarrollo de Páginas Web Profesionales en CDMX | Dilo Digital MX',
    description:
      'Diseño y programación de sitios web corporativos, landing pages para pauta y cotizadores interactivos a medida en CDMX con velocidad sub-segundo y código 100% tuyo.',
    h1: 'Diseño y Desarrollo de Sitios Web Pensados para Vender',
    lead:
      'Transformamos tu sitio corporativo en tu mejor canal comercial con arquitectura UX/UI en Figma, carga en menos de un segundo y propiedad total de código y dominio.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-web.jpg`
  },
  {
    slug: 'web',
    blueprintId: 'web-ecommerce',
    title: 'Ingeniería Web Moderna, UX/UI & Landing Pages | Dilo Digital MX',
    description:
      'Ingeniería web moderna para marcas líderes: micrositios, landing pages de conversión, rediseño de portales lentos y optimización PageSpeed 99/100 en dispositivos móviles.',
    h1: 'Ingeniería Web Moderna y Experiencias UX/UI de Alta Conversión',
    lead:
      'Desarrollamos interfaces digitales a medida que eliminan tiempos de espera, elevan la autoridad de tu marca y guían a cada visitante hacia la cotización o compra.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-web.jpg`
  },
  {
    slug: 'seo-posicionamiento',
    blueprintId: 'seo',
    title: 'Servicio de Auditoría SEO Técnico, SEO Local y GEO IA | Dilo Digital MX',
    description:
      'Servicio especializado de auditoría SEO técnica, arquitectura de silos, marcado Schema.org, Google Business Profile y posicionamiento GEO en respuestas de IA generativa.',
    h1: 'Auditoría SEO Técnico, Posicionamiento Local y Búsqueda IA (GEO)',
    lead:
      'Capturamos búsquedas transaccionales en Google Maps, resultados orgánicos Top 3 y recomendaciones directas en asistentes de inteligencia artificial.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-seo.jpg`
  },
  {
    slug: 'produccion-audiovisual-ugc',
    blueprintId: 'produccion',
    title: 'Agencia de Creadores UGC, Video Comercial & Drone 4K | Dilo Digital MX',
    description:
      'Producción de anuncios UGC con creadores verificados, guiones con hooks A/B para Meta y TikTok Ads, filmación comercial en 4K 60fps y fotografía aérea con drone en México.',
    h1: 'Producción de Contenido UGC, Comerciales 4K y Tomas con Drone',
    lead:
      'Diseñamos, filmamos y editamos piezas audiovisuales nativas y cinematográficas enfocadas en elevar el CTR y reducir el costo por adquisición de tus campañas.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-produccion.jpg`
  },
  {
    slug: 'produccion-digital',
    blueprintId: 'produccion',
    title: 'Servicio de Fotografía de Producto y Producción de Video en CDMX | Dilo Digital MX',
    description:
      'Sesiones de fotografía publicitaria para ecommerce, retrato corporativo, reels verticales 9:16, color grading cinematográfico y motion graphics 2D/3D con licencia para pauta.',
    h1: 'Producción Digital, Fotografía de Estudio y Video para Marcas',
    lead:
      'Cada jornada de rodaje está estructurada por bloques para entregarte tu comercial maestro, cortes verticales listos para pautar y banco fotográfico de alta resolución.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-produccion.jpg`
  },
  {
    slug: 'tecnologia-soluciones',
    blueprintId: 'tecnologia',
    title: 'Desarrollo de Agentes IA para WhatsApp, Bots & Automatización CRM | Dilo Digital MX',
    description:
      'Implementamos agentes de IA conversacional en WhatsApp Business API, sincronización bidireccional con Kommo y HubSpot, cotizadores paramétricos y tableros Looker BI.',
    h1: 'Agentes de WhatsApp con IA, Automatización CRM y Software a Medida',
    lead:
      'Automatizamos la atención, calificación y agendamiento de prospectos en menos de 30 segundos las 24 horas del día, integrando tus canales de venta sin fricción.',
    ogImage: `${SITE_ORIGIN}/images/heroes/hero-tecnologia.jpg`
  }
];

/**
 * Builds the complete list of canonical routes to be statically prerendered
 * into dist/<route>/index.html and published in public/sitemap.xml.
 */
export function getAllPrerenderRoutes() {
  const routes = [];

  // 1. Static & Legal pages
  for (const item of STATIC_ROUTE_CONFIGS) {
    const canonical = buildCanonical(item.cleanPath);
    routes.push({
      cleanPath: item.cleanPath,
      title: item.title,
      description: item.description,
      canonical,
      ogType: item.ogType || 'website',
      ogImage: item.ogImage || DEFAULT_OG_IMAGE,
      h1: item.h1,
      lead: item.lead,
      jsonLd:
        item.jsonLd ||
        buildWebPageJsonLd({
          title: item.title,
          description: item.description,
          cleanPath: item.cleanPath
        })
    });
  }

  // 2. Category pages (/categoria/<slug>)
  for (const cat of CATEGORIES) {
    const cleanPath = `/categoria/${cat.slug}`;
    const override = CATEGORY_SEO_OVERRIDES[cat.slug] || {};
    const title = override.title || `${cat.title} en México | ${SITE_NAME}`;
    const description = override.description || `${cat.concept} ${cat.tagline}`;
    const ogImage = override.ogImage || DEFAULT_OG_IMAGE;

    routes.push({
      cleanPath,
      title,
      description,
      canonical: buildCanonical(cleanPath),
      ogType: 'website',
      ogImage,
      h1: `${cat.title} — ${SITE_NAME}`,
      lead: `${cat.concept} ${cat.tagline}`,
      jsonLd: buildServiceJsonLd({
        name: cat.title,
        description,
        cleanPath
      })
    });
  }

  // 3. Service pages (/servicio/<slug>)
  for (const svc of SERVICE_ROUTE_CONFIGS) {
    const cleanPath = `/servicio/${svc.slug}`;
    const bp = SERVICE_BLUEPRINTS[svc.blueprintId];
    const lead = svc.lead || bp?.porqueManifesto || svc.description;

    routes.push({
      cleanPath,
      title: svc.title,
      description: svc.description,
      canonical: buildCanonical(cleanPath),
      ogType: 'website',
      ogImage: svc.ogImage || DEFAULT_OG_IMAGE,
      h1: svc.h1,
      lead,
      jsonLd: buildServiceJsonLd({
        name: svc.h1,
        description: svc.description,
        cleanPath
      })
    });
  }

  // 4. Portfolio Case Studies (/proyecto/<slug>)
  for (const project of PROJECTS) {
    const slug = project.slug || project.id;
    const cleanPath = `/proyecto/${slug}`;
    const title = `${project.title} | Caso de Éxito ${project.categoryName} | ${SITE_NAME}`;
    const description = `${project.summary} ${project.resultsSummary}`.slice(0, 290);

    routes.push({
      cleanPath,
      title,
      description,
      canonical: buildCanonical(cleanPath),
      ogType: 'article',
      ogImage: toAbsoluteImage(project.coverImage),
      h1: `${project.title} — Caso de Éxito ${project.categoryName}`,
      lead: `${project.summary} ${project.resultsSummary}`,
      jsonLd: buildCreativeWorkJsonLd(project, cleanPath)
    });
  }

  return routes;
}

const PRERENDER_ROUTE_MAP = new Map(
  getAllPrerenderRoutes().map((r) => [r.cleanPath, r])
);

function findProjectByAnyIdentifier(slugOrId) {
  if (!slugOrId) return null;
  const target = String(slugOrId).toLowerCase().trim();
  return (
    PROJECTS.find(
      (p) =>
        p.id.toLowerCase() === target ||
        p.slug?.toLowerCase() === target ||
        p.id.replace('case-', '').toLowerCase() === target
    ) || null
  );
}

/**
 * Normalizes any `#/...` hash path or `/...` pathname into a clean pathname
 * and resolves its exact SEO configuration.
 */
export function resolveRouteSeo(hashOrPath = '/') {
  let clean = String(hashOrPath || '/')
    .split('?')[0]
    .replace(/^#/, '')
    .trim();

  if (!clean || clean === '/') {
    return PRERENDER_ROUTE_MAP.get('/');
  }

  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }
  clean = clean.replace(/\/+$/, '') || '/';

  // Direct exact match
  if (PRERENDER_ROUTE_MAP.has(clean)) {
    return PRERENDER_ROUTE_MAP.get(clean);
  }

  // Known route aliases
  if (clean === '/categoria/branding-identidad' || clean === '/categorias') {
    return PRERENDER_ROUTE_MAP.get('/categoria/branding-diseno');
  }
  if (clean === '/privacidad') {
    return PRERENDER_ROUTE_MAP.get('/aviso-de-privacidad');
  }
  if (clean === '/portal' || clean === '/portal-tramites' || clean === '/mi-cuenta' || clean === '/usuario') {
    return {
      cleanPath: '/portal-tramites',
      title: `Portal de Trámites y Seguimiento IMPI | ${SITE_NAME}`,
      description:
        'Consulta en tiempo real el estatus de tu expediente de registro de marca ante el IMPI y tus proyectos activos con Dilo Digital MX.',
      canonical: buildCanonical('/portal-tramites'),
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE
    };
  }

  // Service alias resolution
  if (clean.startsWith('/servicio/')) {
    const slug = clean.replace('/servicio/', '').toLowerCase();
    const aliasMap = {
      branding: '/servicio/branding-diseno',
      marketing: '/servicio/marketing-digital',
      'web-ecommerce': '/servicio/desarrollo-web-ecommerce',
      seo: '/servicio/seo-posicionamiento',
      produccion: '/servicio/produccion-digital',
      tecnologia: '/servicio/tecnologia-soluciones'
    };
    if (aliasMap[slug] && PRERENDER_ROUTE_MAP.has(aliasMap[slug])) {
      return PRERENDER_ROUTE_MAP.get(aliasMap[slug]);
    }
  }

  // Project ID/short-slug resolution (e.g. /proyecto/case-aurora -> /proyecto/aurora-joyeria)
  if (clean.startsWith('/proyecto/')) {
    const rawId = clean.replace('/proyecto/', '');
    const project = findProjectByAnyIdentifier(rawId);
    if (project) {
      return PRERENDER_ROUTE_MAP.get(`/proyecto/${project.slug || project.id}`);
    }
  }

  return PRERENDER_ROUTE_MAP.get('/');
}

/**
 * Updates browser <head> tags dynamically on SPA route transitions.
 */
export function applyRouteSeo(hashOrPath) {
  if (typeof document === 'undefined') return;
  const seo = resolveRouteSeo(hashOrPath);
  if (!seo) return;

  document.title = seo.title;

  const setMeta = (attrName, attrValue, content) => {
    let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('name', 'description', seo.description);

  setMeta('property', 'og:type', seo.ogType || 'website');
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', seo.canonical);
  setMeta('property', 'og:image', seo.ogImage || DEFAULT_OG_IMAGE);

  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:image', seo.ogImage || DEFAULT_OG_IMAGE);

  let canonicalEl = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', seo.canonical);
}
