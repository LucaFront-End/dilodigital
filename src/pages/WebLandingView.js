// ================================================================
// DILO DIGITAL — DESARROLLO WEB & E-COMMERCE · SEMANTIC UI EDITION
// Scroll-Driven 3D Multi-Device Continuum + Purpose-Built Web UIs
// Brand Tokens: Unbounded + Outfit, #FFFFFF / #F7F7F5, #0B0C0F, #FF5A1F
// ================================================================

import confetti from 'canvas-confetti';
import { PROJECTS } from '../data/projects.js';
import {
  registerServiceCleanup,
  cleanupServicePage
} from '../components/service/ServiceShared.js';

const DEVICE_META = [
  { num: '01 / 04', label: 'Sitio Corporativo & Cotizador B2B' },
  { num: '02 / 04', label: 'Tienda E-Commerce Headless' },
  { num: '03 / 04', label: 'CMS Autogestionable · Wix Studio' },
  { num: '04 / 04', label: 'Checkout Mobile · 12 MSI' }
];

const SITE_TYPES = [
  {
    id: 'Sitio web',
    code: '01 · SERVICIOS & CORPORATIVO',
    desc: 'Presenta tu empresa con autoridad, posiciona tus servicios en Google y convierte visitas en cotizaciones.',
    ideal: 'Despachos, clínicas, constructoras, agencias y empresas de servicios B2B o B2C.',
    schematic: 'corp'
  },
  {
    id: 'Tienda online',
    code: '02 · E-COMMERCE D2C',
    desc: 'Catálogo autogestionable con carrito ágil, pagos con tarjeta a MSI, SPEI u OXXO y envíos automatizados.',
    ideal: 'Marcas propias, moda, cosmética, hogar y comercios que venden directo al público.',
    schematic: 'shop'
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

const ANATOMY_POINTS = [
  {
    num: 1,
    title: 'Titular y CTA visibles',
    arrow: 'Convierte',
    desc: 'Mensaje claro desde el primer vistazo y llamado a la acción visible para transformar visitas en prospectos.',
    x: 34,
    y: 50
  },
  {
    num: 2,
    title: 'Diseño a medida',
    arrow: 'Único, no plantilla',
    desc: 'Creado desde cero en Figma y Wix Studio con la personalidad real de tu marca para diferenciarte.',
    x: 75,
    y: 31
  },
  {
    num: 3,
    title: 'Velocidad de carga',
    arrow: 'Google lo premia y el cliente no se va',
    desc: 'Carga en menos de un segundo y Core Web Vitals optimizados para retener visitas y escalar posiciones.',
    x: 76,
    y: 5.5
  },
  {
    num: 4,
    title: 'Estructura SEO',
    arrow: 'Prospectos orgánicos',
    desc: 'Títulos jerárquicos, páginas por servicio o ciudad y blog preparado para atraer búsquedas sin anuncios.',
    x: 73,
    y: 69
  },
  {
    num: 5,
    title: 'WhatsApp y formulario',
    arrow: 'El prospecto te escribe en un clic',
    desc: 'Contacto inmediato por WhatsApp o formulario corto justo cuando el cliente decide cotizar.',
    x: 46,
    y: 88
  },
  {
    num: 6,
    title: 'Versión móvil',
    arrow: 'La mayoría de tus visitas llegan por celular',
    desc: 'Diseño adaptable pensado primero para teléfono: navegación fluida, lectura clara y clic inmediato.',
    x: 89,
    y: 58
  }
];

const CASE_WEB_KPIS = {
  'case-lumina': [
    { kind: 'Tráfico orgánico', value: '+280%', label: 'Visitas desde Google (Top 3)' },
    { kind: 'Conversión', value: '+240%', label: 'Cotizaciones calificadas' }
  ],
  'case-vesta': [
    { kind: 'Tráfico orgánico', value: '+310%', label: 'Búsquedas comerciales sin pauta' },
    { kind: 'Conversión', value: '3.8%', label: 'Tasa de compra en tienda' }
  ],
  'case-nomada': [
    { kind: 'Tráfico orgánico', value: '+225%', label: 'Lectores de blog y catálogo' },
    { kind: 'Conversión', value: '+190%', label: 'Suscripciones recurrentes' }
  ],
  'case-nexus': [
    { kind: 'Tráfico orgánico', value: '+195%', label: 'Captación B2B en buscadores' },
    { kind: 'Conversión', value: '44%', label: 'Cierre de onboarding digital' }
  ]
};

const MINI_MARK_SVG = `
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="9" height="9" fill="#FFFFFF"/>
    <path d="M13 2H17.5C20 2 22 4 22 6.5C22 9 20 11 17.5 11H13V2Z" fill="#FFFFFF"/>
    <circle cx="6.5" cy="17.5" r="4.5" fill="#FFFFFF"/>
    <path d="M13 17.5C13 15 15 13 17.5 13C20 13 22 15 22 17.5V22H17.5C15 22 13 20 13 17.5Z" fill="#FF5A1F"/>
  </svg>
`;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function renderHeroAct() {
  return `
    <section class="wx-hero-track" id="wx-hero-track">
      <div class="wx-hero-sticky">
        <canvas class="wx-hero-canvas" id="wx-hero-canvas" aria-hidden="true"></canvas>

        <div class="wx-dev-caption" id="wx-dev-caption" aria-hidden="true">
          <b id="wx-cap-num">01 / 04</b>
          <span id="wx-cap-txt">Sitio Corporativo &amp; Cotizador B2B</span>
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
          <!-- DEVICE 0: CORPORATE B2B WEBSITE + M2 QUOTER -->
          <div class="wx-dev-item wx-dev-desktop" data-hero-dev="0">
            <div class="wx-mon-bezel">
              <div class="wx-mon-bar">
                <div class="wx-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="wx-bar-domain">luminaarquitectos.mx</span>
                <span class="wx-bar-speed">0.7s FCP · 99/100</span>
              </div>
              <div class="wx-mon-screen">
                <div class="wx-site-nav">
                  <span class="wx-site-brand">LÚMINA</span>
                  <div class="wx-site-links">
                    <span>Proyectos</span>
                    <span>Estudio</span>
                    <span>Cotizador</span>
                  </div>
                  <span class="wx-site-pill">Agendar</span>
                </div>
                <div class="wx-corp-body">
                  <div>
                    <div class="wx-corp-tag">ARQUITECTURA B2B</div>
                    <div class="wx-corp-h">Residencias de autor llave en mano.</div>
                    <div class="wx-corp-quoter">
                      <span>320 m² · Travertino</span>
                      <b>$6.4M MXN</b>
                    </div>
                    <div class="wx-corp-foot">
                      <span class="wx-corp-btn">Cotizar en WhatsApp ↗</span>
                      <span class="wx-corp-kpi">+240% Leads</span>
                    </div>
                  </div>
                  <div class="wx-corp-photo">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80" alt="Proyecto arquitectónico Lúmina" loading="eager">
                    <span class="wx-corp-chip">Lighthouse 99/100</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="wx-mon-stand" aria-hidden="true"></div>
            <div class="wx-mon-foot" aria-hidden="true"></div>
          </div>

          <!-- DEVICE 1: 3D HINGED LAPTOP PRO -> E-COMMERCE PDP -->
          <div class="wx-dev-item wx-dev-laptop" data-hero-dev="1" style="--dop:0;">
            <div class="wx-lap-lid">
              <div class="wx-lap-screen">
                <div class="wx-site-nav">
                  <span class="wx-site-brand">VESTA LIVING</span>
                  <div class="wx-site-links">
                    <span>Salas</span>
                    <span>Comedores</span>
                    <span>Envíos MX</span>
                  </div>
                  <span class="wx-site-pill">Carrito (2)</span>
                </div>
                <div class="wx-pdp-grid">
                  <div class="wx-pdp-img">
                    <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80" alt="Sofá Modular Travertino" loading="eager">
                    <span class="wx-pdp-badge">Envío Skydropx 24h</span>
                  </div>
                  <div>
                    <div class="wx-corp-tag">COLECCIÓN D2C</div>
                    <div class="wx-corp-h">Sofá Modular Travertino</div>
                    <div class="wx-pdp-price">$26,500 MXN</div>
                    <div class="wx-pdp-msi">12x $2,208 sin intereses</div>
                    <div class="wx-swatches" aria-hidden="true">
                      <i style="background:#EAE6DF;"></i>
                      <i style="background:#FF5A1F;"></i>
                      <i style="background:#181A20;"></i>
                    </div>
                    <div class="wx-pdp-buy">Agregar al carrito →</div>
                    <div class="wx-pdp-pays">Stripe · SPEI · OXXO · Mercado Pago</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="wx-lap-deck" aria-hidden="true"></div>
          </div>

          <!-- DEVICE 2: TITANIUM TABLET -> WIX STUDIO SELF-MANAGED CMS PANEL -->
          <div class="wx-dev-item wx-dev-tablet" data-hero-dev="2" style="--dop:0;">
            <div class="wx-cms-head">
              <span class="wx-site-brand">NÓMADA · Panel Wix Studio CMS</span>
              <span class="wx-cms-live">● Sin código · En vivo</span>
            </div>
            <div class="wx-cms-kpis">
              <div class="wx-cms-tile">
                <span>Ventas Hoy</span>
                <b>$42,800 (+34%)</b>
              </div>
              <div class="wx-cms-tile">
                <span>Suscriptores</span>
                <b>318 activos</b>
              </div>
              <div class="wx-cms-tile">
                <span>Conversión</span>
                <b>3.8%</b>
              </div>
            </div>
            <div class="wx-cms-rows">
              <div class="wx-cms-row">
                <div class="wx-cms-prod">
                  <img src="/images/ads/ad-nomada.jpg" alt="Blend Sierra" loading="eager">
                  <div>
                    <b>Blend Sierra · Suscripción Mensual</b>
                    <span>$420 MXN · Cobro recurrente Stripe</span>
                  </div>
                </div>
                <span class="wx-cms-status">Publicado ✓</span>
              </div>
              <div class="wx-cms-row">
                <div class="wx-cms-prod">
                  <img src="/images/ads/ad-vesta.jpg" alt="Colección Mesa" loading="eager">
                  <div>
                    <b>Colección Mesa Travertino</b>
                    <span>$4,890 MXN · Guía Skydropx Lista</span>
                  </div>
                </div>
                <span class="wx-cms-status">Publicado ✓</span>
              </div>
            </div>
          </div>

          <!-- DEVICE 3: DUAL TITANIUM IPHONES -> MOBILE STORE + 1-CLIC CHECKOUT -->
          <div class="wx-dev-item wx-dev-phones" data-hero-dev="3" style="--dop:0;">
            <div class="wx-phone wx-phone--left">
              <div class="wx-mob-top">
                <span>VESTA</span>
                <span>Bolsa (1)</span>
              </div>
              <div class="wx-mob-pic">
                <img src="/images/ads/ad-vesta.jpg" alt="Mesa Centro Piedra" loading="eager">
              </div>
              <div class="wx-mob-meta">
                <b>Mesa Centro Piedra</b>
                <span>$18,400 MXN · 12 MSI</span>
              </div>
              <div class="wx-phone-cta">Pagar en 1 clic →</div>
            </div>
            <div class="wx-phone wx-phone--right">
              <div class="wx-co-top">
                ${MINI_MARK_SVG}
                <span class="wx-co-badge">✓ Pago Confirmado</span>
              </div>
              <div>
                <div class="wx-co-amt">$18,400 MXN</div>
                <div class="wx-co-sub">Vesta Living · 12 MSI</div>
              </div>
              <div>
                <div class="wx-co-row"><span>Pasarela</span><b>Stripe / SPEI</b></div>
                <div class="wx-co-row"><span>Envío</span><b>Skydropx #MX-884</b></div>
                <div class="wx-co-row"><span>Notificación</span><b>WhatsApp ✓</b></div>
              </div>
            </div>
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
      title: 'Diseñados para convertir.',
      desc: 'Cada sección guía al clic de cotización o compra.',
      icon: `
        <svg class="wx-prom-svg wx-prom-svg--target" width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
          <circle cx="52" cy="54" r="38" stroke="rgba(13,14,17,0.12)" stroke-width="1.5" stroke-dasharray="4 6"/>
          <circle cx="52" cy="54" r="24" stroke="#0B0C0F" stroke-width="1.8"/>
          <circle class="wx-anim-ring" cx="52" cy="54" r="10" stroke="#FF5A1F" stroke-width="2.2"/>
          <circle cx="52" cy="54" r="4" fill="#FF5A1F"/>
          <g class="wx-anim-cursor">
            <path d="M56 58L82 69L70 73.5L65.5 85L56 58Z" fill="#0B0C0F" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
          </g>
        </svg>
      `
    },
    {
      title: 'Únicos, no plantillas.',
      desc: 'Diseño a medida en Figma y Wix Studio, con tu identidad.',
      icon: `
        <svg class="wx-prom-svg wx-prom-svg--figma" width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
          <rect x="18" y="22" width="76" height="68" rx="10" stroke="#0B0C0F" stroke-width="1.8"/>
          <line x1="18" y1="38" x2="94" y2="38" stroke="rgba(13,14,17,0.14)" stroke-width="1.5"/>
          <path class="wx-anim-bezier" d="M28 74C38 46 74 82 84 50" stroke="#FF5A1F" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="28" cy="74" r="4.5" fill="#FFFFFF" stroke="#0B0C0F" stroke-width="2"/>
          <circle cx="84" cy="50" r="4.5" fill="#FF5A1F"/>
          <rect class="wx-anim-handle" x="15" y="19" width="6" height="6" fill="#FF5A1F"/>
          <rect class="wx-anim-handle" x="91" y="19" width="6" height="6" fill="#FF5A1F"/>
          <rect class="wx-anim-handle" x="15" y="87" width="6" height="6" fill="#FF5A1F"/>
          <rect class="wx-anim-handle" x="91" y="87" width="6" height="6" fill="#FF5A1F"/>
        </svg>
      `
    },
    {
      title: 'Posicionamiento orgánico.',
      desc: 'SEO fuerte desde el día uno para que lleguen prospectos sin pagar anuncios.',
      icon: `
        <svg class="wx-prom-svg wx-prom-svg--seo" width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
          <line x1="16" y1="90" x2="96" y2="90" stroke="rgba(13,14,17,0.14)" stroke-width="1.5"/>
          <rect x="22" y="64" width="12" height="26" rx="4" fill="rgba(13,14,17,0.18)"/>
          <rect x="40" y="50" width="12" height="40" rx="4" fill="rgba(13,14,17,0.36)"/>
          <rect x="58" y="34" width="12" height="56" rx="4" fill="#0B0C0F"/>
          <rect class="wx-anim-bar" x="76" y="18" width="12" height="72" rx="4" fill="#FF5A1F"/>
          <path class="wx-anim-curve" d="M24 54C42 46 56 30 82 14" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/>
          <circle class="wx-anim-beacon" cx="82" cy="14" r="5" fill="#10B981"/>
        </svg>
      `
    }
  ];

  return `
    <section class="wx-promises" id="wx-promises">
      <div class="wx-promises-gallery">
        ${promises
          .map(
            (item, idx) => `
          <article class="wx-promise-col">
            <div class="wx-promise-top">
              <span class="wx-promise-num">0${idx + 1}</span>
              <div class="wx-promise-sculpture">${item.icon}</div>
            </div>
            <div class="wx-promise-copy">
              <h2 class="wx-promise-title">${item.title}</h2>
              <p class="wx-promise-desc">${item.desc}</p>
            </div>
          </article>
        `
          )
          .join('')}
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
                <span>Tráfico orgánico · $0 MXN CPC</span>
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
  if (type.schematic === 'shop') {
    return `
      <div class="wx-tp-nav"><b>VESTA STORE</b><span>Catálogo · Carrito (2)</span></div>
      <div class="wx-tp-body wx-tp-grid">
        <img src="/images/ads/ad-vesta.jpg" alt="Tienda online D2C" loading="eager">
        <div>
          <small class="wx-tp-kicker">E-COMMERCE D2C</small>
          <b>Catálogo vivo con 12 MSI, SPEI y OXXO</b>
          <span class="wx-tp-cta">Comprar en 1 clic →</span>
        </div>
      </div>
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
  return `
    <div class="wx-tp-nav"><b>LÚMINA ESTUDIO</b><span>Servicios · SEO #1</span></div>
    <div class="wx-tp-body wx-tp-grid">
      <div>
        <small class="wx-tp-kicker">SITIO CORPORATIVO</small>
        <b>Arquitectura enfocada en cotizaciones y Google</b>
        <span class="wx-tp-cta">Solicitar cotización →</span>
      </div>
      <img src="/images/heroes/hero-web.jpg" alt="Sitio web corporativo a medida" loading="eager">
    </div>
  `;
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
                      <h3 class="wx-type-title">${type.id}</h3>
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
            <div class="wx-types-window" aria-live="polite">
              <div class="wx-types-chrome">
                <div class="wx-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="wx-types-url" id="wx-types-url">${SITE_TYPES[0].id} · Vista previa</span>
              </div>
              <div class="wx-types-slides">
                ${SITE_TYPES.map(
                  (type, idx) => `
                  <div class="wx-type-preview ${idx === 0 ? 'is-active' : ''}" data-type-preview="${type.id}">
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
                <span class="wx-sec-eyebrow">EXPLORA CADA PIEZA</span>
                <h2 class="wx-anat-h2">Anatomía de un sitio que <span class="wx-accent">convierte y posiciona.</span></h2>
              </div>

              <div class="wx-anat-pills" role="tablist" aria-label="Piezas clave del sitio">
                ${ANATOMY_POINTS.map(
                  (pt, idx) => `
                  <button type="button" class="wx-anat-step ${idx === 0 ? 'is-active' : ''}" data-anat-item="${idx}">
                    0${pt.num}
                  </button>
                `
                ).join('')}
              </div>
            </div>

            <div class="wx-anat-grid">
              <div class="wx-anat-browser">
                <div class="wx-anat-chrome">
                  <div class="wx-anat-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                  <span class="wx-anat-url">https://tuempresa.mx</span>
                  <span class="wx-anat-speed wx-anat-zone" data-anat-zone="2">⚡ 0.7s Carga · 99/100</span>
                </div>

                <div class="wx-anat-canvas">
                  <div class="wx-anat-top-nav">
                    <b>TU MARCA</b>
                    <div><span>Servicios</span><span>Blog SEO</span></div>
                    <i>Cotizar</i>
                  </div>

                  <div class="wx-anat-hero-row">
                    <div class="wx-anat-zone wx-anat-hero-box is-active" data-anat-zone="0">
                      <small>TITULAR CLARO</small>
                      <b>Soluciones reales que convierten hoy.</b>
                      <span class="wx-anat-cta">Solicitar cotización →</span>
                    </div>

                    <div class="wx-anat-zone wx-anat-custom-box" data-anat-zone="1">
                      <img src="/images/heroes/hero-web.jpg" alt="Diseño a medida en Figma" loading="eager">
                      <span>Figma · Diseño 100% único</span>
                    </div>
                  </div>

                  <div class="wx-anat-zone wx-anat-seo-strip" data-anat-zone="3">
                    <span>Títulos H1/H2</span>
                    <span>Páginas por servicio y ciudad</span>
                    <span>Blog SEO</span>
                  </div>

                  <div class="wx-anat-zone wx-anat-contact-dock" data-anat-zone="4">
                    <span class="wx-anat-wa">● WhatsApp 1 clic</span>
                    <span class="wx-anat-frm">Formulario 30 seg</span>
                  </div>

                  <div class="wx-anat-zone wx-anat-mobile-mock" data-anat-zone="5" aria-hidden="true">
                    <div class="wx-anat-notch"></div>
                    <b>TU MARCA</b>
                    <p>Navegación fluida en celular</p>
                    <span>Cotizar ahora</span>
                  </div>
                </div>

                ${ANATOMY_POINTS.map(
                  (pt, idx) => `
                  <button
                    type="button"
                    class="wx-anat-pin ${idx === 0 ? 'is-active' : ''}"
                    data-anat-pin="${idx}"
                    style="left:${pt.x}%;top:${pt.y}%;"
                    aria-label="Punto ${pt.num}: ${pt.title} — ${pt.arrow}"
                  >${pt.num}</button>
                `
                ).join('')}
              </div>

              <div class="wx-anat-focus" aria-live="polite">
                <div class="wx-anat-focus-meta" id="wx-anat-focus-meta">PIEZA 01 / 06</div>
                <div class="wx-anat-big-num" id="wx-anat-big-num">0${first.num}</div>
                <h3 class="wx-anat-big-title" id="wx-anat-live-title">${first.title}</h3>
                <span class="wx-anat-big-arrow" id="wx-anat-big-arrow">→ ${first.arrow}</span>
                <p class="wx-anat-big-desc" id="wx-anat-live-desc">${first.desc}</p>
                <div class="wx-anat-rail" aria-hidden="true"><i id="wx-anat-rail-fill"></i></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProjectVisualBody(p) {
  if (p.id === 'case-nexus') {
    return `
      <div class="wx-proj-canvas">
        <div class="wx-nexus-portal">
          <div class="wx-nx-step">
            <b>1. Expediente KYC Validado</b>
            <span>✓ 100% Online</span>
          </div>
          <div class="wx-nx-step">
            <b>2. Contrato NOM-151 Firmado</b>
            <span>✓ Sello Legal</span>
          </div>
          <div class="wx-nx-step">
            <b>3. Sincronizado en HubSpot CRM</b>
            <span>12 Min Total</span>
          </div>
        </div>
        <div class="wx-proj-ui-nav">
          <span>NEXUS PRIVATE WEALTH · Portal Inversionistas</span>
          <span class="wx-ui-pill-cta">Onboarding 12 min</span>
        </div>
        <div class="wx-proj-mob-frame" aria-hidden="true">
          <div style="height:100%;padding:16px 10px;display:flex;flex-direction:column;justify-content:center;gap:8px;background:#12151E;color:#fff;">
            <span style="font-size:0.55rem;color:#34D399;font-weight:800;">● NOM-151</span>
            <b style="font-size:0.7rem;">Firma Móvil Autorizada</b>
            <div class="wx-proj-mob-pill">Portal Activo</div>
          </div>
        </div>
      </div>
    `;
  }

  const cardOverlay = {
    'case-lumina': {
      tag: 'COTIZADOR M²',
      title: 'Residencial · 350 m²',
      sub: 'Cotizar directo por WhatsApp ↗',
      mobLabel: 'Cotizar Obra'
    },
    'case-vesta': {
      tag: 'SHOWROOM 3D',
      title: 'Travertino · Nogal · Lino',
      sub: '$26,500 MXN · 12 MSI Stripe',
      mobLabel: 'Ver en 3D'
    },
    'case-nomada': {
      tag: 'SUSCRIPCIÓN -15%',
      title: 'Plan Mensual Tueste Vivo',
      sub: 'Cobro automático Stripe · Envío Gratis',
      mobLabel: 'Suscribirme'
    }
  }[p.id] || { tag: 'WEB APP', title: p.client, sub: p.location, mobLabel: 'Abrir' };

  return `
    <div class="wx-proj-canvas">
      <img src="${p.coverImage}" alt="${p.client}" loading="eager">
      <div class="wx-proj-scrim" aria-hidden="true"></div>
      <div class="wx-proj-ui-nav">
        <span>${p.client}</span>
        <span class="wx-ui-pill-cta">${p.metrics?.[0]?.value || '0.7s'}</span>
      </div>
      <div class="wx-proj-ui-card">
        <small>${cardOverlay.tag}</small>
        <b>${cardOverlay.title}</b>
        <span>${cardOverlay.sub}</span>
      </div>
      <div class="wx-proj-mob-frame" aria-hidden="true">
        <img src="${p.gallery?.[0] || p.coverImage}" alt="" loading="lazy">
        <div class="wx-proj-mob-pill">${cardOverlay.mobLabel}</div>
      </div>
    </div>
  `;
}

function renderProjectsAct() {
  const cases = ['case-lumina', 'case-vesta', 'case-nomada', 'case-nexus']
    .map(id => PROJECTS.find(p => p.id === id))
    .filter(Boolean);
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
                    ${String(i + 1).padStart(2, '0')} · ${p.client.split(' ')[0]}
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
                ${(CASE_WEB_KPIS[first?.id] || []).map(m => `
                  <div class="wx-proj-kpi">
                    <small class="wx-proj-kpi-kind">${m.kind}</small>
                    <b>${m.value}</b>
                    <span>${m.label}</span>
                  </div>
                `).join('')}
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
                    <span class="wx-bar-domain">https://${p.website}</span>
                    <span class="wx-bar-speed">99 / 100</span>
                  </div>
                  ${renderProjectVisualBody(p)}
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
      desc: 'Auditamos Core Web Vitals al 99/100, activamos indexación y posicionamiento en Google y lanzamos.',
      subs: [
        '01. Stress-test Core Web Vitals (0.7s FCP)',
        '02. Indexación y posicionamiento en Google',
        '03. Analítica, píxeles CAPI y CDN global'
      ],
      badge: 'INDEXACIÓN & LANZAMIENTO',
      readout: 'Vitals 99/100 · Ventas +240%',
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

function renderIncludesAct() {
  const items = [
    {
      name: 'Hosting',
      desc: 'CDN global 99.9%',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><circle cx="7" cy="7" r="1" fill="#FF5A1F" stroke="none"/><circle cx="7" cy="17" r="1" fill="#10B981" stroke="none"/></svg>`
    },
    {
      name: 'Dominio',
      desc: 'Conexión .com o .mx',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`
    },
    {
      name: 'SSL',
      desc: 'Candado HTTPS activo',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="15.5" r="1.2" fill="#FF5A1F" stroke="none"/></svg>`
    },
    {
      name: 'Correos',
      desc: 'Cuentas corporativas',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`
    },
    {
      name: 'SEO',
      desc: 'Indexación en Google',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 12l2-2 2 1.5 3-3"/></svg>`
    },
    {
      name: 'Blog',
      desc: 'Editorial autogestionable',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>`
    },
    {
      name: 'Capacitación',
      desc: 'Sesión 1 a 1 sin código',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
    },
    {
      name: 'Soporte',
      desc: 'Respaldo directo',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
    }
  ];

  return `
    <section class="wx-includes" id="wx-includes">
      <div class="wx-frame">
        <div class="wx-inc-head">
          <h2 class="wx-sec-h2">Qué <span class="wx-accent">incluye.</span></h2>
          <p class="wx-inc-sub">Todo listo y conectado desde el día uno.</p>
        </div>

        <div class="wx-inc-matrix">
          ${items
            .map(
              (item, idx) => `
            <article class="wx-inc-cell">
              <div class="wx-inc-top">
                <span class="wx-inc-num">0${idx + 1}</span>
                <div class="wx-inc-icon">${item.icon}</div>
              </div>
              <div class="wx-inc-foot">
                <h3 class="wx-inc-title">${item.name}</h3>
                <span class="wx-inc-desc">${item.desc}</span>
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
    const flatY = padT + ph * 0.87;
    ctx.save();
    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, flatY);
    ctx.lineTo(padL + pw, flatY - ph * 0.03);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.font = '600 10px Outfit, sans-serif';
    ctx.fillText('Sitio sin SEO (invisible)', padL + 4, flatY - 8);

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
    const milestones = [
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
      ctx.font = '700 10px Outfit, sans-serif';
      ctx.fillText(m.label, mp[0] - 34, mp[1] - 13);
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
  const urlLabel = document.getElementById('wx-types-url');
  const formPills = Array.from(document.querySelectorAll('[data-form-type-pill]'));
  const hiddenInput = document.getElementById('wx-form-type');
  const waLink = document.getElementById('wx-finale-wa-link');
  const pillGroup = document.getElementById('wx-form-type-pills');
  const nameInput = document.getElementById('wx-form-name');
  if (!formPills.length && !cards.length) return;

  const setSiteType = (typeName, { scrollToForm = false } = {}) => {
    cards.forEach(c => c.classList.toggle('is-selected', c.getAttribute('data-type-card') === typeName));
    previews.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-type-preview') === typeName));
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
    card.addEventListener('click', onActivate);
    card.addEventListener('mouseenter', onActivate);
    registerServiceCleanup(() => {
      card.removeEventListener('click', onActivate);
      card.removeEventListener('mouseenter', onActivate);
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
  const pins = Array.from(document.querySelectorAll('[data-anat-pin]'));
  const zones = Array.from(document.querySelectorAll('[data-anat-zone]'));
  const items = Array.from(document.querySelectorAll('[data-anat-item]'));
  const metaEl = document.getElementById('wx-anat-focus-meta');
  const numEl = document.getElementById('wx-anat-big-num');
  const titleEl = document.getElementById('wx-anat-live-title');
  const arrowEl = document.getElementById('wx-anat-big-arrow');
  const descEl = document.getElementById('wx-anat-live-desc');
  const railFill = document.getElementById('wx-anat-rail-fill');
  if (!pins.length && !items.length) return;

  let activeIdx = -1;
  let raf = null;

  const activate = idx => {
    if (idx === activeIdx) return;
    activeIdx = idx;
    const pt = ANATOMY_POINTS[idx] || ANATOMY_POINTS[0];
    pins.forEach(p => p.classList.toggle('is-active', parseInt(p.getAttribute('data-anat-pin'), 10) === idx));
    zones.forEach(z => z.classList.toggle('is-active', parseInt(z.getAttribute('data-anat-zone'), 10) === idx));
    items.forEach(it => it.classList.toggle('is-active', parseInt(it.getAttribute('data-anat-item'), 10) === idx));
    if (metaEl) metaEl.textContent = `PIEZA 0${pt.num} / 0${ANATOMY_POINTS.length}`;
    if (numEl) numEl.textContent = `0${pt.num}`;
    if (titleEl) titleEl.textContent = pt.title;
    if (arrowEl) arrowEl.textContent = `→ ${pt.arrow}`;
    if (descEl) descEl.textContent = pt.desc;
    if (railFill) railFill.style.width = `${(((idx + 1) / ANATOMY_POINTS.length) * 100).toFixed(1)}%`;
  };

  pins.forEach(pin => {
    const idx = parseInt(pin.getAttribute('data-anat-pin') || '0', 10);
    const fn = () => activate(idx);
    pin.addEventListener('mouseenter', fn);
    pin.addEventListener('focus', fn);
    pin.addEventListener('click', fn);
    registerServiceCleanup(() => {
      pin.removeEventListener('mouseenter', fn);
      pin.removeEventListener('focus', fn);
      pin.removeEventListener('click', fn);
    });
  });

  items.forEach(item => {
    const idx = parseInt(item.getAttribute('data-anat-item') || '0', 10);
    const onHover = () => activate(idx);
    const onClick = () => {
      if (track && window.innerWidth > 960) {
        const top = track.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(1, track.offsetHeight - window.innerHeight);
        window.scrollTo({
          top: Math.max(0, top + (idx / Math.max(1, ANATOMY_POINTS.length - 1)) * span),
          behavior: 'smooth'
        });
      } else {
        activate(idx);
      }
    };
    item.addEventListener('mouseenter', onHover);
    item.addEventListener('click', onClick);
    registerServiceCleanup(() => {
      item.removeEventListener('mouseenter', onHover);
      item.removeEventListener('click', onClick);
    });
  });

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

  const cases = ['case-lumina', 'case-vesta', 'case-nomada', 'case-nexus']
    .map(id => PROJECTS.find(p => p.id === id))
    .filter(Boolean);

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
    if (kpisEl && item) {
      const kpis = CASE_WEB_KPIS[item.id] || [];
      kpisEl.innerHTML = kpis
        .map(
          m => `
        <div class="wx-proj-kpi">
          <small class="wx-proj-kpi-kind">${m.kind}</small>
          <b>${m.value}</b>
          <span>${m.label}</span>
        </div>
      `
        )
        .join('');
    }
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
  ctx.fillText('+240% Ventas', cx + cw - 94, topY + 26);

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

export function initWebLandingEvents() {
  // Always keep interactive canvas & horizontal scroll animations running smoothly
  const reduceMotion = false;

  initHeroCanvas(reduceMotion);
  initHeroMultiDeviceController(reduceMotion);
  initSeoCurveCanvas();
  initSiteTypeSelector();
  initAnatomyController();
  initHorizontalGlideController();
  initProcessSimulationsController();
  initSplitProjectsController();
  initFaqController();
  initFinaleSpotlightAndMagnet(reduceMotion);
  initFinaleFormController();
  initScrollButtons();
}

export function cleanupWebLandingEvents() {
  cleanupServicePage();
}
