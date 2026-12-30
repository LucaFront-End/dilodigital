// ================================================================
// DILO DIGITAL — DESARROLLO WEB & E-COMMERCE · SEMANTIC UI EDITION
// Scroll-Driven 3D Multi-Device Continuum + Purpose-Built Web UIs
// Brand Tokens: Unbounded + Outfit, #FFFFFF / #F7F7F5, #0B0C0F, #FF5A1F
// ================================================================

import confetti from 'canvas-confetti';
import { PROJECT_BY_SLUG as portfolio } from '../data/projects.js';
import {
  registerServiceCleanup,
  cleanupServicePage
} from '../components/service/ServiceShared.js';

const DEVICE_META = [
  { num: '01 / 04', label: 'Studio CAB · Portafolio' },
  { num: '02 / 04', label: 'Sutra México · Tienda' },
  { num: '03 / 04', label: 'Maja World Wide · Catálogo' },
  { num: '04 / 04', label: 'Jasman y Velvet · Vista móvil' }
];

const SITE_TYPES = [
  {
    id: 'Sitio web',
    code: '01 · SERVICIOS & CORPORATIVO',
    desc: 'Presenta tu empresa con autoridad, posiciona tus servicios en Google y convierte visitas en cotizaciones.',
    ideal: 'Despachos, clínicas, constructoras, agencias y empresas de servicios B2B o B2C.',
    examples: [
      { project: portfolio.jasman, src: portfolio.jasman.coverImage, alt: 'Jasman · Citas y búsqueda de sucursales' },
      { project: portfolio['studio-cab'], src: portfolio['studio-cab'].coverImage, alt: 'Studio CAB · Portafolio de arquitectura' }
    ]
  },
  {
    id: 'Tienda online',
    code: '02 · E-COMMERCE D2C',
    desc: 'Catálogo autogestionable con carrito ágil, pagos con tarjeta a MSI, SPEI u OXXO y envíos automatizados.',
    ideal: 'Marcas propias, moda, cosmética, hogar y comercios que venden directo al público.',
    examples: [
      { project: portfolio.jasman, src: '/images/proyectos/jasman/tienda.webp', alt: 'Jasman Store · Tienda de llantas' },
      { project: portfolio.sutra, src: portfolio.sutra.gallery[0], alt: portfolio.sutra.galleryAlt[0] }
    ]
  },
  {
    id: 'Tienda mayorista',
    code: '03 · B2B & DISTRIBUIDORES',
    desc: 'Portal mayorista con precios escalonados por volumen, cuentas aprobadas, pedidos por lote y recompra rápida.',
    ideal: 'Fabricantes, importadores y distribuidores con catálogo por volumen o clientes recurrentes.',
    schematic: 'b2b'
  },
  {
    id: 'Plataforma de cursos',
    code: '04 · ACADEMIA & CURSOS',
    desc: 'Academia online con acceso privado para alumnos, lecciones en video, venta de cursos o membresías y certificados.',
    ideal: 'Academias, consultores, creadores y empresas que monetizan formación digital.',
    schematic: 'lms'
  }
];

const webCases = [portfolio.rutaxasia, portfolio['studio-cab'], portfolio.sutra, portfolio.maja, portfolio.jasman];

const ANATOMY_POINTS = [
  {
    shortLabel: '01 Titular', title: 'Un primer paso claro', arrow: 'Agendar o buscar',
    desc: 'Jasman ofrece dos opciones desde la portada. Puedes pedir una cita o encontrar el taller más cercano.',
    project: portfolio.jasman, badge: 'Citas'
  },
  {
    shortLabel: '02 Diseño', title: 'Un espacio a pantalla completa', arrow: 'Conocer el estudio',
    desc: 'En Studio CAB la foto de un interior ocupa toda la portada. La tipografía y los accesos al portafolio dejan la obra a la vista.',
    project: portfolio['studio-cab'], badge: 'Interiores'
  },
  {
    shortLabel: '03 Tienda', title: 'Elegir un producto', arrow: 'Explorar la colección',
    desc: 'Sutra reúne los filtros, las imágenes y los precios de sus velas de arena en una sola vista para facilitar la comparación.',
    project: portfolio.sutra, badge: 'Catálogo', detail: 0
  },
  {
    shortLabel: '04 Servicios', title: 'Encontrar el servicio indicado', arrow: 'Explorar servicios',
    desc: 'Jasman reúne los servicios por categoría. Los filtros y el buscador ayudan a encontrar desde un cambio de aceite hasta un paquete de mantenimiento.',
    project: portfolio.jasman, badge: 'Servicios', detail: 0
  },
  {
    shortLabel: '05 Mapa', title: 'Cobertura interactiva', arrow: 'Ubicar una región',
    desc: 'Maja organiza la distribución de resinas en cinco zonas. El mapa ayuda a identificar qué región atiende a cada planta.',
    project: portfolio.maja, badge: 'Logística', detail: 1
  },
  {
    shortLabel: '06 Móvil', title: 'Cotizar desde el celular', arrow: 'Abrir WhatsApp',
    desc: 'En Velvet el mueble sigue siendo el protagonista al cambiar de pantalla. El botón de cotización queda al alcance del pulgar.',
    project: portfolio.velvet, badge: 'Móvil', mobile: true
  }
].map((point, index) => ({ ...point, num: index + 1, client: point.project.client }));

function renderScreen(project, mobile = false) {
  return `<img class="wx-site-shot" src="${mobile ? project.mobileImage : project.coverImage}"
    alt="${project.title} · ${mobile ? 'Vista móvil' : 'Sitio web'}" draggable="false">`;
}

function renderCaseFeatures(project) {
  return project.metrics.slice(0, 2).map(m => `
    <div class="wx-proj-kpi">
      <small class="wx-proj-kpi-kind">${m.label}</small>
      <b>${m.value}</b>
      <span>${m.note}</span>
    </div>
  `).join('');
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function renderHeroAct() {
  return `
    <section class="wx-hero-track" id="wx-hero-track">
      <div class="wx-hero-sticky">
        <canvas class="wx-hero-canvas" id="wx-hero-canvas" aria-hidden="true"></canvas>

        <div class="wx-dev-caption" id="wx-dev-caption" aria-hidden="true">
          <b id="wx-cap-num">01 / 04</b>
          <span id="wx-cap-txt">${DEVICE_META[0].label}</span>
        </div>

        <div class="wx-hero-head" id="wx-hero-head">
          <div class="wx-hero-eyebrow">
            <i aria-hidden="true"></i>
            <span>Web &amp; E-Commerce</span>
          </div>
          <h1 class="wx-hero-h1">
            Arquitectura digital<br><span class="wx-accent">que convierte.</span>
          </h1>
          <p class="wx-hero-sub">
            Sitios web únicos, hechos para convertir y para que te encuentren en Google.
          </p>
          <div class="wx-hero-actions">
            <button type="button" class="wx-cta-primary" data-wx-magnetic data-wx-scroll="wx-finale">
              <span>Cotizar proyecto</span>
              <span aria-hidden="true">↗</span>
            </button>
            <button type="button" class="wx-cta-ghost" data-wx-scroll="wx-promises">
              <span>Ver por qué funcionan</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>

        <div class="wx-device-stage" id="wx-device-stage">
          <div class="wx-dev-item wx-dev-desktop" data-hero-dev="0">
            <div class="wx-mon-bezel">
              <div class="wx-mon-bar">
                <div class="wx-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="wx-bar-domain">${portfolio['studio-cab'].website}</span>
                <span class="wx-bar-speed">Portafolio</span>
              </div>
              <div class="wx-mon-screen">${renderScreen(portfolio['studio-cab'])}</div>
            </div>
            <div class="wx-mon-stand" aria-hidden="true"></div>
            <div class="wx-mon-foot" aria-hidden="true"></div>
          </div>
          <div class="wx-dev-item wx-dev-laptop" data-hero-dev="1" style="--dop:0;">
            <div class="wx-lap-lid">
              <div class="wx-lap-screen">${renderScreen(portfolio.sutra)}</div>
            </div>
            <div class="wx-lap-deck" aria-hidden="true"></div>
          </div>
          <div class="wx-dev-item wx-dev-tablet" data-hero-dev="2" style="--dop:0;">
            ${renderScreen(portfolio.maja)}
          </div>
          <div class="wx-dev-item wx-dev-phones" data-hero-dev="3" style="--dop:0;">
            <div class="wx-phone wx-phone--left">${renderScreen(portfolio.jasman, true)}</div>
            <div class="wx-phone wx-phone--right">${renderScreen(portfolio.velvet, true)}</div>
          </div>
        </div>

        <div class="wx-dev-dock" role="tablist" aria-label="Selector de dispositivos">
          <button type="button" class="wx-dock-btn is-active" data-hero-dock="0">01 Desktop</button>
          <button type="button" class="wx-dock-btn" data-hero-dock="1">02 Laptop</button>
          <button type="button" class="wx-dock-btn" data-hero-dock="2">03 Tablet</button>
          <button type="button" class="wx-dock-btn" data-hero-dock="3">04 Mobile</button>
          <div class="wx-dock-track" aria-hidden="true"><i id="wx-dock-fill"></i></div>
        </div>
      </div>
    </section>
  `;
}

function renderPromisesStrip() {
  const promises = [
    {
      kicker: 'CONVERSIÓN',
      title: 'Diseñados para convertir.',
      desc: 'Cada sección guía al clic de cotización o compra.'
    },
    {
      kicker: 'IDENTIDAD 100%',
      title: 'Únicos, no plantillas.',
      desc: 'Diseño a medida en Figma y Wix Studio, con tu identidad.'
    },
    {
      kicker: 'GOOGLE + TRÁFICO',
      title: 'Posicionamiento orgánico.',
      desc: 'SEO fuerte desde el día uno para que lleguen prospectos sin pagar anuncios.'
    }
  ];

  return `
    <section class="wx-promises" id="wx-promises">
      <div class="wx-frame">
        <div class="wx-prom-deck" id="wx-prom-deck">
          ${promises
            .map(
              (item, idx) => `
            <article class="wx-prom-panel ${idx === 0 ? 'is-active' : ''}" data-prom-panel="${idx}" tabindex="0" role="button" aria-pressed="${idx === 0 ? 'true' : 'false'}">
              <div class="wx-prom-glow" aria-hidden="true"></div>
              <div class="wx-prom-head">
                <span class="wx-prom-num">0${idx + 1}</span>
                <span class="wx-prom-kicker">${item.kicker}</span>
              </div>
              <div class="wx-prom-stage" aria-hidden="true">
                <div class="wx-prom-canvas-wrap">
                  <canvas class="wx-prom-canvas" data-prom-canvas="${idx}"></canvas>
                </div>
              </div>
              <div class="wx-prom-copy">
                <h2 class="wx-prom-title">${item.title}</h2>
                <p class="wx-prom-desc">${item.desc}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderSeoAct() {
  const pillars = [
    {
      num: '01',
      title: 'SEO técnico',
      desc: 'Velocidad 0.7s, indexación limpia y Core Web Vitals.'
    },
    {
      num: '02',
      title: 'Contenido',
      desc: 'Blog mensual, palabras clave y análisis de competencia.'
    },
    {
      num: '03',
      title: 'Local y por zonas',
      desc: 'Google My Business y páginas específicas por ciudad.'
    }
  ];

  return `
    <section class="wx-seo" id="wx-seo">
      <div class="wx-seo-track" id="wx-seo-track">
        <div class="wx-seo-sticky">
          <div class="wx-frame wx-seo-inner">
            <div class="wx-seo-top">
              <div>
                <div class="wx-seo-eyebrow">
                  <i aria-hidden="true"></i>
                  <span>POSICIONAMIENTO ORGÁNICO · GOOGLE</span>
                </div>
                <h2 class="wx-seo-h2">
                  Que te encuentren en Google.<br><span class="wx-accent">Sin pagar por clic.</span>
                </h2>
              </div>

              <div class="wx-seo-metric">
                <b id="wx-seo-live-pct">+35%</b>
                <span>Ejemplo de tráfico orgánico</span>
              </div>
            </div>

            <div class="wx-seo-stage">
              <canvas class="wx-seo-canvas" id="wx-seo-canvas" aria-label="Curva animada de crecimiento orgánico en Google"></canvas>

              <div class="wx-seo-climax" id="wx-seo-climax">
                <h3 class="wx-seo-closing-h">
                  “Un sitio bonito que nadie encuentra <span class="wx-accent">no vende.</span>”
                </h3>
                <button type="button" class="wx-cta-primary" data-wx-magnetic data-wx-scroll="wx-finale">
                  <span>Cotizar sitio con SEO</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>

            <div class="wx-seo-strip">
              ${pillars
                .map(
                  (p, idx) => `
                <button type="button" class="wx-seo-pillar ${idx === 0 ? 'is-active' : ''}" data-seo-pillar="${idx}">
                  <span class="wx-seo-num">${p.num}</span>
                  <div>
                    <h3 class="wx-seo-card-title">${p.title}</h3>
                    <p class="wx-seo-card-desc">${p.desc}</p>
                  </div>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderTypePreviewUI(type) {
  if (type.examples) {
    return `
      <div class="wx-tp-brands" role="group" aria-label="Ejemplos de ${type.id}">
        ${type.examples.map(({ project }, idx) => `
          <button type="button" data-example="${idx}" aria-pressed="${idx === 0}">${project.client}</button>
        `).join('')}
      </div>
      ${type.examples.map(({ project, src, alt }, idx) => `
        <a class="wx-tp-example" href="#/proyecto/${project.slug}" aria-label="Ver caso de ${project.client}" ${idx ? 'hidden' : ''}>
          <img src="${src}" alt="${alt}" width="1440" height="900">
        </a>
      `).join('')}
    `;
  }
  if (type.schematic === 'b2b') {
    return `
      <div class="wx-tp-nav"><b>PORTAL B2B MAYORISTA</b><span>Clientes Aprobados</span></div>
      <div class="wx-tp-body wx-tp-b2b">
        <div class="wx-tp-tier"><span>Pedido 25+ unidades</span><b>Nivel Plata · -18%</b></div>
        <div class="wx-tp-tier is-hi"><span>Pedido 100+ unidades</span><b>Distribuidor · -32%</b></div>
        <div class="wx-tp-tier"><span>Facturación CFDI + Guía Skydropx</span><b>Automático ✓</b></div>
      </div>
    `;
  }
  if (type.schematic === 'lms') {
    return `
      <div class="wx-tp-nav"><b>ACADEMIA PRIVADA</b><span>Módulo 01 / 08</span></div>
      <div class="wx-tp-body wx-tp-lms">
        <div class="wx-tp-video">
          <span class="wx-tp-play">▶</span>
          <div><b>Lección HD + Materiales</b><small>Acceso inmediato · Certificado</small></div>
        </div>
        <div class="wx-tp-prog"><i style="width:74%;"></i></div>
      </div>
    `;
  }
  return '';
}

function renderSiteTypesAct() {
  return `
    <section class="wx-types" id="wx-site-types">
      <div class="wx-frame">
        <div class="wx-types-layout">
          <div>
            <span class="wx-sec-eyebrow">FORMATOS A MEDIDA</span>
            <h2 class="wx-sec-h2">¿Qué tipo de sitio <span class="wx-accent">necesitas?</span></h2>

            <div class="wx-types-list">
              ${SITE_TYPES.map(
                (type, idx) => `
                <article class="wx-type-row ${idx === 0 ? 'is-selected' : ''}" data-type-card="${type.id}">
                  <div class="wx-type-row-head">
                    <div class="wx-type-id">
                      <span class="wx-type-num">0${idx + 1}</span>
                      <h3 class="wx-type-title">
                        <button type="button" aria-controls="wx-types-window" aria-pressed="${idx === 0}">${type.id}</button>
                      </h3>
                    </div>
                    <button type="button" class="wx-type-btn" data-select-site-type="${type.id}">
                      <span>Cotizar este</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                  <p class="wx-type-ideal-line"><strong>Ideal para:</strong> ${type.ideal}</p>
                </article>
              `
              ).join('')}
            </div>
          </div>

          <div class="wx-types-stage">
            <div class="wx-types-window" id="wx-types-window" aria-live="polite">
              <div class="wx-types-chrome">
                <div class="wx-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="wx-types-url" id="wx-types-url">${SITE_TYPES[0].id} · Vista previa</span>
              </div>
              <div class="wx-types-slides">
                ${SITE_TYPES.map(
                  (type, idx) => `
                  <div class="wx-type-preview ${idx === 0 ? 'is-active' : ''}" data-type-preview="${type.id}" ${idx ? 'inert' : ''}>
                    ${renderTypePreviewUI(type)}
                  </div>
                `
                ).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAnatomyAct() {
  const first = ANATOMY_POINTS[0];
  return `
    <section class="wx-anatomy" id="wx-anatomy">
      <div class="wx-anat-track" id="wx-anat-track">
        <div class="wx-anat-sticky">
          <div class="wx-frame wx-anat-inner">
            <div class="wx-anat-top">
              <div>
                <span class="wx-sec-eyebrow">EXPLORA CADA PLANO · CASOS REALES</span>
                <h2 class="wx-anat-h2">Anatomía de un sitio que <span class="wx-accent">convierte y posiciona.</span></h2>
              </div>

              <div class="wx-anat-pills" role="tablist" aria-label="Planos conectados de sitios reales">
                ${ANATOMY_POINTS.map(
                  (pt, idx) => `
                  <button type="button" class="wx-anat-step ${idx === 0 ? 'is-active' : ''}" data-anat-item="${idx}">
                    ${pt.shortLabel}
                  </button>
                `
                ).join('')}
              </div>
            </div>

            <div class="wx-anat-grid">
              <div class="wx-anat-stage" id="wx-anat-stage">
                ${ANATOMY_POINTS.map(({ project, detail, mobile, num, badge }, idx) => {
                  const src = detail != null ? project.gallery[detail] : project.coverImage;
                  const alt = detail != null ? project.galleryAlt[detail] : project.title;
                  return `
                    <article class="wx-anat-plane ${!idx ? 'is-active' : ''}" data-anat-plane="${idx}">
                      <div class="wx-anat-chrome">
                        <div class="wx-anat-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                        <span class="wx-anat-url">${project.website}</span>
                        <span class="wx-anat-chip">0${num} · ${badge}</span>
                      </div>
                      <div class="wx-anat-example ${mobile ? 'wx-anat-example--mobile' : ''}">
                        <img src="${src}" alt="${alt}" loading="lazy">
                        ${mobile ? renderScreen(project, true) : ''}
                      </div>
                    </article>`;
                }).join('')}
              </div>

              <div class="wx-anat-focus" aria-live="polite">
                <div class="wx-anat-focus-head">
                  <div class="wx-anat-focus-meta" id="wx-anat-focus-meta">PIEZA 01 / 06</div>
                  <span class="wx-anat-client-pill" id="wx-anat-client-pill">${first.client} · ${first.badge}</span>
                </div>
                <div class="wx-anat-big-num" id="wx-anat-big-num">0${first.num}</div>
                <h3 class="wx-anat-big-title" id="wx-anat-live-title">${first.title}</h3>
                <span class="wx-anat-big-arrow" id="wx-anat-big-arrow">→ ${first.arrow}</span>
                <p class="wx-anat-big-desc" id="wx-anat-live-desc">${first.desc}</p>
                <div class="wx-anat-rail" aria-hidden="true"><i id="wx-anat-rail-fill"></i></div>
                <div class="wx-anat-nav-btns">
                  <button type="button" class="wx-anat-nav-btn" id="wx-anat-prev" aria-label="Plano anterior">← Anterior</button>
                  <button type="button" class="wx-anat-nav-btn" id="wx-anat-next" aria-label="Siguiente plano">Siguiente plano →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProjectsAct() {
  const cases = webCases;
  const first = cases[0];
  const shortTag = c => (c?.serviceType || c?.categoryName || '').split(',').slice(0, 2).join(' · ');

  return `
    <section class="wx-proj-section" id="wx-projects">
      <div class="wx-proj-track" id="wx-proj-track">
        <div class="wx-proj-sticky">
          <div class="wx-frame">
            <div class="wx-proj-head">
              <span class="wx-proj-label">Casos Web &amp; E-Commerce</span>
              <div class="wx-proj-tabs">
                ${cases.map((p, i) => `
                  <button type="button" class="wx-proj-tab ${i === 0 ? 'is-active' : ''}" data-proj-btn="${i}">
                    ${String(i + 1).padStart(2, '0')} · ${p.client}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="wx-frame wx-proj-grid">
            <div class="wx-proj-info">
              <div class="wx-proj-domain-row">
                <span class="wx-proj-count" id="wx-proj-count">01 / 0${cases.length}</span>
                <span class="wx-proj-domain" id="wx-proj-domain">${first?.website || ''}</span>
              </div>
              <h2 class="wx-proj-title" id="wx-proj-title">${first?.client || ''}</h2>
              <p class="wx-proj-tag" id="wx-proj-tag">${shortTag(first)}</p>

              <div class="wx-proj-kpis" id="wx-proj-kpis">
                ${renderCaseFeatures(first)}
              </div>

              <div style="margin-top:26px;">
                <a href="#/proyecto/${first?.slug || ''}" class="wx-cta-primary" id="wx-proj-link">
                  <span>Ver caso completo</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div class="wx-proj-viewport">
              ${cases.map((p, i) => `
                <article
                  class="wx-proj-slide"
                  data-proj-slide="${i}"
                  style="z-index:${i + 1};${i > 0 ? 'clip-path:inset(100% 0 0 0);' : 'clip-path:inset(0 0 0 0);'}"
                >
                  <div class="wx-proj-chrome">
                    <div class="wx-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                    <span class="wx-bar-domain">${p.website}</span>
                    <span class="wx-bar-speed">${p.year}</span>
                  </div>
                  <div class="wx-proj-capture">${renderScreen(p)}</div>
                </article>
              `).join('')}
            </div>
          </div>

          <div class="wx-frame wx-proj-foot">
            <div class="wx-proj-progress" aria-hidden="true"><i id="wx-proj-progress-fill"></i></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderHorizontalAct() {
  const phases = [
    {
      num: 'FASE 01 · DÍAS 01–05',
      tag: 'UX + SEO Base',
      title: 'Arquitectura UX & Estrategia SEO',
      desc: 'Definimos palabras clave compradoras, estructura para posicionar en Google y embudo de conversión.',
      subs: [
        '01. Estrategia SEO y arquitectura del sitio',
        '02. Wireframe interactivo de conversión',
        '03. Embudo directo a WhatsApp & Formulario'
      ],
      badge: 'EMBUDO UX + ESTRATEGIA SEO',
      readout: 'Conversión: 3.8% · +128 Leads',
      dark: false
    },
    {
      num: 'FASE 02 · DÍAS 06–12',
      tag: 'Figma + 3D 60fps',
      title: 'Diseño Figma & Escenas 3D',
      desc: 'Prototipamos cada pantalla, sistema de diseño modular y geometría 3D interactiva a medida.',
      subs: [
        '01. Dirección de arte & Design Tokens',
        '02. Componentes UI responsivos en Figma',
        '03. Modelado isométrico & coreografía motion'
      ],
      badge: 'ESTUDIO FIGMA + MOTOR 3D',
      readout: '60 FPS · Rotación 3D Activa',
      dark: false
    },
    {
      num: 'FASE 03 · DÍAS 13–21',
      tag: 'API Live · 38ms',
      title: 'Ingeniería Headless & Pagos',
      desc: 'Conectamos frontend ultrarrápido con Wix Studio CMS, Stripe 12 MSI, SPEI, OXXO y Skydropx.',
      subs: [
        '01. Frontend Vite + Wix Studio Headless CMS',
        '02. Pasarela Stripe 12 MSI, SPEI & OXXO Pay',
        '03. Webhooks Skydropx & CRM en tiempo real'
      ],
      badge: 'ARQUITECTURA HEADLESS MX',
      readout: '✓ Stripe 12 MSI · 38ms',
      dark: true
    },
    {
      num: 'FASE 04 · DÍAS 22–28',
      tag: '● En Producción',
      title: 'Auditoría, Indexación y Posicionamiento',
      desc: 'Revisamos los Core Web Vitals, activamos indexación y posicionamiento en Google y lanzamos.',
      subs: [
        '01. Pruebas de carga y Core Web Vitals',
        '02. Indexación y posicionamiento en Google',
        '03. Analítica, píxeles CAPI y CDN global'
      ],
      badge: 'INDEXACIÓN & LANZAMIENTO',
      readout: 'Rendimiento · Indexación',
      dark: false
    }
  ];

  return `
    <section class="wx-hor-section" id="wx-horizontal">
      <div class="wx-hor-track" id="wx-hor-track">
        <div class="wx-hor-sticky">
          <div class="wx-frame">
            <div class="wx-hor-head">
              <h2 class="wx-hor-h2">Del concepto a ventas. <span class="wx-accent">Paso a paso.</span></h2>
              <span class="wx-hor-prog" id="wx-hor-prog">FASE 01 / 04</span>
            </div>

            <div class="wx-hor-stepper">
              <div class="wx-hor-steps">
                <button type="button" class="wx-hor-step is-active" data-hor-step="0">01 · Estrategia SEO &amp; UX</button>
                <button type="button" class="wx-hor-step" data-hor-step="1">02 · Diseño Figma &amp; 3D</button>
                <button type="button" class="wx-hor-step" data-hor-step="2">03 · Ingeniería Headless</button>
                <button type="button" class="wx-hor-step" data-hor-step="3">04 · Indexación &amp; Launch</button>
              </div>
              <div class="wx-hor-rail-track" aria-hidden="true"><i id="wx-hor-bar-fill"></i></div>
            </div>
          </div>

          <div class="wx-hor-viewport">
            <div class="wx-hor-rail" id="wx-hor-rail">
              ${phases
                .map(
                  (phase, idx) => `
                <article class="wx-hor-card ${phase.dark ? 'wx-hor-card--dark' : ''} ${idx === 0 ? 'is-active' : ''}" data-hor-card="${idx}" data-wx-scroll="wx-finale">
                  <div class="wx-hor-copy">
                    <div class="wx-hor-top">
                      <span class="wx-hor-num">${phase.num}</span>
                      <span class="wx-hor-tag">${phase.tag}</span>
                    </div>

                    <div class="wx-hor-main">
                      <h3 class="wx-hor-title">${phase.title}</h3>
                      <p class="wx-hor-desc">${phase.desc}</p>
                    </div>

                    <div class="wx-hor-substeps">
                      ${phase.subs
                        .map(
                          (sub, sIdx) => `
                        <div class="wx-hor-sub ${sIdx === 0 ? 'is-lit' : ''}" data-hor-sub="${idx}-${sIdx}">
                          <i aria-hidden="true"></i>
                          <span>${sub}</span>
                        </div>
                      `
                        )
                        .join('')}
                    </div>

                    <span class="wx-hor-cta">Cotizar esta fase ↗</span>
                  </div>

                  <div class="wx-hor-stage">
                    <div class="wx-proc-hud">
                      <span class="wx-proc-badge"><i aria-hidden="true"></i><span>${phase.badge}</span></span>
                      <span class="wx-proc-readout" data-proc-readout="${idx}">${phase.readout}</span>
                    </div>
                    <canvas class="wx-proc-canvas" data-proc-canvas="${idx}" aria-label="${phase.title}"></canvas>
                  </div>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

const INCLUDES_MODULES = [
  {
    name: 'Hosting',
    desc: 'CDN global 99.9%',
    detail: 'Nodos edge en todo el continente con caché distribuida y carga instantánea.',
    metric: '99.99% Uptime',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><circle cx="7" cy="7" r="1" fill="#FF5A1F" stroke="none"/><circle cx="7" cy="17" r="1" fill="#10B981" stroke="none"/></svg>`
  },
  {
    name: 'Dominio',
    desc: 'Conexión .com o .mx',
    detail: 'Apuntado DNS profesional con registros SPF, DKIM y propagación prioritaria.',
    metric: 'DNS Edge',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`
  },
  {
    name: 'SSL',
    desc: 'Candado HTTPS activo',
    detail: 'Cifrado TLS 1.3 con renovación automática y cabeceras HTTP endurecidas.',
    metric: 'TLS 1.3',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="15.5" r="1.2" fill="#FF5A1F" stroke="none"/></svg>`
  },
  {
    name: 'Correos',
    desc: 'Cuentas corporativas',
    detail: 'Buzones @tumarca integrados con alta entregabilidad para cotizaciones B2B.',
    metric: 'hola@marca',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`
  },
  {
    name: 'SEO',
    desc: 'Indexación en Google',
    detail: 'Sitemap XML, Schema.org JSON-LD, Search Console y metas técnicas listas.',
    metric: 'Indexado Day-1',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 12l2-2 2 1.5 3-3"/></svg>`
  },
  {
    name: 'Blog',
    desc: 'Editorial autogestionable',
    detail: 'Sistema modular para publicar artículos y capturar búsquedas orgánicas.',
    metric: 'CMS Modular',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>`
  },
  {
    name: 'Capacitación',
    desc: 'Sesión 1 a 1 sin código',
    detail: 'Entrenamiento privado en vivo y video guía para operar tu sitio sin fricción.',
    metric: '1 a 1 Live',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
  },
  {
    name: 'Soporte',
    desc: 'Respaldo directo',
    detail: 'Monitoreo, backups versionados y canal directo de atención prioritaria.',
    metric: '24h SLA',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
  }
];

function renderIncludesAct() {
  const first = INCLUDES_MODULES[0];
  return `
    <section class="wx-includes" id="wx-includes">
      <div class="wx-inc-track" id="wx-inc-track">
        <div class="wx-inc-sticky" id="wx-inc-sticky">
          <div class="wx-frame wx-inc-inner">
            <div class="wx-inc-head">
              <div>
                <h2 class="wx-sec-h2">Qué <span class="wx-accent">incluye.</span></h2>
                <p class="wx-inc-sub">Todo listo y conectado desde el día uno.</p>
              </div>
              <div class="wx-inc-head-meta">
                <span class="wx-inc-counter" id="wx-inc-status">01 / 08 · ACTIVO</span>
              </div>
            </div>

            <div class="wx-inc-grid">
              <div class="wx-inc-index" id="wx-inc-index" role="tablist" aria-label="Ecosistema incluido">
                ${INCLUDES_MODULES.map(
                  (item, idx) => `
                  <button type="button" class="wx-inc-item ${idx === 0 ? 'is-active is-done' : ''}" data-inc-item="${idx}">
                    <div class="wx-inc-item-top">
                      <span class="wx-inc-num">0${idx + 1}</span>
                      <span class="wx-inc-icon">${item.icon}</span>
                    </div>
                    <div class="wx-inc-item-foot">
                      <h3 class="wx-inc-title">${item.name}</h3>
                      <span class="wx-inc-desc">${item.desc}</span>
                    </div>
                    <span class="wx-inc-dot" aria-hidden="true"></span>
                  </button>
                `
                ).join('')}
              </div>

              <div class="wx-inc-hub">
                <canvas id="wx-inc-canvas" aria-hidden="true"></canvas>
                <div class="wx-inc-dock" id="wx-inc-dock">
                  <div class="wx-inc-dock-top">
                    <span class="wx-inc-dock-code" id="wx-inc-dock-code">01 · ${first.name.toUpperCase()}</span>
                    <span class="wx-inc-dock-metric" id="wx-inc-dock-metric">${first.metric}</span>
                  </div>
                  <strong class="wx-inc-dock-title" id="wx-inc-dock-title">${first.desc}</strong>
                  <p class="wx-inc-dock-detail" id="wx-inc-dock-detail">${first.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFaqAct() {
  const faqs = [
    {
      q: '¿Cuánto cuesta?',
      a: '<strong>Depende de tu proyecto; cotizamos en 24 h.</strong> Analizamos el tipo de sitio y alcance que necesitas para entregarte una propuesta exacta.'
    },
    {
      q: '¿En cuánto tiempo queda listo?',
      a: 'Entre 3 y 6 semanas según el formato (sitio corporativo, tienda online, mayorista o plataforma de cursos).'
    },
    {
      q: '¿Puedo editar contenido sin programar?',
      a: 'Sí. Incluimos capacitación práctica para que cambies textos, precios, fotos y artículos de blog sin código.'
    },
    {
      q: '¿Incluye posicionamiento en Google?',
      a: 'Sí. Entregamos SEO técnico, velocidad optimizada, estructura de páginas clave, blog e indexación inicial.'
    },
    {
      q: '¿Cómo se realizan los pagos?',
      a: '50% de anticipo al arrancar y 50% al entregar y aprobar tu sitio publicado. Emitimos factura CFDI.'
    }
  ];

  return `
    <section class="wx-faq" id="wx-faq">
      <div class="wx-frame wx-faq-grid">
        <div class="wx-faq-side">
          <span class="wx-sec-eyebrow">FAQ</span>
          <h2 class="wx-sec-h2">Preguntas <span class="wx-accent">frecuentes.</span></h2>
          <button type="button" class="wx-faq-cta" data-wx-scroll="wx-finale">
            <span>Cotización en 24 h</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div class="wx-faq-list" id="wx-faq-list">
          ${faqs
            .map(
              (item, idx) => `
            <div class="wx-faq-item ${idx === 0 ? 'is-open' : ''}" data-faq-item="${idx}">
              <button
                type="button"
                class="wx-faq-q"
                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                data-faq-btn="${idx}"
              >
                <span class="wx-faq-q-left">
                  <em>0${idx + 1}</em>
                  <span>${item.q}</span>
                </span>
                <i class="wx-faq-plus" aria-hidden="true"></i>
              </button>
              <div class="wx-faq-a">
                <div class="wx-faq-a-inner">
                  <p>${item.a}</p>
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderFinaleAct() {
  const defaultType = SITE_TYPES[0].id;
  const waHref = `https://wa.me/525592441070?text=${encodeURIComponent(
    `Hola Dilo Digital, quiero cotizar un proyecto (${defaultType}).`
  )}`;

  return `
    <section class="wx-finale" id="wx-finale">
      <div class="wx-finale-grid-bg" aria-hidden="true"></div>

      <svg class="wx-bauhaus-float wx-bauhaus-float--1" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      </svg>
      <svg class="wx-bauhaus-float wx-bauhaus-float--2" width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <path d="M10 10H36C51.5 10 62 20.5 62 36C62 51.5 51.5 62 36 62H10V10Z" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
      </svg>
      <svg class="wx-bauhaus-float wx-bauhaus-float--3" width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      </svg>
      <svg class="wx-bauhaus-float wx-bauhaus-float--4" width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
        <path d="M10 34C10 20.7 20.7 10 34 10C47.3 10 58 20.7 58 34V58H34C20.7 58 10 47.3 10 34Z" fill="rgba(255,90,31,0.75)"/>
      </svg>

      <div class="wx-frame wx-finale-grid">
        <div class="wx-finale-copy">
          <div class="wx-seo-eyebrow">
            <i aria-hidden="true"></i>
            <span>COTIZAMOS TU PROYECTO EN 24 H</span>
          </div>
          <h2 class="wx-finale-h2">
            Hagamos tu web<br><span class="wx-accent">inolvidable.</span>
          </h2>
          <p class="wx-finale-desc">
            Déjanos tus datos con el tipo de sitio que necesitas. Analizamos tu mercado y te enviamos una propuesta a medida en menos de 24 horas.
          </p>

          <div class="wx-finale-actions">
            <a href="${waHref}" id="wx-finale-wa-link" target="_blank" rel="noopener" class="wx-cta-ghost wx-cta-ghost--dark" data-wx-magnetic>
              <span>WhatsApp directo</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="wx-finale-card">
          <form class="wx-quick-form" id="wx-finale-form" novalidate>
            <div class="wx-form-type-head">
              <label class="wx-form-label" for="wx-form-name">Tipo de sitio</label>
              <span class="wx-form-prebadge" id="wx-form-prebadge">Preseleccionado</span>
            </div>

            <div class="wx-form-type-pills" id="wx-form-type-pills" role="radiogroup" aria-label="Tipo de sitio">
              ${SITE_TYPES.map(
                (t, i) => `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${i === 0 ? 'true' : 'false'}"
                  class="wx-form-pill ${i === 0 ? 'is-active' : ''}"
                  data-form-type-pill="${t.id}"
                >${t.id}</button>
              `
              ).join('')}
            </div>
            <input type="hidden" id="wx-form-type" name="siteType" value="${defaultType}">

            <div class="wx-form-row">
              <div>
                <label class="wx-form-label" for="wx-form-name">Nombre *</label>
                <input type="text" class="wx-form-input" id="wx-form-name" placeholder="Tu nombre" required>
              </div>
              <div>
                <label class="wx-form-label" for="wx-form-contact">WhatsApp o correo *</label>
                <input type="text" class="wx-form-input" id="wx-form-contact" placeholder="+52 55 0000 0000" required>
              </div>
            </div>

            <div>
              <label class="wx-form-label" for="wx-form-project">¿A qué se dedica tu negocio? (opcional)</label>
              <input type="text" class="wx-form-input" id="wx-form-project" placeholder="Ej. Clínica dental, marca de moda, distribuidora B2B...">
            </div>

            <button type="submit" class="wx-cta-primary wx-form-submit" data-wx-magnetic>
              <span>Recibir cotización en 24 h</span>
              <span aria-hidden="true">↗</span>
            </button>

            <div class="wx-form-msg" id="wx-form-msg" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function renderWebLandingView() {
  return `
    <main class="wx-page" data-service-id="web-ecommerce">
      ${renderHeroAct()}
      ${renderPromisesStrip()}
      ${renderSeoAct()}
      ${renderSiteTypesAct()}
      ${renderAnatomyAct()}
      ${renderHorizontalAct()}
      ${renderProjectsAct()}
      ${renderIncludesAct()}
      ${renderFaqAct()}
      ${renderFinaleAct()}
    </main>
  `;
}

// ----------------------------------------------------------------
// INTERACTIVE 60FPS CONTROLLERS (prefers-reduced-motion safe)
// ----------------------------------------------------------------

function initHeroCanvas(reduceMotion) {
  const canvas = document.getElementById('wx-hero-canvas');
  const track = document.getElementById('wx-hero-track');
  if (!canvas || !track) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1;
  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  let raf = null;
  let active = true;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth || window.innerWidth;
    h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
  };

  const projectIso = (x, y, z, cx, cy, scale) => [
    (x - y) * 0.866 * scale + cx,
    ((x + y) * 0.5 - z) * scale + cy
  ];

  const drawWireBox = (ox, oy, oz, size, rotY, stroke, nodeColor, cx, cy, scale) => {
    const cos = Math.cos(rotY), sin = Math.sin(rotY);
    const verts = [];
    for (const dx of [-1, 1]) {
      for (const dy of [-1, 1]) {
        for (const dz of [-1, 1]) {
          const rx = dx * size * cos - dy * size * sin;
          const ry = dx * size * sin + dy * size * cos;
          verts.push(projectIso(ox + rx, oy + ry, oz + dz * size, cx, cy, scale));
        }
      }
    }
    const edges = [
      [0, 1], [2, 3], [4, 5], [6, 7],
      [0, 2], [1, 3], [4, 6], [5, 7],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const [a, b] of edges) {
      ctx.moveTo(verts[a][0], verts[a][1]);
      ctx.lineTo(verts[b][0], verts[b][1]);
    }
    ctx.stroke();

    ctx.fillStyle = nodeColor;
    for (let i = 0; i < verts.length; i += 3) {
      ctx.beginPath();
      ctx.arc(verts[i][0], verts[i][1], 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawFrame = t => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    mx += (tx - mx) * 0.08;
    my += (ty - my) * 0.08;
    const cx = w * 0.5;
    const cy = h * 0.58;
    const time = t * 0.001;

    const spacing = 52;
    const gxCount = 12;
    const ptrX = mx * w;
    const ptrY = my * h;

    ctx.strokeStyle = 'rgba(13, 14, 17, 0.05)';
    ctx.lineWidth = 1;
    for (let i = -gxCount; i <= gxCount; i++) {
      ctx.beginPath();
      for (let j = -gxCount; j <= gxCount; j++) {
        const isoX = (i - j) * spacing * 0.866 + cx;
        const isoY = (i + j) * spacing * 0.38 + cy;
        const dist = Math.hypot(isoX - ptrX, isoY - ptrY);
        const wave = Math.max(0, 1 - dist / 280) * 14 * Math.sin(time * 2.2 - dist * 0.02);
        if (j === -gxCount) ctx.moveTo(isoX, isoY - wave);
        else ctx.lineTo(isoX, isoY - wave);
      }
      ctx.stroke();
    }

    const flankScale = Math.min(w, h) * 0.065;
    drawWireBox(-5.4 + (mx - 0.5) * 0.7, 2.6 + (my - 0.5) * 0.5, Math.sin(time * 1.1) * 0.4, 1.1, time * 0.45, 'rgba(13, 14, 17, 0.2)', '#FF5A1F', cx, cy, flankScale);
    drawWireBox(4.8 - (mx - 0.5) * 0.7, -2.2 - (my - 0.5) * 0.5, Math.cos(time * 0.9) * 0.4, 1.0, -time * 0.38, 'rgba(255, 90, 31, 0.34)', '#0D0E11', cx, cy, flankScale);

    if (active && !reduceMotion) {
      raf = requestAnimationFrame(drawFrame);
    }
  };

  const onMove = e => {
    tx = e.clientX / Math.max(1, window.innerWidth);
    ty = e.clientY / Math.max(1, window.innerHeight);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', onMove, { passive: true });

  if (reduceMotion) {
    drawFrame(0);
  } else {
    raf = requestAnimationFrame(drawFrame);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        entries => {
          const vis = entries.some(e => e.isIntersecting);
          if (vis && !active) {
            active = true;
            raf = requestAnimationFrame(drawFrame);
          } else if (!vis && active) {
            active = false;
            if (raf) cancelAnimationFrame(raf);
          }
        },
        { threshold: 0.05 }
      );
      io.observe(track);
      registerServiceCleanup(() => io.disconnect());
    }
  }

  registerServiceCleanup(() => {
    active = false;
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onMove);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initHeroMultiDeviceController(reduceMotion) {
  const track = document.getElementById('wx-hero-track');
  const head = document.getElementById('wx-hero-head');
  const stage = document.getElementById('wx-device-stage');
  const caption = document.getElementById('wx-dev-caption');
  const capNum = document.getElementById('wx-cap-num');
  const capTxt = document.getElementById('wx-cap-txt');
  const dockFill = document.getElementById('wx-dock-fill');
  const devs = Array.from(document.querySelectorAll('[data-hero-dev]'));
  const dockBtns = Array.from(document.querySelectorAll('[data-hero-dock]'));
  if (!track || !stage || !devs.length) return;

  const ease = reduceMotion ? 1 : 0.14;
  let targetProg = 0, currentProg = 0;
  let tx = 0, ty = 0, mx = 0, my = 0;
  let raf = null;
  let lastIdx = -1;

  const updateHUD = (activeIdx, progVal) => {
    if (dockFill) dockFill.style.width = `${(progVal * 100).toFixed(1)}%`;
    if (caption) caption.classList.toggle('is-visible', progVal >= 0.16 && window.innerWidth > 960);
    if (activeIdx === lastIdx) return;
    lastIdx = activeIdx;
    const meta = DEVICE_META[activeIdx] || DEVICE_META[0];
    dockBtns.forEach((b, i) => b.classList.toggle('is-active', i === activeIdx));
    if (capNum) capNum.textContent = meta.num;
    if (capTxt) capTxt.textContent = meta.label;
  };

  const applyFrame = (progVal, tiltX, tiltY) => {
    const isMobile = window.innerWidth <= 960;
    const headFade = isMobile ? 0 : clamp(progVal / 0.22, 0, 1);

    if (head) {
      head.style.opacity = isMobile ? '1' : (1 - headFade).toFixed(3);
      head.style.transform = isMobile ? '' : `translate3d(0, ${(-headFade * 36).toFixed(1)}px, 0)`;
      head.style.pointerEvents = headFade > 0.6 ? 'none' : 'auto';
    }

    stage.style.transform = isMobile ? '' : `translate3d(0, ${(-headFade * 72).toFixed(1)}px, 0)`;

    const devFloat = progVal * (devs.length - 1);
    updateHUD(Math.min(devs.length - 1, Math.round(devFloat)), progVal);

    devs.forEach((dev, i) => {
      const d = devFloat - i;
      const baseAngle = i === 0 ? -4 : i === 1 ? 5 : i === 2 ? -5 : 0;

      if (Math.abs(d) < 0.002) {
        dev.style.setProperty('--dx', '0px');
        dev.style.setProperty('--dy', '0px');
        dev.style.setProperty('--dz', '0px');
        dev.style.setProperty('--drx', `${(-tiltY * 5).toFixed(2)}deg`);
        dev.style.setProperty('--dry', `${(baseAngle + tiltX * 6).toFixed(2)}deg`);
        dev.style.setProperty('--drz', '0deg');
        dev.style.setProperty('--dsc', '1');
        dev.style.setProperty('--dop', '1');
        dev.style.zIndex = '4';
      } else if (d > 0) {
        const out = Math.min(1.2, d);
        dev.style.setProperty('--dx', `${(-out * 420).toFixed(1)}px`);
        dev.style.setProperty('--dy', `${(-out * 90).toFixed(1)}px`);
        dev.style.setProperty('--dz', `${(out * 240).toFixed(1)}px`);
        dev.style.setProperty('--drx', `${(out * 8).toFixed(2)}deg`);
        dev.style.setProperty('--dry', `${(out * 26).toFixed(2)}deg`);
        dev.style.setProperty('--drz', '0deg');
        dev.style.setProperty('--dsc', '1');
        dev.style.setProperty('--dop', Math.max(0, 1 - out * 1.35).toFixed(3));
        dev.style.zIndex = String(Math.round(4 - out * 2));
      } else {
        const inc = Math.min(1.2, -d);
        const op = inc > 1.05 ? 0 : Math.max(0, 1 - inc * 0.88);
        dev.style.setProperty('--dx', `${(inc * 360).toFixed(1)}px`);
        dev.style.setProperty('--dy', `${(inc * 70).toFixed(1)}px`);
        dev.style.setProperty('--dz', `${(-inc * 280).toFixed(1)}px`);
        dev.style.setProperty('--drx', `${(inc * 10).toFixed(2)}deg`);
        dev.style.setProperty('--dry', `${(baseAngle - inc * 28).toFixed(2)}deg`);
        dev.style.setProperty('--drz', '0deg');
        dev.style.setProperty('--dsc', (1 - inc * 0.12).toFixed(3));
        dev.style.setProperty('--dop', op.toFixed(3));
        dev.style.zIndex = String(Math.round(3 - inc));
      }
    });
  };

  const tick = () => {
    raf = null;
    currentProg += (targetProg - currentProg) * ease;
    mx += (tx - mx) * ease;
    my += (ty - my) * ease;
    applyFrame(currentProg, mx, my);

    if (
      Math.abs(targetProg - currentProg) > 0.0005 ||
      Math.abs(tx - mx) > 0.004 ||
      Math.abs(ty - my) > 0.004
    ) {
      raf = requestAnimationFrame(tick);
    } else {
      currentProg = targetProg;
      mx = tx;
      my = ty;
      applyFrame(currentProg, mx, my);
    }
  };

  const kick = () => {
    if (ease === 1) {
      currentProg = targetProg;
      mx = tx;
      my = ty;
      applyFrame(currentProg, mx, my);
    } else if (!raf) {
      raf = requestAnimationFrame(tick);
    }
  };

  const onScroll = () => {
    if (window.innerWidth <= 960) return;
    const r = track.getBoundingClientRect();
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    targetProg = clamp(-r.top / span, 0, 1);
    kick();
  };

  const onMove = e => {
    if (window.innerWidth <= 960) return;
    tx = clamp((e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2, -1, 1);
    ty = clamp((e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2, -1, 1);
    kick();
  };

  dockBtns.forEach((btn, idx) => {
    const fn = () => {
      if (window.innerWidth > 960) {
        const top = track.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(1, track.offsetHeight - window.innerHeight);
        window.scrollTo({ top: Math.max(0, top + (idx / Math.max(1, devs.length - 1)) * span), behavior: 'smooth' });
      } else {
        targetProg = idx / Math.max(1, devs.length - 1);
        currentProg = targetProg;
        applyFrame(currentProg, 0, 0);
      }
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('mousemove', onMove, { passive: true });
  onScroll();
  applyFrame(targetProg, 0, 0);

  registerServiceCleanup(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('mousemove', onMove);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initSeoCurveCanvas() {
  const sec = document.getElementById('wx-seo');
  const track = document.getElementById('wx-seo-track');
  const canvas = document.getElementById('wx-seo-canvas');
  const pctEl = document.getElementById('wx-seo-live-pct');
  const climaxEl = document.getElementById('wx-seo-climax');
  const pillarBtns = Array.from(document.querySelectorAll('[data-seo-pillar]'));
  if (!sec || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let raf = null;
  let active = true;
  let seoProg = window.innerWidth <= 960 ? 1 : 0.08;
  let smoothProg = seoProg;
  let lastLit = -1;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth || canvas.parentElement?.clientWidth || 1000;
    h = canvas.clientHeight || canvas.parentElement?.clientHeight || 300;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
  };

  const syncScrollProg = () => {
    if (!track || window.innerWidth <= 960) {
      seoProg = 1;
      return;
    }
    const r = track.getBoundingClientRect();
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    seoProg = clamp(-r.top / span, 0, 1);
  };

  pillarBtns.forEach((btn, idx) => {
    const fn = () => {
      if (track && window.innerWidth > 960) {
        const top = track.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetRatio = idx === 0 ? 0.14 : idx === 1 ? 0.45 : 0.7;
        window.scrollTo({ top: Math.max(0, top + targetRatio * span), behavior: 'smooth' });
      }
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });

  const drawFrame = now => {
    const t = now * 0.001;
    const isMob = window.innerWidth <= 960;
    smoothProg += ((isMob ? 1 : seoProg) - smoothProg) * 0.1;

    // Update live metric counter + synchronized pillar + climax glass card
    const drawRatio = isMob ? 1 : clamp(0.18 + smoothProg * 1.04, 0.18, 1);
    const pctVal = Math.round(35 + drawRatio * 285);
    if (pctEl) pctEl.textContent = `+${pctVal}%`;

    const activePillar = Math.min(2, Math.floor(clamp(smoothProg / 0.72, 0, 0.999) * 3));
    if (activePillar !== lastLit) {
      lastLit = activePillar;
      pillarBtns.forEach((b, i) => b.classList.toggle('is-active', i === activePillar));
    }

    if (climaxEl && !isMob) {
      const cProg = clamp((smoothProg - 0.72) / 0.18, 0, 1);
      climaxEl.style.opacity = cProg.toFixed(3);
      climaxEl.style.transform = `translate3d(0, ${((1 - cProg) * 28).toFixed(1)}px, 0) scale(${(0.95 + cProg * 0.05).toFixed(3)})`;
      climaxEl.style.pointerEvents = cProg > 0.35 ? 'auto' : 'none';
    } else if (climaxEl) {
      climaxEl.style.opacity = '1';
      climaxEl.style.transform = '';
      climaxEl.style.pointerEvents = 'auto';
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const padL = 24;
    const padR = 24;
    const padT = 22;
    const padB = 34;
    const pw = Math.max(120, w - padL - padR);
    const ph = Math.max(80, h - padT - padB);

    // Subtle dark architectural lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let r = 0; r <= 3; r++) {
      const y = padT + (ph / 3) * r;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + pw, y);
      ctx.stroke();
    }

    // Flat dashed baseline (Sitio sin SEO)
    const isNarrowCanvas = w < 460;
    const flatY = padT + ph * 0.84;
    ctx.save();
    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, flatY);
    ctx.lineTo(padL + pw, flatY - ph * 0.03);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    ctx.font = isNarrowCanvas ? '600 9.5px Outfit, sans-serif' : '600 10px Outfit, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Sitio sin SEO (invisible)', padL + pw - 4, flatY - 8);
    ctx.textAlign = 'left';

    // Scroll-scrubbed ascending organic curve
    const pts = [];
    const totalSamples = 56;
    const maxSample = Math.max(6, Math.round(drawRatio * totalSamples));
    for (let i = 0; i <= maxSample; i++) {
      const u = i / totalSamples;
      const x = padL + u * pw;
      const rise = Math.pow(u, 1.45) * 0.84 + 0.06;
      const ripple = Math.sin(u * 7 - t * 2.4) * 0.014 * u;
      const y = padT + ph - clamp(rise + ripple, 0.04, 0.94) * ph;
      pts.push([x, y, u]);
    }

    const areaGrad = ctx.createLinearGradient(0, padT, 0, padT + ph);
    areaGrad.addColorStop(0, 'rgba(16, 185, 129, 0.26)');
    areaGrad.addColorStop(0.55, 'rgba(255, 90, 31, 0.14)');
    areaGrad.addColorStop(1, 'rgba(255, 90, 31, 0)');
    ctx.beginPath();
    ctx.moveTo(pts[0][0], padT + ph);
    pts.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(pts[pts.length - 1][0], padT + ph);
    ctx.closePath();
    ctx.fillStyle = areaGrad;
    ctx.fill();

    const lineGrad = ctx.createLinearGradient(padL, 0, padL + pw, 0);
    lineGrad.addColorStop(0, '#FF5A1F');
    lineGrad.addColorStop(0.6, '#FF8A00');
    lineGrad.addColorStop(1, '#10B981');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();

    // Animated signal particle gliding along current drawn path
    if (pts.length > 2) {
      const sigIdx = Math.floor(((t * 0.4) % 1) * (pts.length - 1));
      const sp = pts[sigIdx];
      ctx.fillStyle = 'rgba(255, 90, 31, 0.35)';
      ctx.beginPath();
      ctx.arc(sp[0], sp[1], 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(sp[0], sp[1], 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sequential milestone nodes ignited as curve climbs
    const milestones = isNarrowCanvas
      ? [
          { ratio: 0.26, label: '01 Técnico', color: '#FF5A1F' },
          { ratio: 0.56, label: '02 Keywords', color: '#FF8A00' },
          { ratio: 0.86, label: '03 Top 3', color: '#34D399' }
        ]
      : [
          { ratio: 0.28, label: '01 Técnico 99/100', color: '#FF5A1F' },
          { ratio: 0.56, label: '02 Keywords & Blog', color: '#FF8A00' },
          { ratio: 0.84, label: '03 Top 3 Local', color: '#34D399' }
        ];
    milestones.forEach(m => {
      if (drawRatio < m.ratio) return;
      const mIdx = Math.min(pts.length - 1, Math.round(m.ratio * totalSamples));
      const mp = pts[mIdx];
      ctx.fillStyle = '#0B0C0F';
      ctx.beginPath();
      ctx.arc(mp[0], mp[1], 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = isNarrowCanvas ? '700 9.5px Outfit, sans-serif' : '700 10px Outfit, sans-serif';
      ctx.textAlign = 'center';
      const labelX = clamp(mp[0], padL + 38, padL + pw - 38);
      ctx.fillText(m.label, labelX, mp[1] - 12);
      ctx.textAlign = 'left';
    });

    // Live head beacon at current climbing tip
    const tip = pts[pts.length - 1];
    const pulseR = 6 + ((t * 15) % 16);
    ctx.strokeStyle = `rgba(16, 185, 129, ${1 - ((t * 15) % 16) / 16})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(tip[0], tip[1], pulseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.arc(tip[0], tip[1], 5, 0, Math.PI * 2);
    ctx.fill();

    if (active) raf = requestAnimationFrame(drawFrame);
  };

  resize();
  syncScrollProg();
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', syncScrollProg, { passive: true });
  raf = requestAnimationFrame(drawFrame);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        const vis = entries.some(e => e.isIntersecting);
        if (vis && !active) {
          active = true;
          resize();
          raf = requestAnimationFrame(drawFrame);
        } else if (!vis && active) {
          active = false;
          if (raf) cancelAnimationFrame(raf);
          raf = null;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(sec);
    registerServiceCleanup(() => io.disconnect());
  }

  registerServiceCleanup(() => {
    active = false;
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', syncScrollProg);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initSiteTypeSelector() {
  const cards = Array.from(document.querySelectorAll('[data-type-card]'));
  const typeBtns = Array.from(document.querySelectorAll('[data-select-site-type]'));
  const previews = Array.from(document.querySelectorAll('[data-type-preview]'));
  const previewWindow = document.getElementById('wx-types-window');
  const urlLabel = document.getElementById('wx-types-url');
  const formPills = Array.from(document.querySelectorAll('[data-form-type-pill]'));
  const hiddenInput = document.getElementById('wx-form-type');
  const waLink = document.getElementById('wx-finale-wa-link');
  const pillGroup = document.getElementById('wx-form-type-pills');
  const nameInput = document.getElementById('wx-form-name');
  if (!formPills.length && !cards.length) return;

  const setSiteType = (typeName, { scrollToForm = false } = {}) => {
    cards.forEach(card => {
      const selected = card.dataset.typeCard === typeName;
      card.classList.toggle('is-selected', selected);
      card.querySelector('.wx-type-title button')?.setAttribute('aria-pressed', String(selected));
    });
    previews.forEach(preview => {
      const active = preview.dataset.typePreview === typeName;
      preview.classList.toggle('is-active', active);
      preview.inert = !active;
    });
    if (urlLabel) urlLabel.textContent = `${typeName} · Vista previa`;

    formPills.forEach(p => {
      const match = p.getAttribute('data-form-type-pill') === typeName;
      p.classList.toggle('is-active', match);
      p.setAttribute('aria-checked', match ? 'true' : 'false');
    });
    if (hiddenInput) hiddenInput.value = typeName;
    if (waLink) {
      waLink.setAttribute(
        'href',
        `https://wa.me/525592441070?text=${encodeURIComponent(
          `Hola Dilo Digital, quiero cotizar un proyecto (${typeName}).`
        )}`
      );
    }

    if (scrollToForm) {
      const finale = document.getElementById('wx-finale');
      if (finale) {
        const y = finale.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      if (pillGroup) {
        pillGroup.classList.remove('is-pulsing');
        void pillGroup.offsetWidth;
        pillGroup.classList.add('is-pulsing');
      }
      setTimeout(() => {
        nameInput?.focus({ preventScroll: true });
      }, 650);
    }
  };

  previews.forEach(preview => {
    const buttons = preview.querySelectorAll('[data-example]');
    const links = preview.querySelectorAll('.wx-tp-example');
    buttons.forEach(button => {
      const show = () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        links.forEach((link, idx) => { link.hidden = idx !== Number(button.dataset.example); });
      };
      button.addEventListener('click', show);
      registerServiceCleanup(() => button.removeEventListener('click', show));
    });
  });

  typeBtns.forEach(btn => {
    const fn = e => {
      e.stopPropagation();
      const chosen = btn.getAttribute('data-select-site-type');
      if (chosen) setSiteType(chosen, { scrollToForm: true });
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });

  cards.forEach(card => {
    const chosen = card.getAttribute('data-type-card');
    const onActivate = () => chosen && setSiteType(chosen, { scrollToForm: false });
    const showPreview = event => {
      onActivate();
      if (!previewWindow) return;
      if (event.detail === 0) {
        previewWindow.querySelector('.is-active [aria-pressed="true"]')?.focus({ preventScroll: true });
      }
      // En móvil la vista previa queda por encima del selector.
      if (window.matchMedia('(max-width: 960px)').matches && previewWindow.getBoundingClientRect().top < 80) {
        previewWindow.scrollIntoView({
          block: 'start',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
      }
    };
    // El scroll al formulario o a la vista previa puede pasar otras filas bajo el puntero.
    const onHover = event => {
      if (event.pointerType === 'mouse' && (event.movementX || event.movementY)
          && !card.classList.contains('is-selected')) onActivate();
    };
    card.addEventListener('click', showPreview);
    card.addEventListener('pointermove', onHover);
    card.addEventListener('focusin', onActivate);
    registerServiceCleanup(() => {
      card.removeEventListener('click', showPreview);
      card.removeEventListener('pointermove', onHover);
      card.removeEventListener('focusin', onActivate);
    });
  });

  formPills.forEach(pill => {
    const fn = () => {
      const chosen = pill.getAttribute('data-form-type-pill');
      if (chosen) setSiteType(chosen, { scrollToForm: false });
    };
    pill.addEventListener('click', fn);
    registerServiceCleanup(() => pill.removeEventListener('click', fn));
  });
}

function initAnatomyController() {
  const track = document.getElementById('wx-anat-track');
  const planes = Array.from(document.querySelectorAll('[data-anat-plane]'));
  const items = Array.from(document.querySelectorAll('[data-anat-item]'));
  const metaEl = document.getElementById('wx-anat-focus-meta');
  const clientPill = document.getElementById('wx-anat-client-pill');
  const numEl = document.getElementById('wx-anat-big-num');
  const titleEl = document.getElementById('wx-anat-live-title');
  const arrowEl = document.getElementById('wx-anat-big-arrow');
  const descEl = document.getElementById('wx-anat-live-desc');
  const railFill = document.getElementById('wx-anat-rail-fill');
  const prevBtn = document.getElementById('wx-anat-prev');
  const nextBtn = document.getElementById('wx-anat-next');
  if (!planes.length && !items.length) return;

  let activeIdx = -1;
  let raf = null;

  const activate = idx => {
    const safeIdx = clamp(idx, 0, ANATOMY_POINTS.length - 1);
    if (safeIdx === activeIdx) return;
    activeIdx = safeIdx;
    const pt = ANATOMY_POINTS[safeIdx] || ANATOMY_POINTS[0];

    planes.forEach((plane, pIdx) => {
      plane.classList.toggle('is-active', pIdx === safeIdx);
      plane.classList.toggle('is-prev', pIdx < safeIdx);
      plane.classList.toggle('is-next', pIdx > safeIdx);
    });

    items.forEach(it => it.classList.toggle('is-active', parseInt(it.getAttribute('data-anat-item'), 10) === safeIdx));
    if (metaEl) metaEl.textContent = `PIEZA 0${pt.num} / 0${ANATOMY_POINTS.length}`;
    if (clientPill) clientPill.textContent = `${pt.client} · ${pt.badge}`;
    if (numEl) numEl.textContent = `0${pt.num}`;
    if (titleEl) titleEl.textContent = pt.title;
    if (arrowEl) arrowEl.textContent = `→ ${pt.arrow}`;
    if (descEl) descEl.textContent = pt.desc;
    if (railFill) railFill.style.width = `${(((safeIdx + 1) / ANATOMY_POINTS.length) * 100).toFixed(1)}%`;
  };

  const goTo = idx => {
    const safeIdx = clamp(idx, 0, ANATOMY_POINTS.length - 1);
    if (track && window.innerWidth > 960) {
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, track.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: Math.max(0, top + (safeIdx / Math.max(1, ANATOMY_POINTS.length - 1)) * span),
        behavior: 'smooth'
      });
    } else {
      activate(safeIdx);
    }
  };

  items.forEach(item => {
    const idx = parseInt(item.getAttribute('data-anat-item') || '0', 10);
    const onHover = () => {
      if (window.innerWidth > 960) activate(idx);
    };
    const onClick = () => goTo(idx);
    item.addEventListener('mouseenter', onHover);
    item.addEventListener('click', onClick);
    registerServiceCleanup(() => {
      item.removeEventListener('mouseenter', onHover);
      item.removeEventListener('click', onClick);
    });
  });

  if (prevBtn) {
    const onPrev = () => goTo((activeIdx <= 0 ? ANATOMY_POINTS.length - 1 : activeIdx - 1));
    prevBtn.addEventListener('click', onPrev);
    registerServiceCleanup(() => prevBtn.removeEventListener('click', onPrev));
  }

  if (nextBtn) {
    const onNext = () => goTo((activeIdx + 1) % ANATOMY_POINTS.length);
    nextBtn.addEventListener('click', onNext);
    registerServiceCleanup(() => nextBtn.removeEventListener('click', onNext));
  }

  const onScrollUpdate = () => {
    raf = null;
    if (!track || window.innerWidth <= 960) return;
    const r = track.getBoundingClientRect();
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    const prog = clamp(-r.top / span, 0, 1);
    const idx = Math.min(ANATOMY_POINTS.length - 1, Math.round(prog * (ANATOMY_POINTS.length - 1)));
    activate(idx);
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(onScrollUpdate);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  activate(0);

  registerServiceCleanup(() => {
    window.removeEventListener('scroll', onScroll);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initSplitProjectsController() {
  const track = document.getElementById('wx-proj-track');
  const slides = Array.from(document.querySelectorAll('[data-proj-slide]'));
  const btns = Array.from(document.querySelectorAll('[data-proj-btn]'));
  const countEl = document.getElementById('wx-proj-count');
  const domainEl = document.getElementById('wx-proj-domain');
  const titleEl = document.getElementById('wx-proj-title');
  const tagEl = document.getElementById('wx-proj-tag');
  const kpisEl = document.getElementById('wx-proj-kpis');
  const linkEl = document.getElementById('wx-proj-link');
  const fillEl = document.getElementById('wx-proj-progress-fill');
  if (!track || !slides.length) return;

  const cases = webCases;

  let current = -1;

  const paintMeta = idx => {
    if (idx === current) return;
    current = idx;
    const item = cases[idx] || cases[0];
    btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    if (countEl) countEl.textContent = `${String(idx + 1).padStart(2, '0')} / 0${cases.length}`;
    if (domainEl && item) domainEl.textContent = item.website;
    if (titleEl && item) titleEl.textContent = item.client;
    if (tagEl && item) tagEl.textContent = (item.serviceType || item.categoryName || '').split(',').slice(0, 2).join(' · ');
    if (kpisEl && item) kpisEl.innerHTML = renderCaseFeatures(item);
    if (linkEl && item) linkEl.setAttribute('href', `#/proyecto/${item.slug}`);
  };

  const applyCurtain = cardFloat => {
    paintMeta(Math.min(cases.length - 1, Math.round(cardFloat)));

    slides.forEach((slide, i) => {
      if (i === 0) {
        slide.style.clipPath = 'inset(0 0 0 0)';
        return;
      }
      const rawUp = clamp(i - cardFloat, 0, 1);
      const up = rawUp < 0.04 ? 0 : rawUp;
      slide.style.clipPath = `inset(${(up * 100).toFixed(2)}% 0 0 0)`;
    });
  };

  btns.forEach((b, idx) => {
    const fn = () => {
      if (window.innerWidth > 960) {
        const top = track.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(1, track.offsetHeight - window.innerHeight);
        window.scrollTo({ top: Math.max(0, top + (idx / Math.max(1, cases.length - 1)) * span), behavior: 'smooth' });
      } else {
        applyCurtain(idx);
      }
    };
    b.addEventListener('click', fn);
    registerServiceCleanup(() => b.removeEventListener('click', fn));
  });

  let raf = null;
  const update = () => {
    raf = null;
    if (window.innerWidth <= 960) return;
    const r = track.getBoundingClientRect();
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    const prog = clamp(-r.top / span, 0, 1);
    applyCurtain(prog * (cases.length - 1));
    if (fillEl) fillEl.style.width = `${(prog * 100).toFixed(1)}%`;
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  applyCurtain(0);
  update();

  registerServiceCleanup(() => {
    window.removeEventListener('scroll', onScroll);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initHorizontalGlideController() {
  const track = document.getElementById('wx-hor-track');
  const rail = document.getElementById('wx-hor-rail');
  const progEl = document.getElementById('wx-hor-prog');
  const barFill = document.getElementById('wx-hor-bar-fill');
  const cards = Array.from(document.querySelectorAll('[data-hor-card]'));
  const steps = Array.from(document.querySelectorAll('[data-hor-step]'));
  if (!track || !rail || !cards.length) return;

  const ease = 0.088;
  let targetProg = 0;
  let currentProg = 0;
  let raf = null;

  const paintFrame = (progVal, vel = 0) => {
    const firstLeft = cards[0].offsetLeft;
    const lastLeft = cards[cards.length - 1].offsetLeft;
    const totalShift = Math.max(0, lastLeft - firstLeft);
    rail.style.transform = `translate3d(${(-progVal * totalShift).toFixed(1)}px, 0, 0)`;

    const tiltDeg = clamp(vel * -24, -4.5, 4.5);
    rail.style.setProperty('--vel-ry', `${tiltDeg.toFixed(2)}deg`);

    const cardFloat = progVal * (cards.length - 1);
    const activeIdx = Math.min(cards.length - 1, Math.round(cardFloat));

    cards.forEach((c, i) => {
      const focus = 1 - clamp(Math.abs(cardFloat - i) * 0.9, 0, 1);
      c.style.setProperty('--focus', focus.toFixed(3));
      c.classList.toggle('is-active', i === activeIdx);
    });

    steps.forEach((s, i) => s.classList.toggle('is-active', i === activeIdx));
    if (progEl) progEl.textContent = `FASE 0${activeIdx + 1} / 0${cards.length}`;
    if (barFill) barFill.style.width = `${(progVal * 100).toFixed(1)}%`;
  };

  const tick = () => {
    raf = null;
    if (window.innerWidth <= 960) return;

    const vel = targetProg - currentProg;
    currentProg += vel * ease;
    paintFrame(currentProg, vel);

    if (Math.abs(targetProg - currentProg) > 0.0004) {
      raf = requestAnimationFrame(tick);
    } else {
      currentProg = targetProg;
      paintFrame(currentProg, 0);
    }
  };

  const kick = () => {
    if (window.innerWidth <= 960) return;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const onScroll = () => {
    if (window.innerWidth <= 960) {
      rail.style.transform = '';
      return;
    }
    const r = track.getBoundingClientRect();
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    targetProg = clamp(-r.top / span, 0, 1);
    kick();
  };

  steps.forEach((btn, idx) => {
    const fn = () => {
      if (window.innerWidth > 960) {
        const top = track.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(1, track.offsetHeight - window.innerHeight);
        window.scrollTo({
          top: Math.max(0, top + (idx / Math.max(1, cards.length - 1)) * span),
          behavior: 'smooth'
        });
      } else {
        cards[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
        if (progEl) progEl.textContent = `FASE 0${idx + 1} / 0${cards.length}`;
      }
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  if (window.innerWidth > 960) paintFrame(targetProg, 0);

  registerServiceCleanup(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (raf) cancelAnimationFrame(raf);
  });
}

function drawRoundedBox(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawBezierPoint(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
  ];
}

function drawVectorCursor(ctx, x, y, label, bgColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(13, 8);
  ctx.lineTo(7, 10);
  ctx.lineTo(4, 16);
  ctx.closePath();
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  if (label) {
    ctx.font = '700 10px Outfit, sans-serif';
    const tw = ctx.measureText(label).width + 14;
    drawRoundedBox(ctx, 12, 12, tw, 18, 9);
    ctx.fillStyle = bgColor;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(label, 19, 24);
  }
  ctx.restore();
}

function drawProcessPhase0(ctx, w, h, t) {
  ctx.fillStyle = '#F7F7F5';
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural dot grid
  ctx.fillStyle = 'rgba(13, 14, 17, 0.08)';
  for (let gx = 20; gx < w; gx += 26) {
    for (let gy = 54; gy < h; gy += 26) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  const topY = 58;
  const stageH = h - topY - 18;
  const srcX = 24;
  const srcW = Math.min(136, w * 0.22);
  const sources = [
    { name: 'Estrategia SEO', metric: 'Keywords Google' },
    { name: 'Meta & Ads', metric: 'Tráfico Pago' },
    { name: 'SEO Local', metric: 'Google Maps' }
  ];

  const boxX = srcX + srcW + w * 0.14;
  const boxW = Math.max(180, w - boxX - 24);
  const boxH = Math.max(160, stageH);

  // Funnel conduits + streaming particles
  const targetIn = [boxX + 12, topY + boxH * 0.5];
  sources.forEach((src, i) => {
    const sy = topY + (stageH / 3) * i + 12;
    const sh = (stageH - 36) / 3;
    const p0 = [srcX + srcW, sy + sh * 0.5];
    const p1 = [srcX + srcW + 46, sy + sh * 0.5];
    const p2 = [boxX - 42, targetIn[1]];
    const p3 = targetIn;

    ctx.strokeStyle = 'rgba(13, 14, 17, 0.12)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    ctx.stroke();

    for (let k = 0; k < 4; k++) {
      const ptProgress = (t * 0.42 + i * 0.27 + k * 0.25) % 1;
      const [px, py] = drawBezierPoint(p0, p1, p2, p3, ptProgress);
      ctx.fillStyle = k % 2 === 0 ? '#FF5A1F' : '#0D0E11';
      ctx.beginPath();
      ctx.arc(px, py, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    drawRoundedBox(ctx, srcX, sy, srcW, sh, 10);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(13, 14, 17, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#0D0E11';
    ctx.font = '800 11px Outfit, sans-serif';
    ctx.fillText(src.name, srcX + 10, sy + sh * 0.44);
    ctx.fillStyle = '#FF5A1F';
    ctx.font = '700 9.5px Outfit, sans-serif';
    ctx.fillText(src.metric, srcX + 10, sy + sh * 0.72);
  });

  // Live Self-Assembling Browser Wireframe
  drawRoundedBox(ctx, boxX, topY, boxW, boxH, 14);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = 'rgba(13, 14, 17, 0.14)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Top browser chrome
  ctx.fillStyle = '#F2F2EE';
  ctx.fillRect(boxX + 1, topY + 1, boxW - 2, 22);
  ['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(boxX + 14 + idx * 11, topY + 12, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  const bodyX = boxX + 16;
  const bodyW = boxW - 32;
  const phaseCycle = (t * 0.5) % 1;
  const snapEase = Math.min(1, phaseCycle * 1.6);

  // Header & hero skeleton sliding in
  drawRoundedBox(ctx, bodyX, topY + 34, bodyW * (0.45 + 0.1 * snapEase), 10, 4);
  ctx.fillStyle = '#0D0E11';
  ctx.fill();

  drawRoundedBox(ctx, bodyX, topY + 52, bodyW * 0.62, 7, 3.5);
  ctx.fillStyle = 'rgba(13, 14, 17, 0.14)';
  ctx.fill();

  // Feature cards
  const cardW = (bodyW - 14) / 2;
  const cardY = topY + 72;
  const cardH = Math.max(46, boxH - 122);
  drawRoundedBox(ctx, bodyX, cardY, cardW, cardH, 9);
  ctx.fillStyle = '#F7F7F5';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 90, 31, 0.4)';
  ctx.stroke();

  const slideOffset = Math.sin(t * 2.1) * 4;
  drawRoundedBox(ctx, bodyX + cardW + 14, cardY + slideOffset, cardW, cardH, 9);
  ctx.fillStyle = '#0B0C0F';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 10px Unbounded, sans-serif';
  ctx.fillText('UX Funnel', bodyX + cardW + 24, cardY + 22 + slideOffset);
  ctx.fillStyle = '#10B981';
  ctx.font = '700 10px Outfit, sans-serif';
  ctx.fillText('● Alta Conversión', bodyX + cardW + 24, cardY + 38 + slideOffset);

  // Interactive CTA button + click pulse
  const btnX = bodyX;
  const btnY = topY + boxH - 38;
  const btnW = Math.min(156, bodyW * 0.56);
  const pulse = 0.5 + 0.5 * Math.sin(t * 4.5);

  drawRoundedBox(ctx, btnX, btnY, btnW, 26, 13);
  ctx.fillStyle = '#FF5A1F';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 10px Outfit, sans-serif';
  ctx.fillText('Cotizar Proyecto →', btnX + 14, btnY + 16.5);

  // Expanding click ring + vector cursor
  const cx = btnX + btnW * 0.72 + Math.cos(t * 1.4) * 24;
  const cy = btnY + 12 - Math.abs(Math.sin(t * 1.4)) * 28;
  ctx.strokeStyle = `rgba(255, 90, 31, ${(1 - pulse) * 0.7})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(btnX + btnW * 0.72, btnY + 13, 6 + pulse * 14, 0, Math.PI * 2);
  ctx.stroke();

  // Horizontal scanning laser inside wireframe
  const scanY = topY + 26 + ((t * 68) % Math.max(40, boxH - 42));
  const grad = ctx.createLinearGradient(boxX, scanY - 12, boxX, scanY + 12);
  grad.addColorStop(0, 'rgba(255, 90, 31, 0)');
  grad.addColorStop(0.5, 'rgba(255, 90, 31, 0.24)');
  grad.addColorStop(1, 'rgba(255, 90, 31, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(boxX + 4, scanY - 12, boxW - 8, 24);

  drawVectorCursor(ctx, cx, cy, 'UX Lead', '#0D0E11');
}

function drawProcessPhase1(ctx, w, h, t) {
  ctx.fillStyle = '#F9F9F7';
  ctx.fillRect(0, 0, w, h);

  // Figma dot grid
  ctx.fillStyle = 'rgba(13, 14, 17, 0.1)';
  for (let gx = 18; gx < w; gx += 18) {
    for (let gy = 50; gy < h; gy += 18) {
      ctx.fillRect(gx, gy, 1.4, 1.4);
    }
  }

  const artX = 24;
  const artY = 66;
  const artW = Math.min(280, w * 0.48);
  const artH = Math.max(150, h - 94);
  const radAnim = 10 + (0.5 + 0.5 * Math.sin(t * 1.8)) * 14;

  // Figma Selection Artboard
  drawRoundedBox(ctx, artX, artY, artW, artH, radAnim);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#FF5A1F';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Corner handles
  [
    [artX, artY],
    [artX + artW, artY],
    [artX, artY + artH],
    [artX + artW, artY + artH]
  ].forEach(([hx, hy]) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(hx - 4, hy - 4, 8, 8);
    ctx.strokeStyle = '#FF5A1F';
    ctx.strokeRect(hx - 4, hy - 4, 8, 8);
  });

  // UI inside Figma frame dynamically morphing
  const barW = artW - 36;
  ctx.fillStyle = '#0B0C0F';
  ctx.font = '900 13px Unbounded, sans-serif';
  ctx.fillText('Design System', artX + 18, artY + 32);
  ctx.fillStyle = 'rgba(13, 14, 17, 0.52)';
  ctx.font = '600 10px Outfit, sans-serif';
  ctx.fillText(`radius: ${Math.round(radAnim)}px · tokens: 24`, artX + 18, artY + 49);

  // Animated token swatches
  const swatches = ['#0B0C0F', '#FF5A1F', '#10B981', '#E5E7EB'];
  swatches.forEach((col, i) => {
    const scale = 1 + 0.16 * Math.max(0, Math.sin(t * 3 - i * 0.9));
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(artX + 28 + i * 28, artY + 76, 9 * scale, 0, Math.PI * 2);
    ctx.fill();
  });

  // Dynamic progress/layout block inside Figma frame
  const fillRatio = 0.55 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.9));
  drawRoundedBox(ctx, artX + 18, artY + 102, barW, 12, 6);
  ctx.fillStyle = '#F2F2EE';
  ctx.fill();
  drawRoundedBox(ctx, artX + 18, artY + 102, barW * fillRatio, 12, 6);
  ctx.fillStyle = '#FF5A1F';
  ctx.fill();

  drawRoundedBox(ctx, artX + 18, artY + 126, barW, Math.max(28, artH - 144), 10);
  ctx.fillStyle = '#0B0C0F';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 10px Outfit, sans-serif';
  ctx.fillText('Auto-Layout Responsive · 12 Col', artX + 28, artY + 146);

  // Right Side: Continuously Rotating 3D Projected Wireframe & Isometric Cube
  const cx = artX + artW + (w - (artX + artW)) * 0.5;
  const cy = h * 0.56;
  const size = Math.min(w * 0.14, h * 0.22, 64);
  const ry = t * 0.95;
  const rx = 0.52 + Math.sin(t * 0.9) * 0.14;

  const project3D = (x, y, z) => {
    const x1 = x * Math.cos(ry) - z * Math.sin(ry);
    const z1 = x * Math.sin(ry) + z * Math.cos(ry);
    const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
    return [cx + x1 * size, cy + y2 * size];
  };

  const verts = [];
  for (const dx of [-1, 1]) {
    for (const dy of [-1, 1]) {
      for (const dz of [-1, 1]) {
        verts.push(project3D(dx, dy, dz));
      }
    }
  }
  const edges = [
    [0, 1], [2, 3], [4, 5], [6, 7],
    [0, 2], [1, 3], [4, 6], [5, 7],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];

  // Outer rotating orbital ring
  ctx.strokeStyle = 'rgba(255, 90, 31, 0.34)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, size * 1.65, size * 0.56, Math.sin(t * 0.7) * 0.3, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#0B0C0F';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  edges.forEach(([a, b]) => {
    ctx.moveTo(verts[a][0], verts[a][1]);
    ctx.lineTo(verts[b][0], verts[b][1]);
  });
  ctx.stroke();

  // Inner floating orange isometric diamond
  const innerSize = size * 0.52;
  const innerVerts = [
    [0, -1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1, 0]
  ].map(([x, y, z]) => {
    const x1 = x * Math.cos(-ry * 1.4) - z * Math.sin(-ry * 1.4);
    const z1 = x * Math.sin(-ry * 1.4) + z * Math.cos(-ry * 1.4);
    const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
    return [cx + x1 * innerSize, cy + y2 * innerSize];
  });
  ctx.strokeStyle = '#FF5A1F';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 1; i <= 4; i++) {
    const next = i === 4 ? 1 : i + 1;
    ctx.moveTo(innerVerts[0][0], innerVerts[0][1]);
    ctx.lineTo(innerVerts[i][0], innerVerts[i][1]);
    ctx.lineTo(innerVerts[next][0], innerVerts[next][1]);
    ctx.moveTo(innerVerts[5][0], innerVerts[5][1]);
    ctx.lineTo(innerVerts[i][0], innerVerts[i][1]);
  }
  ctx.stroke();

  verts.forEach(([vx, vy], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#FF5A1F' : '#0B0C0F';
    ctx.beginPath();
    ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Two multi-player design cursors
  const c1x = artX + artW * 0.5 + Math.cos(t * 1.35) * (artW * 0.34);
  const c1y = artY + artH * 0.45 + Math.sin(t * 2.1) * (artH * 0.28);
  const c2x = cx + Math.sin(t * 1.1) * (size * 1.25);
  const c2y = cy + Math.cos(t * 1.6) * (size * 0.85);
  drawVectorCursor(ctx, c1x, c1y, 'Dirección Arte', '#FF5A1F');
  drawVectorCursor(ctx, c2x, c2y, 'Motion 3D', '#0B0C0F');
}

function drawProcessPhase2(ctx, w, h, t) {
  ctx.fillStyle = '#12151E';
  ctx.fillRect(0, 0, w, h);

  // Subtle dark tech grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < w; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 48; gy < h; gy += 32) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  const leftNodes = [
    { label: 'Wix Studio CMS', sub: 'Headless Sync' },
    { label: 'Vite Edge UI', sub: '0.7s Global' },
    { label: 'Catálogo JSON', sub: 'Cache CDN' }
  ];
  const rightNodes = [
    { label: 'Stripe · 12 MSI', sub: 'Pago Aprobado' },
    { label: 'SPEI · OXXO Pay', sub: 'Conciliación' },
    { label: 'Skydropx API', sub: 'Guía Generada' }
  ];

  const padX = 24;
  const colW = Math.min(144, w * 0.25);
  const topY = 62;
  const areaH = h - topY - 46;
  const rowGap = 10;
  const nodeH = (areaH - rowGap * 2) / 3;
  const coreX = w * 0.5;
  const coreY = topY + areaH * 0.5;

  // Draw Left -> Core -> Right bezier conduits + packets
  leftNodes.forEach((n, i) => {
    const ny = topY + i * (nodeH + rowGap);
    const p0 = [padX + colW, ny + nodeH * 0.5];
    const p1 = [padX + colW + (coreX - (padX + colW)) * 0.55, p0[1]];
    const p2 = [coreX - 42, coreY];
    const p3 = [coreX, coreY];

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    ctx.stroke();

    for (let k = 0; k < 2; k++) {
      const tp = (t * 0.65 + i * 0.31 + k * 0.5) % 1;
      const [px, py] = drawBezierPoint(p0, p1, p2, p3, tp);
      ctx.fillStyle = '#FF5A1F';
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    drawRoundedBox(ctx, padX, ny, colW, nodeH, 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10.5px Outfit, sans-serif';
    ctx.fillText(n.label, padX + 10, ny + nodeH * 0.44);
    ctx.fillStyle = '#FF5A1F';
    ctx.font = '600 9px Outfit, sans-serif';
    ctx.fillText(n.sub, padX + 10, ny + nodeH * 0.72);
  });

  const rightX = w - padX - colW;
  rightNodes.forEach((n, i) => {
    const ny = topY + i * (nodeH + rowGap);
    const p0 = [coreX, coreY];
    const p1 = [coreX + 42, coreY];
    const p2 = [rightX - (rightX - coreX) * 0.55, ny + nodeH * 0.5];
    const p3 = [rightX, ny + nodeH * 0.5];

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    ctx.stroke();

    for (let k = 0; k < 2; k++) {
      const tp = (t * 0.72 + i * 0.28 + k * 0.5) % 1;
      const [px, py] = drawBezierPoint(p0, p1, p2, p3, tp);
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    drawRoundedBox(ctx, rightX, ny, colW, nodeH, 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.34)';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10.5px Outfit, sans-serif';
    ctx.fillText(n.label, rightX + 10, ny + nodeH * 0.44);
    ctx.fillStyle = '#34D399';
    ctx.font = '600 9px Outfit, sans-serif';
    ctx.fillText(n.sub, rightX + 10, ny + nodeH * 0.72);
  });

  // Pulsing Center Core
  const ringR = 34 + ((t * 22) % 16);
  ctx.strokeStyle = `rgba(255, 90, 31, ${1 - ((t * 22) % 16) / 16})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(coreX, coreY, ringR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#0B0C0F';
  ctx.beginPath();
  ctx.arc(coreX, coreY, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FF5A1F';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 10px Unbounded, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DILO', coreX, coreY - 2);
  ctx.fillStyle = '#FF5A1F';
  ctx.font = '800 8.5px Outfit, sans-serif';
  ctx.fillText('API CORE', coreX, coreY + 11);
  ctx.textAlign = 'left';

  // Bottom Live Webhook Stream Bar
  const logs = [
    '✓ Webhook 200 OK · Orden #MX-904 confirmada · Stripe 12 MSI ($26,500)',
    '✓ Inventario Wix Headless sincronizado · Stock actualizado en 34ms',
    '✓ Guía Skydropx Express generada automáticamente · Tracking enviado'
  ];
  const logIdx = Math.floor(t * 0.45) % logs.length;
  drawRoundedBox(ctx, padX, h - 34, w - padX * 2, 22, 8);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.font = '700 9.5px Outfit, sans-serif';
  ctx.fillText(logs[logIdx], padX + 12, h - 19);
}

function drawProcessPhase3(ctx, w, h, t) {
  ctx.fillStyle = '#F7F7F5';
  ctx.fillRect(0, 0, w, h);

  const pad = 22;
  const topY = 58;
  const gaugeColW = Math.min(150, w * 0.28);
  const availH = h - topY - pad;
  const gauges = [
    { label: 'Performance', val: 99, color: '#10B981' },
    { label: 'SEO Técnico', val: 100, color: '#FF5A1F' },
    { label: 'Accesibilidad', val: 100, color: '#10B981' }
  ];

  // Left Animated Radial Vitals Gauges
  const gGap = 8;
  const gH = (availH - gGap * 2) / 3;
  gauges.forEach((g, i) => {
    const gy = topY + i * (gH + gGap);
    drawRoundedBox(ctx, pad, gy, gaugeColW, gH, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(13, 14, 17, 0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const r = Math.min(20, gH * 0.34);
    const gx = pad + 28;
    const gcy = gy + gH * 0.5;
    const sweep = 0.88 + 0.11 * (0.5 + 0.5 * Math.sin(t * 2.2 - i));

    ctx.strokeStyle = 'rgba(13, 14, 17, 0.08)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(gx, gcy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = g.color;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(gx, gcy, r, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * sweep);
    ctx.stroke();

    ctx.fillStyle = '#0D0E11';
    ctx.font = '900 11px Unbounded, sans-serif';
    ctx.fillText(String(g.val), gx - 9, gcy + 4);

    ctx.fillStyle = '#0D0E11';
    ctx.font = '800 10.5px Outfit, sans-serif';
    ctx.fillText(g.label, gx + r + 12, gcy - 1);
    ctx.fillStyle = '#10B981';
    ctx.font = '700 9px Outfit, sans-serif';
    ctx.fillText('✓ Verificado', gx + r + 12, gcy + 13);
  });

  // Right Live Animated Rising Sales / ROAS Chart + CDN Beacon
  const cx = pad + gaugeColW + 14;
  const cw = w - cx - pad;
  drawRoundedBox(ctx, cx, topY, cw, availH, 14);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = 'rgba(13, 14, 17, 0.08)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#0D0E11';
  ctx.font = '800 11px Unbounded, sans-serif';
  ctx.fillText('Indexación & Tráfico Orgánico', cx + 16, topY + 26);
  ctx.fillStyle = '#FF5A1F';
  ctx.font = '800 11px Outfit, sans-serif';
  ctx.fillText('Simulación', cx + cw - 94, topY + 26);

  // Horizontal reference grid
  const plotX = cx + 16;
  const plotY = topY + 46;
  const plotW = cw - 32;
  const plotH = availH - 96;
  ctx.strokeStyle = 'rgba(13, 14, 17, 0.06)';
  ctx.lineWidth = 1;
  for (let row = 0; row <= 3; row++) {
    const ry = plotY + (plotH / 3) * row;
    ctx.beginPath();
    ctx.moveTo(plotX, ry);
    ctx.lineTo(plotX + plotW, ry);
    ctx.stroke();
  }

  // Continuously undulating upward spline
  const pts = [];
  const samples = 24;
  for (let s = 0; s <= samples; s++) {
    const ratio = s / samples;
    const x = plotX + ratio * plotW;
    const trend = Math.pow(ratio, 1.35) * 0.78 + 0.12;
    const wave = Math.sin(ratio * 6.5 - t * 2.8) * 0.055;
    const y = plotY + plotH - clamp(trend + wave, 0.05, 0.96) * plotH;
    pts.push([x, y]);
  }

  const areaGrad = ctx.createLinearGradient(0, plotY, 0, plotY + plotH);
  areaGrad.addColorStop(0, 'rgba(255, 90, 31, 0.25)');
  areaGrad.addColorStop(1, 'rgba(255, 90, 31, 0)');
  ctx.beginPath();
  ctx.moveTo(pts[0][0], plotY + plotH);
  pts.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.lineTo(pts[pts.length - 1][0], plotY + plotH);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.strokeStyle = '#FF5A1F';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();

  // Pulsing live head beacon
  const tip = pts[pts.length - 1];
  const beaconR = 5 + ((t * 14) % 12);
  ctx.strokeStyle = `rgba(16, 185, 129, ${1 - ((t * 14) % 12) / 12})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(tip[0], tip[1], beaconR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(tip[0], tip[1], 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Global CDN Edge Nodes Footer
  const nodes = ['CDMX · 18ms', 'MTY · 22ms', 'MIA · 29ms', 'MAD · 48ms'];
  const nGap = 6;
  const nw = (plotW - nGap * (nodes.length - 1)) / nodes.length;
  const ny = topY + availH - 34;
  nodes.forEach((lbl, idx) => {
    const activePulse = Math.floor(t * 2) % nodes.length === idx;
    drawRoundedBox(ctx, plotX + idx * (nw + nGap), ny, nw, 22, 8);
    ctx.fillStyle = activePulse ? '#ECFDF5' : '#F7F7F5';
    ctx.fill();
    ctx.fillStyle = activePulse ? '#059669' : '#525866';
    ctx.font = '700 8.8px Outfit, sans-serif';
    ctx.fillText(`● ${lbl}`, plotX + idx * (nw + nGap) + 7, ny + 14.5);
  });
}

function initProcessSimulationsController() {
  const section = document.getElementById('wx-horizontal');
  const canvases = Array.from(document.querySelectorAll('[data-proc-canvas]'));
  if (!section || !canvases.length) return;

  const readouts = [
    document.querySelector('[data-proc-readout="0"]'),
    document.querySelector('[data-proc-readout="1"]'),
    document.querySelector('[data-proc-readout="2"]'),
    document.querySelector('[data-proc-readout="3"]')
  ];

  const items = canvases
    .map(c => {
      const ctx = c.getContext('2d');
      const id = parseInt(c.getAttribute('data-proc-canvas') || '0', 10);
      return ctx ? { canvas: c, ctx, id, w: 0, h: 0, dpr: 1 } : null;
    })
    .filter(Boolean);

  const subGroups = [0, 1, 2, 3].map(idx =>
    [0, 1, 2].map(sIdx => document.querySelector(`[data-hor-sub="${idx}-${sIdx}"]`)).filter(Boolean)
  );

  const resizeAll = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    items.forEach(item => {
      const w = item.canvas.clientWidth || item.canvas.parentElement?.clientWidth || 560;
      const h = item.canvas.clientHeight || item.canvas.parentElement?.clientHeight || 360;
      item.w = w;
      item.h = h;
      item.dpr = dpr;
      item.canvas.width = Math.max(1, Math.floor(w * dpr));
      item.canvas.height = Math.max(1, Math.floor(h * dpr));
    });
  };

  let active = true;
  let raf = null;
  let lastSubIdx = -1;
  let lastLeadTick = -1;

  const renderLoop = now => {
    const t = now * 0.001;

    // Cycle highlighted sub-step smoothly in sync with canvas animation
    const litIdx = Math.floor(t * 0.55) % 3;
    if (litIdx !== lastSubIdx) {
      lastSubIdx = litIdx;
      subGroups.forEach(group => {
        group.forEach((el, sIdx) => el.classList.toggle('is-lit', sIdx === litIdx));
      });
    }

    // Subtle live telemetry readouts
    const leadTick = Math.floor(t * 0.9);
    if (leadTick !== lastLeadTick) {
      lastLeadTick = leadTick;
      if (readouts[0]) readouts[0].textContent = `Conversión: 3.8% · +${124 + (leadTick % 9)} Leads`;
      if (readouts[2]) {
        const ms = 36 + (leadTick % 7);
        readouts[2].textContent = `✓ Stripe 12 MSI · ${ms}ms`;
      }
    }

    items.forEach(item => {
      const { ctx, w, h, dpr, id } = item;
      if (w <= 0 || h <= 0) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (id === 0) drawProcessPhase0(ctx, w, h, t);
      else if (id === 1) drawProcessPhase1(ctx, w, h, t);
      else if (id === 2) drawProcessPhase2(ctx, w, h, t);
      else drawProcessPhase3(ctx, w, h, t);
    });

    if (active) raf = requestAnimationFrame(renderLoop);
  };

  resizeAll();
  window.addEventListener('resize', resizeAll);
  raf = requestAnimationFrame(renderLoop);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        const vis = entries.some(e => e.isIntersecting);
        if (vis && !active) {
          active = true;
          resizeAll();
          raf = requestAnimationFrame(renderLoop);
        } else if (!vis && active) {
          active = false;
          if (raf) cancelAnimationFrame(raf);
          raf = null;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);
    registerServiceCleanup(() => io.disconnect());
  }

  registerServiceCleanup(() => {
    active = false;
    window.removeEventListener('resize', resizeAll);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initFaqController() {
  const btns = Array.from(document.querySelectorAll('[data-faq-btn]'));
  const items = Array.from(document.querySelectorAll('[data-faq-item]'));
  if (!btns.length) return;

  btns.forEach(btn => {
    const fn = () => {
      const idx = btn.getAttribute('data-faq-btn');
      const targetItem = document.querySelector(`[data-faq-item="${idx}"]`);
      const wasOpen = targetItem?.classList.contains('is-open');

      items.forEach(it => {
        it.classList.remove('is-open');
        const b = it.querySelector('[data-faq-btn]');
        if (b) b.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen && targetItem) {
        targetItem.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });
}

function initFinaleFormController() {
  const form = document.getElementById('wx-finale-form');
  const typeEl = document.getElementById('wx-form-type');
  const nameEl = document.getElementById('wx-form-name');
  const contactEl = document.getElementById('wx-form-contact');
  const projectEl = document.getElementById('wx-form-project');
  const msgEl = document.getElementById('wx-form-msg');
  if (!form) return;

  const onSubmit = e => {
    e.preventDefault();
    const siteType = typeEl?.value || 'Sitio web';
    const name = nameEl?.value.trim() || '';
    const contact = contactEl?.value.trim() || '';
    const project = projectEl?.value.trim() || 'No especificado';

    if (!name || !contact) {
      if (msgEl) {
        msgEl.className = 'wx-form-msg is-error';
        msgEl.textContent = 'Por favor ingresa tu nombre y tu WhatsApp o correo para cotizar.';
      }
      (!name ? nameEl : contactEl)?.focus();
      return;
    }

    confetti({ particleCount: 70, spread: 65, origin: { y: 0.72 } });
    if (msgEl) {
      msgEl.className = 'wx-form-msg is-success';
      msgEl.textContent = `✓ Solicitud lista para "${siteType}". Abriendo WhatsApp con tu asesor...`;
    }

    const msg =
      `¡Hola Dilo Digital! 👋 Quiero cotizar en 24 h:\n\n` +
      `• *Tipo de sitio:* ${siteType}\n` +
      `• *Nombre:* ${name}\n` +
      `• *Contacto:* ${contact}\n` +
      `• *Giro / Notas:* ${project}`;
    const url = `https://wa.me/525592441070?text=${encodeURIComponent(msg)}`;

    setTimeout(() => {
      window.open(url, '_blank', 'noopener');
    }, 650);
  };

  form.addEventListener('submit', onSubmit);
  registerServiceCleanup(() => form.removeEventListener('submit', onSubmit));
}

function initFinaleSpotlightAndMagnet(reduceMotion) {
  const finale = document.getElementById('wx-finale');
  if (finale && !reduceMotion) {
    const onMove = e => {
      if (window.innerWidth <= 960) return;
      const r = finale.getBoundingClientRect();
      const px = clamp(((e.clientX - r.left) / Math.max(1, r.width)) * 100, 0, 100);
      const py = clamp(((e.clientY - r.top) / Math.max(1, r.height)) * 100, 0, 100);
      finale.style.setProperty('--fx', `${px.toFixed(1)}%`);
      finale.style.setProperty('--fy', `${py.toFixed(1)}%`);
      finale.style.setProperty('--fx-norm', `${((px / 100 - 0.5) * 2).toFixed(3)}`);
      finale.style.setProperty('--fy-norm', `${((py / 100 - 0.5) * 2).toFixed(3)}`);
    };
    finale.addEventListener('mousemove', onMove, { passive: true });
    registerServiceCleanup(() => finale.removeEventListener('mousemove', onMove));
  }

  if (!reduceMotion) {
    const magBtns = Array.from(document.querySelectorAll('.wx-page [data-wx-magnetic]'));
    magBtns.forEach(btn => {
      const onMove = e => {
        if (window.innerWidth <= 960) return;
        const r = btn.getBoundingClientRect();
        const dx = clamp(((e.clientX - (r.left + r.width * 0.5)) / Math.max(1, r.width)) * 20, -10, 10);
        const dy = clamp(((e.clientY - (r.top + r.height * 0.5)) / Math.max(1, r.height)) * 20, -10, 10);
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        btn.style.transform = '';
      };
      btn.addEventListener('mousemove', onMove, { passive: true });
      btn.addEventListener('mouseleave', onLeave, { passive: true });
      registerServiceCleanup(() => {
        btn.removeEventListener('mousemove', onMove);
        btn.removeEventListener('mouseleave', onLeave);
      });
    });
  }
}

function initScrollButtons() {
  const btns = Array.from(document.querySelectorAll('.wx-page [data-wx-scroll]'));
  btns.forEach(btn => {
    const fn = e => {
      e.preventDefault();
      const id = btn.getAttribute('data-wx-scroll');
      const target = id ? document.getElementById(id) : null;
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });
}

function drawPromiseConversion(ctx, w, h, t, isDark = true) {
  ctx.clearRect(0, 0, w, h);
  const padX = Math.max(12, w * 0.05);
  const padY = Math.max(10, h * 0.07);
  const cw = w - padX * 2;
  const ch = h - padY * 2;

  // Subtle blueprint grid
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.045)' : 'rgba(13,14,17,0.045)';
  ctx.lineWidth = 1;
  const step = 28;
  for (let x = padX; x < w - padX; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, padY);
    ctx.lineTo(x, h - padY);
    ctx.stroke();
  }
  for (let y = padY; y < h - padY; y += step) {
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(w - padX, y);
    ctx.stroke();
  }

  // Mini funnel browser card
  const boxW = Math.min(cw * 0.88, 340);
  const boxH = Math.min(ch * 0.86, 174);
  const bx = (w - boxW) * 0.5;
  const by = (h - boxH) * 0.5;

  drawRoundedBox(ctx, bx, by, boxW, boxH, 12);
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(13,14,17,0.03)';
  ctx.fill();
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(13,14,17,0.14)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Wireframe headline + trust bars (kept clear of badge)
  drawRoundedBox(ctx, bx + 16, by + 20, boxW * 0.42, 9, 4.5);
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.82)' : 'rgba(13,14,17,0.78)';
  ctx.fill();
  drawRoundedBox(ctx, bx + 16, by + 36, boxW * 0.3, 6.5, 3);
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(13,14,17,0.25)';
  ctx.fill();

  // Conversion metric pill top-right
  const pulse = (Math.sin(t * 2.4) + 1) * 0.5;
  drawRoundedBox(ctx, bx + boxW - 96, by + 15, 80, 21, 10.5);
  ctx.fillStyle = isDark ? 'rgba(16,185,129,0.16)' : 'rgba(16,185,129,0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(16,185,129,0.5)';
  ctx.stroke();
  ctx.fillStyle = isDark ? '#34D399' : '#059669';
  ctx.font = '800 9.5px Outfit, sans-serif';
  ctx.fillText('+4.2% CVR', bx + boxW - 83, by + 29);

  // Target CTA button inside wireframe
  const ctaW = Math.min(156, Math.max(134, boxW * 0.54));
  const ctaH = 29;
  const ctaX = bx + 16;
  const ctaY = by + boxH - 44;
  const cycle = (t * 0.42) % 1;
  const isClick = cycle > 0.52 && cycle < 0.72;
  const pressScale = isClick ? 0.96 : 1;

  ctx.save();
  ctx.translate(ctaX + ctaW * 0.5, ctaY + ctaH * 0.5);
  ctx.scale(pressScale, pressScale);
  drawRoundedBox(ctx, -ctaW * 0.5, -ctaH * 0.5, ctaW, ctaH, 14.5);
  ctx.fillStyle = isClick ? '#FF7542' : '#FF5A1F';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 10px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('COTIZAR PROYECTO ->', 0, 3.5);
  ctx.restore();
  ctx.textAlign = 'left';

  // Trajectory path from top-right to CTA
  const p0 = [bx + boxW * 0.78, by + 56];
  const p1 = [bx + boxW * 0.65, by + boxH * 0.48];
  const p2 = [ctaX + ctaW * 0.75, ctaY - 12];
  const p3 = [ctaX + ctaW * 0.7, ctaY + ctaH * 0.5];

  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = 'rgba(255,90,31,0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
  ctx.stroke();
  ctx.restore();

  if (cycle > 0.52) {
    const rp = clamp((cycle - 0.52) / 0.48, 0, 1);
    ctx.beginPath();
    ctx.arc(p3[0], p3[1], 6 + rp * 24, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,90,31,${(1 - rp) * 0.75})`;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  const cursorT = cycle < 0.52 ? clamp(cycle / 0.52, 0, 1) : 1;
  const eased = cursorT < 0.5 ? 2 * cursorT * cursorT : 1 - Math.pow(-2 * cursorT + 2, 2) / 2;
  const [cx, cy] = drawBezierPoint(p0, p1, p2, p3, eased);
  drawVectorCursor(ctx, cx, cy, isClick ? 'Clic' : 'Lead', '#FF5A1F');

  ctx.beginPath();
  ctx.arc(bx + boxW - 22, by + boxH - 20, 3.5 + pulse * 1.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,90,31,0.75)';
  ctx.fill();
}

function drawPromiseFigma(ctx, w, h, t, isDark = true) {
  ctx.clearRect(0, 0, w, h);
  const padX = Math.max(12, w * 0.05);
  const padY = Math.max(10, h * 0.07);
  const frameW = Math.min(w - padX * 2, 344);
  const frameH = Math.min(h - padY * 2, 172);
  const fx = (w - frameW) * 0.5;
  const fy = (h - frameH) * 0.5;

  drawRoundedBox(ctx, fx, fy, frameW, frameH, 10);
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(13,14,17,0.025)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,90,31,0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.58)' : 'rgba(13,14,17,0.58)';
  ctx.font = '700 9.5px Outfit, sans-serif';
  ctx.fillText('Frame · Identidad a medida', fx + 12, fy + 16);

  const handles = [
    [fx - 3, fy - 3],
    [fx + frameW - 3, fy - 3],
    [fx - 3, fy + frameH - 3],
    [fx + frameW - 3, fy + frameH - 3]
  ];
  handles.forEach(([hx, hy]) => {
    ctx.fillStyle = isDark ? '#0B0C0F' : '#FFFFFF';
    ctx.fillRect(hx, hy, 6, 6);
    ctx.strokeStyle = '#FF5A1F';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(hx, hy, 6, 6);
  });

  const sway = Math.sin(t * 1.45) * 18;
  const sway2 = Math.cos(t * 1.2) * 16;
  const p0 = [fx + 26, fy + frameH * 0.72];
  const p1 = [fx + frameW * 0.34, fy + frameH * 0.28 + sway];
  const p2 = [fx + frameW * 0.66, fy + frameH * 0.78 + sway2];
  const p3 = [fx + frameW - 26, fy + frameH * 0.36];

  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.24)' : 'rgba(13,14,17,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  ctx.lineTo(p1[0], p1[1]);
  ctx.moveTo(p3[0], p3[1]);
  ctx.lineTo(p2[0], p2[1]);
  ctx.stroke();

  ctx.strokeStyle = '#FF5A1F';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
  ctx.stroke();

  [p1, p2].forEach(([kx, ky]) => {
    ctx.beginPath();
    ctx.arc(kx, ky, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? '#0B0C0F' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = isDark ? '#FFFFFF' : '#0B0C0F';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  });

  [p0, p3].forEach(([ax, ay]) => {
    ctx.fillStyle = '#FF5A1F';
    ctx.fillRect(ax - 4, ay - 4, 8, 8);
  });

  const u = (t * 0.28) % 1;
  const [mx, my] = drawBezierPoint(p0, p1, p2, p3, u);
  drawVectorCursor(ctx, mx, my, 'Figma', '#FF5A1F');
  drawVectorCursor(ctx, p2[0] + 6, p2[1] - 10, 'Wix Studio', '#2563EB');
}

function drawPromiseSeo(ctx, w, h, t, isDark = true) {
  ctx.clearRect(0, 0, w, h);
  const padX = Math.max(14, w * 0.06);
  const padY = Math.max(16, h * 0.11);
  const cw = Math.min(w - padX * 2, 340);
  const ch = Math.min(h - padY * 2, 162);
  const ox = (w - cw) * 0.5;
  const oy = (h - ch) * 0.5 + 4;

  for (let i = 0; i < 4; i++) {
    const y = oy + (ch / 3) * i;
    ctx.strokeStyle = isDark
      ? i === 3 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'
      : i === 3 ? 'rgba(13,14,17,0.2)' : 'rgba(13,14,17,0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, y);
    ctx.lineTo(ox + cw, y);
    ctx.stroke();
  }

  const bars = 6;
  const slot = cw / bars;
  const pulseIdx = Math.floor((t * 1.4) % bars);
  for (let i = 0; i < bars; i++) {
    const ratio = (i + 1) / bars;
    const wave = Math.sin(t * 2.2 - i * 0.6) * 0.05;
    const bh = clamp((0.2 + ratio * 0.66 + wave) * ch, 18, ch - 18);
    const bx = ox + i * slot + slot * 0.22;
    const bw = slot * 0.56;
    const by = oy + ch - bh;
    const isTop = i === bars - 1;

    drawRoundedBox(ctx, bx, by, bw, bh, 5);
    if (isTop) {
      ctx.fillStyle = '#FF5A1F';
    } else if (i === pulseIdx) {
      ctx.fillStyle = 'rgba(255,90,31,0.52)';
    } else {
      ctx.fillStyle = isDark
        ? `rgba(255,255,255,${0.12 + ratio * 0.2})`
        : `rgba(13,14,17,${0.1 + ratio * 0.16})`;
    }
    ctx.fill();
  }

  const c0 = [ox + slot * 0.35, oy + ch - ch * 0.24];
  const c1 = [ox + cw * 0.36, oy + ch * 0.72];
  const c2 = [ox + cw * 0.64, oy + ch * 0.28];
  const c3 = [ox + cw - slot * 0.42, oy + 14];

  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(c0[0], c0[1]);
  ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], c3[0], c3[1]);
  ctx.stroke();

  const u = (t * 0.38) % 1;
  const [px, py] = drawBezierPoint(c0, c1, c2, c3, u);
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Apex badge clearly framed left-above the #1 peak
  drawRoundedBox(ctx, c3[0] - 114, oy - 10, 74, 21, 10.5);
  ctx.fillStyle = isDark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(16,185,129,0.6)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = isDark ? '#34D399' : '#059669';
  ctx.font = '800 9.5px Outfit, sans-serif';
  ctx.fillText('#1 GOOGLE', c3[0] - 101, oy + 4);
}

function initPromisesController() {
  const section = document.getElementById('wx-promises');
  const deck = document.getElementById('wx-prom-deck');
  const panels = Array.from(document.querySelectorAll('[data-prom-panel]'));
  const canvases = Array.from(document.querySelectorAll('[data-prom-canvas]'));
  if (!section || !deck || !panels.length) return;

  let activeIdx = 0;
  let visible = false;
  let raf = null;

  const setActive = idx => {
    const safeIdx = clamp(idx, 0, panels.length - 1);
    if (safeIdx === activeIdx && panels[safeIdx]?.classList.contains('is-active')) return;
    activeIdx = safeIdx;
    panels.forEach((p, i) => {
      const on = i === activeIdx;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };

  panels.forEach((panel, idx) => {
    const activate = () => setActive(idx);
    const onKey = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActive(idx);
      }
    };
    panel.addEventListener('mouseenter', activate, { passive: true });
    panel.addEventListener('focus', activate);
    panel.addEventListener('click', activate);
    panel.addEventListener('keydown', onKey);
    registerServiceCleanup(() => {
      panel.removeEventListener('mouseenter', activate);
      panel.removeEventListener('focus', activate);
      panel.removeEventListener('click', activate);
      panel.removeEventListener('keydown', onKey);
    });
  });

  const contexts = canvases.map(c => ({
    el: c,
    ctx: c.getContext('2d'),
    w: 320,
    h: 190
  }));

  const resizeCanvas = item => {
    const wrap = item.el.parentElement;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const w = Math.max(220, Math.round(rect.width));
    const h = Math.max(150, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (item.el.width !== Math.round(w * dpr) || item.el.height !== Math.round(h * dpr)) {
      item.el.width = Math.round(w * dpr);
      item.el.height = Math.round(h * dpr);
    }
    item.w = w;
    item.h = h;
    if (item.ctx) item.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const resizeAll = () => contexts.forEach(resizeCanvas);
  resizeAll();
  window.addEventListener('resize', resizeAll, { passive: true });

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => resizeAll());
    panels.forEach(p => ro.observe(p));
    registerServiceCleanup(() => ro.disconnect());
  }

  const drawers = [drawPromiseConversion, drawPromiseFigma, drawPromiseSeo];
  const t0 = performance.now();

  const renderFrame = now => {
    const t = (now - t0) * 0.001;
    const isStackedMobile = window.innerWidth <= 960;
    contexts.forEach((item, idx) => {
      if (!item.ctx) return;
      if (isStackedMobile || idx === activeIdx) {
        resizeCanvas(item);
        drawers[idx](item.ctx, item.w, item.h, t + idx * 0.9, idx === activeIdx);
      }
    });
    if (visible) {
      raf = requestAnimationFrame(renderFrame);
    }
  };

  const rectInit = section.getBoundingClientRect();
  if (rectInit.top < window.innerHeight && rectInit.bottom > 0) {
    visible = true;
    raf = requestAnimationFrame(renderFrame);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        const isVis = entries.some(e => e.isIntersecting);
        if (isVis && !visible) {
          visible = true;
          resizeAll();
          raf = requestAnimationFrame(renderFrame);
        } else if (!isVis && visible) {
          visible = false;
          if (raf) cancelAnimationFrame(raf);
          raf = null;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);
    registerServiceCleanup(() => io.disconnect());
  }

  registerServiceCleanup(() => {
    visible = false;
    window.removeEventListener('resize', resizeAll);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initIncludesHubController() {
  const section = document.getElementById('wx-includes');
  const track = document.getElementById('wx-inc-track');
  const statusEl = document.getElementById('wx-inc-status');
  const indexEl = document.getElementById('wx-inc-index');
  const itemBtns = Array.from(document.querySelectorAll('[data-inc-item]'));
  const canvas = document.getElementById('wx-inc-canvas');
  const dockCodeEl = document.getElementById('wx-inc-dock-code');
  const dockTitleEl = document.getElementById('wx-inc-dock-title');
  const dockDetailEl = document.getElementById('wx-inc-dock-detail');
  const dockMetricEl = document.getElementById('wx-inc-dock-metric');
  if (!section || !track || !itemBtns.length || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let scrollIdx = 0;
  let hoverIdx = -1;
  let activeIdx = -1;
  let scrollRaf = null;
  let canvasRaf = null;
  let visible = false;
  let cw = 640;
  let ch = 460;

  const applySelection = idx => {
    const safeIdx = clamp(idx, 0, INCLUDES_MODULES.length - 1);
    if (safeIdx === activeIdx) return;
    activeIdx = safeIdx;
    const mod = INCLUDES_MODULES[safeIdx];

    itemBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === safeIdx);
      btn.classList.toggle('is-done', i <= safeIdx);
    });

    const numStr = String(safeIdx + 1).padStart(2, '0');
    if (statusEl) statusEl.textContent = `${numStr} / 0${INCLUDES_MODULES.length} · ACTIVO`;
    if (dockCodeEl) dockCodeEl.textContent = `${numStr} · ${mod.name.toUpperCase()}`;
    if (dockTitleEl) dockTitleEl.textContent = mod.desc;
    if (dockDetailEl) dockDetailEl.textContent = mod.detail;
    if (dockMetricEl) dockMetricEl.textContent = mod.metric;
  };

  const computeFromScroll = () => {
    scrollRaf = null;
    if (window.innerWidth <= 960) return;
    const rect = track.getBoundingClientRect();
    const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
    const scrolled = clamp(-rect.top, 0, maxTravel);
    const progress = scrolled / maxTravel;
    scrollIdx = clamp(Math.round(progress * (INCLUDES_MODULES.length - 1)), 0, INCLUDES_MODULES.length - 1);
    if (hoverIdx < 0) {
      applySelection(scrollIdx);
    }
  };

  const onScroll = () => {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(computeFromScroll);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  applySelection(0);

  itemBtns.forEach((btn, idx) => {
    const onEnter = () => {
      hoverIdx = idx;
      applySelection(idx);
    };
    const onClick = () => {
      if (window.innerWidth <= 960) {
        hoverIdx = idx;
        applySelection(idx);
        return;
      }
      const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const targetY = trackTop + (idx / (INCLUDES_MODULES.length - 1)) * maxTravel;
      hoverIdx = -1;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      applySelection(idx);
    };
    btn.addEventListener('mouseenter', onEnter, { passive: true });
    btn.addEventListener('focus', onEnter);
    btn.addEventListener('click', onClick);
    registerServiceCleanup(() => {
      btn.removeEventListener('mouseenter', onEnter);
      btn.removeEventListener('focus', onEnter);
      btn.removeEventListener('click', onClick);
    });
  });

  if (indexEl) {
    const onIndexLeave = () => {
      hoverIdx = -1;
      if (window.innerWidth > 960) applySelection(scrollIdx);
    };
    indexEl.addEventListener('mouseleave', onIndexLeave, { passive: true });
    registerServiceCleanup(() => indexEl.removeEventListener('mouseleave', onIndexLeave));
  }

  const resizeCanvas = () => {
    const box = canvas.parentElement;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    cw = Math.max(280, Math.round(rect.width));
    ch = Math.max(240, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  const t0 = performance.now();
  const drawHubFrame = now => {
    const t = (now - t0) * 0.001;
    ctx.clearRect(0, 0, cw, ch);

    // Reserve lower zone for floating dark glass dock
    const isNarrow = cw < 460;
    const dockReserve = isNarrow ? 136 : 116;
    const stageH = Math.max(165, ch - dockReserve);
    const cx = cw * 0.5;
    const cy = stageH * (isNarrow ? 0.48 : 0.52);
    const rx = Math.min(cw * (isNarrow ? 0.24 : 0.36), 215);
    const ry = Math.min(stageH * (isNarrow ? 0.3 : 0.36), 126);

    // Faint orbital rings
    ctx.save();
    ctx.strokeStyle = 'rgba(13,14,17,0.08)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(13,14,17,0.04)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const cur = activeIdx < 0 ? 0 : activeIdx;

    // 8 radial connected conduits + comet streams
    INCLUDES_MODULES.forEach((mod, i) => {
      const ang = (i / INCLUDES_MODULES.length) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(ang) * rx;
      const ny = cy + Math.sin(ang) * ry;
      const isFocused = i === cur;
      const isOnline = i <= cur;

      // Conduit line from central core to module node
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(nx, ny);
      if (isFocused) {
        ctx.strokeStyle = 'rgba(255,90,31,0.75)';
        ctx.lineWidth = 2.2;
      } else if (isOnline) {
        ctx.strokeStyle = 'rgba(16,185,129,0.34)';
        ctx.lineWidth = 1.4;
      } else {
        ctx.strokeStyle = 'rgba(13,14,17,0.1)';
        ctx.lineWidth = 1;
      }
      ctx.stroke();

      // Traveling data packet on active/online conduits
      if (isOnline) {
        const speed = isFocused ? 0.85 : 0.42;
        const p = (t * speed + i * 0.17) % 1;
        const px = cx + (nx - cx) * p;
        const py = cy + (ny - cy) * p;
        ctx.beginPath();
        ctx.arc(px, py, isFocused ? 4 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = isFocused ? '#FF5A1F' : '#10B981';
        ctx.fill();
      }

      // Node glow + pill badge
      if (isFocused) {
        const ringPulse = (Math.sin(t * 3.5) + 1) * 0.5;
        ctx.beginPath();
        ctx.arc(nx, ny, 16 + ringPulse * 8, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,90,31,${0.32 - ringPulse * 0.16})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(nx, ny, isFocused ? 8.5 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isFocused ? '#FF5A1F' : isOnline ? '#10B981' : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isFocused ? '#FFFFFF' : isOnline ? '#FFFFFF' : 'rgba(13,14,17,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Crisp module label outside orbit
      const labelOffset = 18;
      const lx = cx + Math.cos(ang) * (rx + labelOffset);
      const ly = cy + Math.sin(ang) * (ry + labelOffset);
      ctx.font = isFocused ? '800 11px Outfit, sans-serif' : '700 10px Outfit, sans-serif';
      ctx.textAlign = Math.cos(ang) > 0.2 ? 'left' : Math.cos(ang) < -0.2 ? 'right' : 'center';
      ctx.textBaseline = Math.sin(ang) > 0.3 ? 'top' : Math.sin(ang) < -0.3 ? 'bottom' : 'middle';
      ctx.fillStyle = isFocused ? '#0B0C0F' : isOnline ? '#3F3F46' : '#94A3B8';
      ctx.fillText(mod.name, lx, ly);
    });

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Central rotating isometric core node (TU WEB · LIVE)
    const bob = Math.sin(t * 2) * 3;
    const coreW = 94;
    const coreH = 44;
    const rotW = coreW + Math.sin(t * 1.4) * 4;

    ctx.save();
    ctx.translate(cx, cy + bob);

    // Core halo
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 68);
    g.addColorStop(0, 'rgba(255,90,31,0.16)');
    g.addColorStop(1, 'rgba(255,90,31,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.fill();

    // Lower stacked isometric slab
    drawRoundedBox(ctx, -rotW * 0.5, -coreH * 0.5 + 8, rotW, coreH, 12);
    ctx.fillStyle = 'rgba(11,12,15,0.16)';
    ctx.fill();

    // Main obsidian core hub pill
    drawRoundedBox(ctx, -rotW * 0.5, -coreH * 0.5, rotW, coreH, 12);
    ctx.fillStyle = '#0B0C0F';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,90,31,0.75)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Live LED + core text
    ctx.beginPath();
    ctx.arc(-rotW * 0.5 + 15, 0, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#10B981';
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 10.5px Outfit, sans-serif';
    ctx.fillText('TU WEB · LIVE', 6, 0.5);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    if (visible) {
      canvasRaf = requestAnimationFrame(drawHubFrame);
    }
  };

  const rectInit = section.getBoundingClientRect();
  if (rectInit.top < window.innerHeight && rectInit.bottom > 0) {
    visible = true;
    canvasRaf = requestAnimationFrame(drawHubFrame);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        const isVis = entries.some(e => e.isIntersecting);
        if (isVis && !visible) {
          visible = true;
          resizeCanvas();
          canvasRaf = requestAnimationFrame(drawHubFrame);
        } else if (!isVis && visible) {
          visible = false;
          if (canvasRaf) cancelAnimationFrame(canvasRaf);
          canvasRaf = null;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);
    registerServiceCleanup(() => io.disconnect());
  }

  registerServiceCleanup(() => {
    visible = false;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resizeCanvas);
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    if (canvasRaf) cancelAnimationFrame(canvasRaf);
  });
}

export function initWebLandingEvents() {
  // Always keep interactive canvas & horizontal scroll animations running smoothly
  const reduceMotion = false;

  initHeroCanvas(reduceMotion);
  initHeroMultiDeviceController(reduceMotion);
  initPromisesController();
  initSeoCurveCanvas();
  initSiteTypeSelector();
  initAnatomyController();
  initHorizontalGlideController();
  initProcessSimulationsController();
  initSplitProjectsController();
  initIncludesHubController();
  initFaqController();
  initFinaleSpotlightAndMagnet(reduceMotion);
  initFinaleFormController();
  initScrollButtons();
}

export function cleanupWebLandingEvents() {
  cleanupServicePage();
}
