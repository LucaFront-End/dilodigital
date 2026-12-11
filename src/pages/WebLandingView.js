// ================================================================
// DILO DIGITAL — DESARROLLO WEB & E-COMMERCE · SEMANTIC UI EDITION
// Scroll-Driven 3D Multi-Device Continuum + Purpose-Built Web UIs
// Brand Tokens: Unbounded + Outfit, #FFFFFF / #F7F7F5, #0B0C0F, #FF5A1F
// ================================================================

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

const ISO_LAYERS = [
  {
    num: '01',
    title: 'Interfaz de Conversión',
    sub: 'Diseño editorial enfocado en guiar al clic de compra.',
    renderFace: () => `
      <div class="wx-slab-head">
        <span>01 // INTERFAZ &amp; UX</span>
        <span style="color:var(--wx-orange);">3.8% CONV.</span>
      </div>
      <div class="wx-slab0-grid">
        <div>
          <div style="font-family:var(--font-display);font-size:0.78rem;font-weight:900;line-height:1.05;color:var(--wx-ink);">Arquitectura B2B</div>
          <div style="margin-top:4px;font-size:0.62rem;color:var(--wx-ink-2);">Propuesta clara + CTA directo</div>
          <span style="display:inline-block;margin-top:8px;padding:4px 9px;border-radius:999px;background:var(--wx-orange);color:#fff;font-size:0.56rem;font-weight:800;">Cotizar ahora →</span>
        </div>
        <img src="/images/heroes/hero-web.jpg" alt="Interfaz editorial" loading="eager">
      </div>
      <div class="wx-slab0-metrics">
        <span>CTA Visible</span>
        <span>0.7s Hero</span>
        <span>UX Mobile</span>
      </div>
    `
  },
  {
    num: '02',
    title: 'Capas 3D & Motion',
    sub: 'Animaciones fluidas a 60fps que elevan tu marca.',
    renderFace: () => `
      <div class="wx-slab-head">
        <span>02 // CURVAS MOTION 60FPS</span>
        <span style="color:var(--wx-mint);">GPU NATIVE</span>
      </div>
      <svg viewBox="0 0 340 100" fill="none" style="width:100%;height:96px;" aria-hidden="true">
        <line x1="16" y1="86" x2="324" y2="86" stroke="rgba(13,14,17,0.1)" stroke-dasharray="4 4"/>
        <line x1="20" y1="86" x2="105" y2="86" stroke="rgba(255,90,31,0.45)" stroke-width="1.5"/>
        <line x1="220" y1="18" x2="316" y2="18" stroke="rgba(255,90,31,0.45)" stroke-width="1.5"/>
        <path d="M 20 86 C 105 86, 115 18, 316 18" stroke="#0D0E11" stroke-width="2.5"/>
        <circle cx="20" cy="86" r="4" fill="#0D0E11"/>
        <circle cx="105" cy="86" r="4.5" fill="#FF5A1F"/>
        <circle cx="220" cy="18" r="4.5" fill="#FF5A1F"/>
        <circle cx="316" cy="18" r="4" fill="#10B981"/>
      </svg>
      <div class="wx-slab1-bars">
        <div class="wx-slab1-bar"><span>Scroll Sticky</span><i style="width:92%;"></i></div>
        <div class="wx-slab1-bar"><span>Parallax 3D</span><i style="width:76%;"></i></div>
        <div class="wx-slab1-bar"><span>Frame Budget</span><i style="width:100%;background:var(--wx-mint);"></i></div>
      </div>
    `
  },
  {
    num: '03',
    title: 'Sistema Modular Figma',
    sub: 'Componentes escalables, grilla suiza y tokens de marca.',
    renderFace: () => `
      <div class="wx-slab-head">
        <span>03 // FIGMA DESIGN SYSTEM</span>
        <span style="color:var(--wx-orange);">12 COL GRID</span>
      </div>
      <div class="wx-slab2-tokens">
        <div class="wx-slab2-type">
          <div style="font-family:var(--font-display);font-size:1.45rem;font-weight:900;line-height:1;">Aa</div>
          <div style="font-size:0.58rem;font-weight:700;color:var(--wx-ink-2);margin-top:4px;">Unbounded + Outfit</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="wx-slab2-swatches">
            <i style="background:#0B0C0F;"></i>
            <i style="background:#FF5A1F;"></i>
            <i style="background:#F7F7F5;"></i>
          </div>
          <div style="font-size:0.58rem;font-weight:700;color:var(--wx-ink-2);">Tokens Desktop · Mobile</div>
        </div>
      </div>
      <div class="wx-slab0-metrics">
        <span>Botón CTA</span>
        <span>Card PDP</span>
        <span>Breakpoints</span>
      </div>
    `
  },
  {
    num: '04',
    title: 'Motor Headless & Pagos MX',
    sub: 'Wix Studio CMS, Vite Edge y cobros automatizados.',
    renderFace: () => `
      <div class="wx-slab-head">
        <span style="color:#FF875C;">04 // WIX HEADLESS + EDGE</span>
        <span style="color:#34D399;">API LIVE</span>
      </div>
      <div class="wx-slab3-nodes">
        <div class="wx-slab3-pill">Wix Studio CMS</div>
        <div class="wx-slab3-pill wx-slab3-pill--orange">API Headless</div>
        <div class="wx-slab3-pill">Vite Edge 0.7s</div>
      </div>
      <svg viewBox="0 0 340 42" fill="none" style="width:100%;height:34px;" aria-hidden="true">
        <path d="M55 4 V20 H285 V4 M170 4 V38 M55 20 V38 M285 20 V38" stroke="rgba(255,90,31,0.55)" stroke-width="1.6"/>
      </svg>
      <div class="wx-slab3-nodes">
        <div class="wx-slab3-pill">Stripe · 12 MSI</div>
        <div class="wx-slab3-pill">SPEI · OXXO</div>
        <div class="wx-slab3-pill">Skydropx · CRM</div>
      </div>
    `
  }
];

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
          <div class="wx-hero-actions">
            <button type="button" class="wx-cta-primary" data-wx-magnetic onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))">
              <span>Cotizar proyecto</span>
              <span aria-hidden="true">↗</span>
            </button>
            <button type="button" class="wx-cta-ghost" data-wx-scroll="wx-manifesto">
              <span>Ver dispositivos</span>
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

function renderManifestoAct() {
  return `
    <section class="wx-manifesto" id="wx-manifesto">
      <div class="wx-mani-sticky">
        <div class="wx-mani-row" data-mani-row="0">
          <span class="wx-ink-word">DISEÑO</span>
          <span class="wx-inline-pill wx-inline-pill--figma" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="4" y="4" width="16" height="16" rx="2"/>
              <circle cx="4" cy="4" r="2" fill="#FF5A1F" stroke="none"/>
              <circle cx="20" cy="4" r="2" fill="#FF5A1F" stroke="none"/>
              <circle cx="4" cy="20" r="2" fill="#FF5A1F" stroke="none"/>
              <circle cx="20" cy="20" r="2" fill="#FF5A1F" stroke="none"/>
            </svg>
            <span>Figma UI</span>
          </span>
          <span class="wx-ink-word">A MEDIDA</span>
        </div>

        <div class="wx-mani-row" data-mani-row="1">
          <span class="wx-ink-word wx-ink-word--orange">CARGA EN</span>
          <span class="wx-inline-pill wx-inline-pill--speed" aria-hidden="true">
            <span>● 99/100</span>
          </span>
          <span class="wx-ink-word wx-ink-word--orange">0.7 SEG</span>
        </div>

        <div class="wx-mani-row" data-mani-row="2">
          <span class="wx-ink-word">CONVERSIÓN</span>
          <span class="wx-inline-pill wx-inline-pill--growth" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
              <polyline points="16 7 22 7 22 13"/>
            </svg>
            <span>+240%</span>
          </span>
          <span class="wx-ink-word">24 / 7</span>
        </div>
      </div>
    </section>
  `;
}

function renderIsometricAct() {
  const first = ISO_LAYERS[0];
  return `
    <section class="wx-iso-section" id="wx-isometric">
      <div class="wx-iso-track" id="wx-iso-track">
        <div class="wx-iso-sticky">
          <div class="wx-frame">
            <div class="wx-iso-grid">
              <div class="wx-iso-stage">
                <svg class="wx-iso-baseplate" viewBox="0 0 500 500" fill="none" aria-hidden="true">
                  <g class="wx-iso-orbit">
                    <circle cx="250" cy="250" r="228" stroke="rgba(13,14,17,0.12)" stroke-width="1" stroke-dasharray="6 10"/>
                    <circle cx="250" cy="250" r="176" stroke="rgba(255,90,31,0.34)" stroke-width="1.2" stroke-dasharray="14 28"/>
                    <circle cx="250" cy="22" r="5" fill="#FF5A1F"/>
                  </g>
                </svg>

                <div class="wx-iso-rig" id="wx-iso-rig">
                  ${ISO_LAYERS.map((layer, idx) => `
                    <div
                      class="wx-iso-slab wx-iso-slab--${idx} ${idx === 0 ? 'is-focus' : ''}"
                      data-iso-slab="${idx}"
                      style="--sz:${(ISO_LAYERS.length - 1 - idx) * 56}px;"
                    >
                      <div class="wx-iso-face">
                        ${layer.renderFace()}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="wx-iso-caption">
                <div class="wx-iso-pills">
                  ${ISO_LAYERS.map((layer, idx) => `
                    <button type="button" class="wx-step-pill ${idx === 0 ? 'is-active' : ''}" data-iso-btn="${idx}">
                      ${layer.num}
                    </button>
                  `).join('')}
                </div>
                <div class="wx-iso-num" id="wx-iso-num">${first.num}</div>
                <h2 class="wx-iso-title" id="wx-iso-title">${first.title}</h2>
                <p class="wx-iso-sub" id="wx-iso-sub">${first.sub}</p>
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
                ${(first?.metrics || []).slice(0, 2).map(m => `
                  <div class="wx-proj-kpi">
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
      tag: '-58% Fricción',
      title: 'Arquitectura & Embudo UX',
      desc: 'Mapeamos el recorrido exacto desde el clic en anuncios hasta el cierre de venta o lead.',
      subs: [
        '01. Auditoría de tráfico Meta & Google',
        '02. Wireframe interactivo de conversión',
        '03. Embudo directo a WhatsApp & Checkout'
      ],
      badge: 'SIMULACIÓN EMBUDO UX',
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
      title: 'Auditoría 99/100 & Lanzamiento',
      desc: 'Auditamos Core Web Vitals al 99/100, verificamos atribución CAPI y desplegamos en CDN global.',
      subs: [
        '01. Stress-test Core Web Vitals (0.7s FCP)',
        '02. Trazabilidad Meta CAPI & Google Tag Server',
        '03. Despliegue Edge CDN & monitoreo ROAS'
      ],
      badge: 'TELEMETRÍA DE LANZAMIENTO',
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
                <button type="button" class="wx-hor-step is-active" data-hor-step="0">01 · Arquitectura UX</button>
                <button type="button" class="wx-hor-step" data-hor-step="1">02 · Diseño Figma &amp; 3D</button>
                <button type="button" class="wx-hor-step" data-hor-step="2">03 · Ingeniería Headless</button>
                <button type="button" class="wx-hor-step" data-hor-step="3">04 · QA &amp; Lanzamiento</button>
              </div>
              <div class="wx-hor-rail-track" aria-hidden="true"><i id="wx-hor-bar-fill"></i></div>
            </div>
          </div>

          <div class="wx-hor-viewport">
            <div class="wx-hor-rail" id="wx-hor-rail">
              ${phases
                .map(
                  (phase, idx) => `
                <article class="wx-hor-card ${phase.dark ? 'wx-hor-card--dark' : ''} ${idx === 0 ? 'is-active' : ''}" data-hor-card="${idx}" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))">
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

function renderResponsiveMorphAct() {
  return `
    <section class="wx-resp" id="wx-responsive">
      <div class="wx-frame">
        <div class="wx-resp-head">
          <h2 class="wx-resp-h2">Fluido en cada <span class="wx-accent">pantalla.</span></h2>
          <div class="wx-vp-switch" role="tablist" aria-label="Selector de pantalla">
            <button type="button" class="wx-vp-btn is-active" data-vp-mode="desktop">Desktop</button>
            <button type="button" class="wx-vp-btn" data-vp-mode="tablet">Tablet</button>
            <button type="button" class="wx-vp-btn" data-vp-mode="mobile">Mobile</button>
          </div>
        </div>

        <div class="wx-morph-stage">
          <div class="wx-morph-device" id="wx-morph-device" data-mode="desktop">
            <div class="wx-morph-top" aria-hidden="true"><div class="wx-morph-notch"></div></div>
            <div class="wx-morph-screen">
              <div class="wx-rf-nav">
                <span class="wx-site-brand">VESTA STUDIO</span>
                <div class="wx-rf-links">
                  <span>Catálogo</span>
                  <span>Showroom 3D</span>
                  <span>Envíos</span>
                </div>
                <span class="wx-rf-bag">Bolsa (2)</span>
              </div>

              <div class="wx-rf-hero">
                <div class="wx-rf-hero-txt">
                  <b>Colección Travertino 2026</b>
                  <span>Comprar ahora →</span>
                </div>
                <div class="wx-rf-hero-img">
                  <img src="/images/ads/ad-vesta.jpg" alt="Vesta Studio Responsive" loading="eager">
                </div>
              </div>

              <div class="wx-rf-grid">
                <div class="wx-rf-item">
                  <b>Sofá Modular</b>
                  <span>$26,500 · 12 MSI</span>
                </div>
                <div class="wx-rf-item">
                  <b>Mesa Piedra</b>
                  <span>$18,400 · SPEI</span>
                </div>
                <div class="wx-rf-item">
                  <b>Lámpara Arco</b>
                  <span>$6,900 · En stock</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="wx-stats-strip" id="wx-stats-strip">
          <div class="wx-stat-item">
            <b data-wx-count="0.7" data-decimals="1" data-suffix="s">0.7s</b>
            <span>Carga instantánea</span>
          </div>
          <div class="wx-stat-item">
            <b data-wx-count="99" data-decimals="0" data-suffix="/100">99/100</b>
            <span>Core Web Vitals</span>
          </div>
          <div class="wx-stat-item">
            <b data-wx-count="60" data-decimals="0" data-suffix="fps">60fps</b>
            <span>Motion nativo</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFinaleAct() {
  const waHref = `https://wa.me/525592441070?text=${encodeURIComponent(
    'Hola Dilo Digital, quiero iniciar un proyecto web Awwwards.'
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

      <div class="wx-finale-inner">
        <h2 class="wx-finale-h2">
          Hagamos tu web<br><span class="wx-accent">inolvidable.</span>
        </h2>

        <div class="wx-finale-actions">
          <button type="button" class="wx-cta-primary" data-wx-magnetic onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))">
            <span>Iniciar proyecto</span>
            <span aria-hidden="true">↗</span>
          </button>
          <a href="${waHref}" target="_blank" rel="noopener" class="wx-cta-ghost wx-cta-ghost--dark" data-wx-magnetic>
            <span>WhatsApp directo</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

export function renderWebLandingView() {
  return `
    <main class="wx-page" data-service-id="web-ecommerce">
      ${renderHeroAct()}
      ${renderManifestoAct()}
      ${renderIsometricAct()}
      ${renderProjectsAct()}
      ${renderHorizontalAct()}
      ${renderResponsiveMorphAct()}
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

function initManifestoInkController() {
  const sec = document.getElementById('wx-manifesto');
  const rows = Array.from(document.querySelectorAll('[data-mani-row]'));
  if (!sec || !rows.length) return;

  const RANGES = [
    [0.04, 0.34],
    [0.32, 0.64],
    [0.60, 0.92]
  ];

  let raf = null;
  const update = () => {
    raf = null;
    if (window.innerWidth <= 960) return;
    const r = sec.getBoundingClientRect();
    const span = Math.max(1, sec.offsetHeight - window.innerHeight);
    const prog = clamp(-r.top / span, 0, 1);

    rows.forEach((row, i) => {
      const [lo, hi] = RANGES[i] || [0, 1];
      const p = clamp((prog - lo) / (hi - lo), 0, 1);
      const pct = `${(p * 100).toFixed(1)}%`;
      row.querySelectorAll('.wx-ink-word').forEach(w => w.style.setProperty('--fill-pct', pct));
      const pill = row.querySelector('.wx-inline-pill');
      if (pill) {
        const wPx = p * 150;
        pill.style.setProperty('--pill-w', `${wPx.toFixed(1)}px`);
        pill.style.setProperty('--pill-op', clamp(p * 2.5, 0, 1).toFixed(3));
      }
    });
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  update();

  registerServiceCleanup(() => {
    window.removeEventListener('scroll', onScroll);
    if (raf) cancelAnimationFrame(raf);
  });
}

function initIsometricPeelController() {
  const track = document.getElementById('wx-iso-track');
  const rig = document.getElementById('wx-iso-rig');
  const numEl = document.getElementById('wx-iso-num');
  const titleEl = document.getElementById('wx-iso-title');
  const subEl = document.getElementById('wx-iso-sub');
  const slabs = Array.from(document.querySelectorAll('[data-iso-slab]'));
  const btns = Array.from(document.querySelectorAll('[data-iso-btn]'));
  if (!track || !slabs.length) return;

  let current = -1;

  const paintMeta = idx => {
    if (idx === current) return;
    current = idx;
    const item = ISO_LAYERS[idx] || ISO_LAYERS[0];
    slabs.forEach((s, i) => s.classList.toggle('is-focus', i === idx));
    btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    if (numEl) numEl.textContent = item.num;
    if (titleEl) titleEl.textContent = item.title;
    if (subEl) subEl.textContent = item.sub;
  };

  const applyPeel = layerFloat => {
    paintMeta(Math.min(slabs.length - 1, Math.round(layerFloat)));

    slabs.forEach((slab, i) => {
      const baseZ = (slabs.length - 1 - i) * 56;
      if (i < layerFloat) {
        const peel = Math.min(1, layerFloat - i);
        slab.style.setProperty('--sx', `${(-peel * 280).toFixed(1)}px`);
        slab.style.setProperty('--sy', `${(-peel * 210).toFixed(1)}px`);
        slab.style.setProperty('--sz', `${(baseZ + peel * 140).toFixed(1)}px`);
        slab.style.setProperty('--sry', `${(-peel * 20).toFixed(2)}deg`);
        slab.style.setProperty('--s-op', Math.max(0.06, 1 - peel * 0.94).toFixed(3));
        slab.style.pointerEvents = peel > 0.5 ? 'none' : 'auto';
      } else {
        slab.style.setProperty('--sx', '0px');
        slab.style.setProperty('--sy', '0px');
        slab.style.setProperty('--sz', `${baseZ}px`);
        slab.style.setProperty('--sry', '0deg');
        slab.style.setProperty('--s-op', '1');
        slab.style.pointerEvents = 'auto';
      }
    });
  };

  const jumpTo = idx => {
    if (window.innerWidth > 960) {
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, track.offsetHeight - window.innerHeight);
      window.scrollTo({ top: Math.max(0, top + (idx / Math.max(1, slabs.length - 1)) * span), behavior: 'smooth' });
    } else {
      applyPeel(idx);
    }
  };

  slabs.forEach((s, i) => {
    const fn = () => jumpTo(i);
    s.addEventListener('click', fn);
    registerServiceCleanup(() => s.removeEventListener('click', fn));
  });

  btns.forEach((b, i) => {
    const fn = () => jumpTo(i);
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

    applyPeel(prog * (slabs.length - 1));
    if (rig) {
      rig.style.setProperty('--iso-rx', `${(46 + prog * 10).toFixed(2)}deg`);
      rig.style.setProperty('--iso-rz', `${(-26 - prog * 18).toFixed(2)}deg`);
    }
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  applyPeel(0);
  update();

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
      kpisEl.innerHTML = (item.metrics || []).slice(0, 2).map(m => `
        <div class="wx-proj-kpi">
          <b>${m.value}</b>
          <span>${m.label}</span>
        </div>
      `).join('');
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
    { name: 'Meta Ads', metric: 'CTR 4.2%' },
    { name: 'Google Ads', metric: 'CPC Opt.' },
    { name: 'TikTok Ads', metric: 'UGC Hook' }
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
  ctx.fillText('ROAS & Tráfico Orgánico', cx + 16, topY + 26);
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

function initResponsiveMorphController(reduceMotion) {
  const sec = document.getElementById('wx-responsive');
  const device = document.getElementById('wx-morph-device');
  const btns = Array.from(document.querySelectorAll('[data-vp-mode]'));
  if (!sec || !device || !btns.length) return;

  const MODES = ['desktop', 'tablet', 'mobile'];
  let modeIdx = 0;
  let userPinned = false;
  let cycleTimer = null;

  const setMode = mode => {
    device.setAttribute('data-mode', mode);
    btns.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-vp-mode') === mode));
  };

  btns.forEach(btn => {
    const fn = () => {
      userPinned = true;
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
      setMode(btn.getAttribute('data-vp-mode'));
    };
    btn.addEventListener('click', fn);
    registerServiceCleanup(() => btn.removeEventListener('click', fn));
  });

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        const vis = entries.some(e => e.isIntersecting);
        if (vis && !userPinned && !cycleTimer) {
          cycleTimer = setInterval(() => {
            modeIdx = (modeIdx + 1) % MODES.length;
            setMode(MODES[modeIdx]);
          }, 3000);
        } else if (!vis && cycleTimer) {
          clearInterval(cycleTimer);
          cycleTimer = null;
        }
      },
      { threshold: 0.2 }
    );
    io.observe(sec);
    registerServiceCleanup(() => io.disconnect());
  }

  registerServiceCleanup(() => {
    if (cycleTimer) clearInterval(cycleTimer);
  });

  const strip = document.getElementById('wx-stats-strip');
  const countEls = Array.from(document.querySelectorAll('[data-wx-count]'));
  if (strip && countEls.length && !reduceMotion && 'IntersectionObserver' in window) {
    let animated = false;
    const countIo = new IntersectionObserver(
      entries => {
        if (animated || !entries.some(e => e.isIntersecting)) return;
        animated = true;
        countIo.disconnect();

        const t0 = performance.now();
        const dur = 950;
        const tick = now => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          countEls.forEach(el => {
            const target = parseFloat(el.getAttribute('data-wx-count'));
            const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            const suffix = el.getAttribute('data-suffix') || '';
            el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
          });
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );
    countIo.observe(strip);
    registerServiceCleanup(() => countIo.disconnect());
  }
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
  initManifestoInkController();
  initIsometricPeelController();
  initSplitProjectsController();
  initHorizontalGlideController();
  initProcessSimulationsController();
  initResponsiveMorphController(reduceMotion);
  initFinaleSpotlightAndMagnet(reduceMotion);
  initScrollButtons();
}

export function cleanupWebLandingEvents() {
  cleanupServicePage();
}
