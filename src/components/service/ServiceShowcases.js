// ================================================================
// DILO DIGITAL — FULL-SCREEN VIDEO HERO & ARCHITECTURAL LIGHT SHOWCASES
// Spacious studio plinths, zero cramped subsections, 2-column ROI vaults
// ================================================================

import {
  registerServiceCleanup,
  animateNumericReadout,
  getServiceWhatsAppUrl
} from './ServiceShared.js';

// ================================================================
// 1. FULL-SCREEN BACKGROUND VIDEO HERO
// ================================================================
const HERO_VIDEOS = {
  branding: 'branding',
  marketing: 'marketing',
  'web-ecommerce': 'web',
  seo: 'seo',
  produccion: 'produccion',
  tecnologia: 'tecnologia'
};

export function renderHeroStage(catId = 'branding') {
  const file = HERO_VIDEOS[catId] || 'branding';
  return `
    <video class="sp-hero-video" id="sp-hero-video"
      src="/video/services/${file}.mp4"
      poster="/video/services/${file}.jpg"
      autoplay muted loop playsinline preload="auto"></video>
  `;
}

export function initHeroStage() {
  const video = document.getElementById('sp-hero-video');
  if (!video) return;

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    video.removeAttribute('autoplay');
    video.pause();
    return;
  }

  video.muted = true;
  const tryPlay = () => {
    const p = video.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };
  tryPlay();

  // Pause when the hero leaves the viewport to save battery/CPU
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) tryPlay();
          else video.pause();
        });
      },
      { threshold: 0.05 }
    );
    io.observe(video);
    registerServiceCleanup(() => io.disconnect());
  }
}

// ================================================================
// 2. SERVICE 01 — BRANDING ARCHITECTURAL BENTO SPECIMEN BOARD
// ================================================================
const BRAND_ARCHETYPES = [
  {
    key: 'lujo',
    num: '01',
    tag: 'Arquetipo 01 · Joyería & Lujo',
    title: 'Lujo Editorial',
    desc: 'Contraste cálido, retícula suiza y hot-stamping oro.',
    word: 'AURORA',
    sub: 'FINE JEWELRY · POLANCO',
    accent: '#F59E0B',
    canvasBg: '#14171C',
    emblemSvg: '<polygon points="44,8 78,44 44,80 10,44" stroke="#F59E0B" stroke-width="2.5" fill="rgba(245,158,11,0.14)"/><circle cx="44" cy="44" r="13" stroke="#FFFFFF" stroke-width="1.8" fill="none"/>',
    swatches: [
      { hex: '#111317', name: 'Obsidiana' },
      { hex: '#D97706', name: 'Oro Mate' },
      { hex: '#F5EFE6', name: 'Marfil' },
      { hex: '#78716C', name: 'Piedra' }
    ],
    impi: 'Clase NIZA 14 · Joyería & Metales',
    typeNote: 'Manuka Display + Plus Jakarta Sans'
  },
  {
    key: 'tech',
    num: '02',
    tag: 'Arquetipo 02 · SaaS & Fintech',
    title: 'Tech Minimal',
    desc: 'Geometría limpia, contraste eléctrico y UI-first.',
    word: 'KINETIX',
    sub: 'CLOUD INFRASTRUCTURE · MX',
    accent: '#60A5FA',
    canvasBg: '#0F172A',
    emblemSvg: '<path d="M14 68 L38 20 L52 46 L74 20" stroke="#3B82F6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="10" y="63" width="8" height="8" rx="2" fill="#60A5FA"/><rect x="70" y="16" width="8" height="8" rx="2" fill="#FF5A1F"/>',
    swatches: [
      { hex: '#0F172A', name: 'Carbon' },
      { hex: '#2563EB', name: 'Cobalt' },
      { hex: '#FF5A1F', name: 'Signal' },
      { hex: '#E2E8F0', name: 'Titanium' }
    ],
    impi: 'Clase NIZA 42 · Software & Tecnología',
    typeNote: 'Geometric Sans · Tabular Numerals'
  },
  {
    key: 'craft',
    num: '03',
    tag: 'Arquetipo 03 · Consumo & Retail',
    title: 'Consumo Craft',
    desc: 'Empaque táctil, tono cercano y carácter coleccionable.',
    word: 'NÓMADA',
    sub: 'SPECIALTY ROASTERS · CDMX',
    accent: '#FF5A1F',
    canvasBg: '#231F1E',
    emblemSvg: '<path d="M14 62 C30 16, 58 72, 74 24" stroke="#FF5A1F" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="14" cy="62" r="5" fill="#FF5A1F"/><circle cx="74" cy="24" r="5" fill="#FAF5EE"/>',
    swatches: [
      { hex: '#292524', name: 'Tostado' },
      { hex: '#FF5A1F', name: 'Terracota' },
      { hex: '#FAF5EE', name: 'Kraft Cream' },
      { hex: '#059669', name: 'Origen' }
    ],
    impi: 'Clase NIZA 30 · Café & Alimentos',
    typeNote: 'Condensed Editorial + Mono Stamps'
  }
];

export function renderBrandingShowcase() {
  const first = BRAND_ARCHETYPES[0];
  return `
    <section class="sp-studio-band" id="sp-showcase-main">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Dirección de arte viva</span>
        <h2 class="sp-sec-title" data-sp-rv>Prueba cómo respira una marca <em>bien construida.</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Selecciona un arquetipo para explorar cómo definimos territorio visual, paleta Pantone/HEX, tipografía y clasificación legal IMPI.</p>

        <div class="sp-arch-plinth" id="sp-brand-playground">
          <div class="sp-inspector-bar">
            <div class="sp-inspector-tags">
              <span class="sp-spec-pill"><i class="sp-live-dot"></i> Laboratorio de Identidad Dilo</span>
              <span class="sp-spec-pill">φ Retícula Constructiva</span>
              <span class="sp-spec-pill"><b>IMPI ®</b> 45 Clases NIZA</span>
            </div>
            <span style="font-size:0.72rem;font-weight:800;color:#64748B;">Haz clic en un arquetipo para transformar el sistema</span>
          </div>

          <div class="sp-brand-grid" style="margin-top:0;">
            <div style="display:flex;flex-direction:column;gap:14px;">
              ${BRAND_ARCHETYPES.map((a, idx) => `
                <button type="button" class="sp-arch-btn ${idx === 0 ? 'is-active' : ''}" data-arch-idx="${idx}">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span style="font-size:0.7rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#FF5A1F;">${a.tag}</span>
                    <div style="display:flex;gap:4px;">
                      ${a.swatches.map(s => `<i style="width:10px;height:10px;border-radius:50%;background:${s.hex};border:1px solid rgba(0,0,0,0.15);display:inline-block;"></i>`).join('')}
                    </div>
                  </div>
                  <div style="font-family:var(--font-display);font-size:1.65rem;font-weight:900;text-transform:uppercase;color:#111317;">${a.title}</div>
                  <div style="font-size:0.84rem;color:#4B5262;margin-top:4px;line-height:1.45;">${a.desc}</div>
                </button>
              `).join('')}
            </div>

            <div class="sp-brand-bento">
              <!-- Top Dossier Bar -->
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <span style="font-size:0.7rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;padding:6px 13px;border-radius:999px;background:#FFF5EE;color:#FF5A1F;border:1px solid rgba(255,90,31,0.24);" id="sp-spec-impi">${first.impi}</span>
                <span style="font-size:0.74rem;color:#059669;font-weight:800;background:#ECFDF5;padding:5px 11px;border-radius:999px;">✓ Dictamen Fonético Incluido</span>
              </div>

              <!-- Dark Architectural Brand Monogram & Logotype Stage -->
              <div class="sp-brand-hero-tile" id="sp-spec-canvas" style="background-color:${first.canvasBg};">
                <div>
                  <div style="font-size:0.65rem;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.52);margin-bottom:6px;">Logotipo &amp; Construcción Maestra</div>
                  <div class="sp-specimen-word" id="sp-spec-word" style="color:${first.accent};">${first.word}</div>
                  <div style="font-size:0.74rem;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.72);margin-top:8px;" id="sp-spec-sub">${first.sub}</div>
                </div>
                <svg viewBox="0 0 88 88" width="84" height="84" style="flex-shrink:0;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.14);border-radius:18px;padding:8px;" id="sp-spec-emblem">
                  ${first.emblemSvg}
                </svg>
              </div>

              <!-- Typography + Deliverables Mini Bento Split -->
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div style="padding:14px 16px;border-radius:16px;background:#F8FAFC;border:1px solid rgba(17,24,39,0.08);display:flex;align-items:center;gap:14px;">
                  <span style="font-family:var(--font-display);font-size:2.4rem;font-weight:900;line-height:0.85;color:#111317;">Aa</span>
                  <div>
                    <div style="font-size:0.66rem;font-weight:800;text-transform:uppercase;letter-spacing:0.12em;color:#7A8292;">Sistema Tipográfico</div>
                    <div style="font-size:0.8rem;font-weight:700;color:#111317;margin-top:2px;" id="sp-spec-type">${first.typeNote}</div>
                  </div>
                </div>
                <div style="padding:14px 16px;border-radius:16px;background:#F8FAFC;border:1px solid rgba(17,24,39,0.08);">
                  <div style="font-size:0.66rem;font-weight:800;text-transform:uppercase;letter-spacing:0.12em;color:#7A8292;">Master Kit Entregable</div>
                  <div style="font-size:0.8rem;font-weight:700;color:#111317;margin-top:3px;">AI · SVG · Figma · Manual 40+ págs</div>
                </div>
              </div>

              <!-- Tall Pantone-Style Color Swatch Cards -->
              <div>
                <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#7A8292;margin-bottom:10px;">Especificación Cromática Oficial (Pantone / HEX)</div>
                <div class="sp-pantone-grid" id="sp-spec-swatches">
                  ${first.swatches.map(s => `
                    <div class="sp-pantone-card">
                      <div class="sp-pantone-swatch" style="background:${s.hex};"></div>
                      <div class="sp-pantone-meta">
                        <span class="sp-pantone-name">${s.name}</span>
                        <span class="sp-pantone-hex">${s.hex}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initBrandingShowcase() {
  const btns = Array.from(document.querySelectorAll('#sp-brand-playground .sp-arch-btn'));
  const wordEl = document.getElementById('sp-spec-word');
  if (!btns.length || !wordEl) return;

  btns.forEach(btn => {
    const handler = () => {
      const idx = Number(btn.getAttribute('data-arch-idx')) || 0;
      const a = BRAND_ARCHETYPES[idx] || BRAND_ARCHETYPES[0];
      btns.forEach(b => b.classList.toggle('is-active', b === btn));
      wordEl.textContent = a.word;
      wordEl.style.color = a.accent;
      const canvasEl = document.getElementById('sp-spec-canvas');
      if (canvasEl) canvasEl.style.backgroundColor = a.canvasBg;
      const emblemEl = document.getElementById('sp-spec-emblem');
      if (emblemEl) emblemEl.innerHTML = a.emblemSvg;
      document.getElementById('sp-spec-sub').textContent = a.sub;
      document.getElementById('sp-spec-impi').textContent = a.impi;
      document.getElementById('sp-spec-type').textContent = a.typeNote;
      document.getElementById('sp-spec-swatches').innerHTML = a.swatches
        .map(s => `
          <div class="sp-pantone-card">
            <div class="sp-pantone-swatch" style="background:${s.hex};"></div>
            <div class="sp-pantone-meta">
              <span class="sp-pantone-name">${s.name}</span>
              <span class="sp-pantone-hex">${s.hex}</span>
            </div>
          </div>
        `)
        .join('');
    };
    btn.addEventListener('click', handler);
    registerServiceCleanup(() => btn.removeEventListener('click', handler));
  });
}

// ================================================================
// 3. SERVICE 02 — FULL-BLEED AD PHONE + TELEMETRY + DIAGNOSTIC QUIZ
// ================================================================
const MKT_QUESTIONS = [
  {
    pillar: 'Estructura de Compra',
    q: '¿Cómo lanzas tus campañas hoy en Meta o Google?',
    opts: [
      { key: 'A', label: 'Botón "Promocionar publicación"', sub: 'Solo optimiza alcance e interacciones sin evento de venta.', pts: 5 },
      { key: 'B', label: 'Administrador de anuncios básico', sub: 'Segmentación manual sin API de conversiones (CAPI).', pts: 12 },
      { key: 'C', label: 'Campañas por embudo con CAPI', sub: 'Atribución server-side conectada a cierres y margen real.', pts: 20 }
    ]
  },
  {
    pillar: 'Atribución Financiera',
    q: '¿Sabes exactamente cuánto te cuesta cada venta cerrada?',
    opts: [
      { key: 'A', label: 'No, solo veo likes o mensajes', sub: 'Sin distinción entre curiosos y compradores reales.', pts: 5 },
      { key: 'B', label: 'Tengo un aproximado mensual', sub: 'Cálculo global sin atribución por anuncio o hook.', pts: 12 },
      { key: 'C', label: 'Sí, medido diario por anuncio', sub: 'Dashboard ROAS, CPA y ticket promedio actualizado.', pts: 20 }
    ]
  },
  {
    pillar: 'Cadencia Creativa',
    q: '¿Cuántos creativos nuevos pruebas al mes?',
    opts: [
      { key: 'A', label: '1 o 2 diseños hasta que se queman', sub: 'Saturación rápida de frecuencia y subida del CPC.', pts: 5 },
      { key: 'B', label: 'De 3 a 5 variantes al mes', sub: 'Cambios visuales aislados sin testing estructurado de hooks.', pts: 12 },
      { key: 'C', label: 'Testing semanal de hooks y UGC', sub: 'Iteración constante de los primeros 3 segundos que retienen.', pts: 20 }
    ]
  },
  {
    pillar: 'Arquitectura de Destino',
    q: '¿Dónde aterrizan las personas que dan clic?',
    opts: [
      { key: 'A', label: 'Directo al home genérico o DM manual', sub: 'Fricción alta: más del 65% abandona antes de cotizar.', pts: 6 },
      { key: 'B', label: 'WhatsApp sin respuestas automáticas', sub: 'Leads enfriándose si tu equipo tarda más de 10 minutos.', pts: 12 },
      { key: 'C', label: 'Landing rápida o flujo WhatsApp CRM', sub: 'Captura en 0.8s o calificación automática en 4 segundos.', pts: 20 }
    ]
  },
  {
    pillar: 'Sistema de Retención',
    q: '¿Tienes remarketing para quien no compró hoy?',
    opts: [
      { key: 'A', label: 'No, si no compra a la primera se pierde', sub: 'Desperdicio del 80% del tráfico de consideración.', pts: 4 },
      { key: 'B', label: 'Solo un anuncio general de recuerdo', sub: 'Impacta igual a quien vio el video que a quien abandonó carrito.', pts: 12 },
      { key: 'C', label: 'Sí, secuencias por objeción y carrito', sub: 'Prueba social, garantía y oferta dinámica por etapa.', pts: 20 }
    ]
  }
];

const AD_CREATIVES = [
  {
    avatar: 'FF',
    brand: 'FitFuel MX',
    platform: 'Meta Reels Ad',
    hook: 'HOOK 0–3s: "¿Entrenas fuerte y sigues sin energía?"',
    metric: 'ROAS 5.4x · CPA -38%',
    roasVal: '5.4x',
    ticket: '+$2,490 MXN',
    cta: 'Comprar Kit Hydration →',
    likes: '4.8K',
    comments: '312',
    img: '/images/ads/ad-fitfuel.jpg',
    caption: 'Hook UGC + oferta de recompra conectada a WhatsApp API. Facturación +$1.8M/mes.'
  },
  {
    avatar: 'VL',
    brand: 'Vesta Living',
    platform: 'Meta + Google Catalog',
    hook: 'HOOK 0–3s: "Tu sala en travertino natural mexicano."',
    metric: 'Conversión 3.8% · +210% Ventas',
    roasVal: '4.9x',
    ticket: '+$28,900 MXN',
    cta: 'Cotizar colección →',
    likes: '7.2K',
    comments: '489',
    img: '/images/ads/ad-vesta.jpg',
    caption: 'Catálogo dinámico + retargeting 3D para tickets arriba de $25,000 MXN.'
  },
  {
    avatar: 'NC',
    brand: 'Nómada Coffee',
    platform: 'TikTok Spark Ad',
    hook: 'HOOK 0–3s: "Tueste de origen directo a tu puerta."',
    metric: 'CTR 4.2% · Suscripción Mensual',
    roasVal: '4.6x',
    ticket: '+$890 MXN',
    cta: 'Probar suscripción →',
    likes: '6.1K',
    comments: '274',
    img: '/images/ads/ad-nomada.jpg',
    caption: 'Unboxing sensorial de 15s optimizado para retención y compra recurrente.'
  }
];

export function renderMarketingShowcase() {
  const first = AD_CREATIVES[0];
  return `
    <section class="sp-studio-band" id="sp-showcase-main">
      <div class="sp-wrap">
        <div class="sp-arch-plinth" style="margin-top:0;">
          <div class="sp-sticky-split">
            <div class="sp-sticky-col">
              <div class="sp-ad-stage-wrap" id="sp-ad-stage-wrap">
                <div class="sp-ad-ambient" aria-hidden="true"></div>

                <!-- Floating CAPI Telemetry Top-Right -->
                <div class="sp-ad-float sp-ad-float--top">
                  <div style="display:flex;align-items:center;gap:6px;font-size:0.65rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#059669;">
                    <i class="sp-live-dot"></i>
                    <span>CAPI Compra Atribuida</span>
                  </div>
                  <div id="sp-ad-ticket" style="font-family:var(--font-display);font-size:1.55rem;font-weight:900;color:#111317;line-height:0.95;margin-top:3px;">${first.ticket}</div>
                </div>

                <!-- Floating ROAS Sparkline Bottom-Left -->
                <div class="sp-ad-float sp-ad-float--bot">
                  <div style="font-size:0.62rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#7A8292;">ROAS en Cuenta</div>
                  <div style="display:flex;align-items:baseline;gap:8px;margin-top:2px;">
                    <b id="sp-ad-roas" style="font-family:var(--font-display);font-size:1.75rem;font-weight:900;color:#059669;line-height:0.9;">${first.roasVal}</b>
                    <span style="font-size:0.68rem;font-weight:800;color:#059669;">CPA -38% ↓</span>
                  </div>
                </div>

                <div class="sp-phone" aria-label="Simulador de anuncio vertical en móvil">
                  <div class="sp-phone-screen">
                    <div class="sp-ad-full">
                      <img id="sp-ad-img" class="sp-ad-bg-img is-zooming" src="${first.img}" alt="${first.brand}">
                      <div class="sp-ad-top-grad" aria-hidden="true"></div>

                      <div class="sp-ad-stories" id="sp-ad-stories">
                        <div class="sp-ad-story-seg is-current"><span></span></div>
                        <div class="sp-ad-story-seg"><span></span></div>
                        <div class="sp-ad-story-seg"><span></span></div>
                      </div>

                      <div class="sp-ad-top-bar">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span class="sp-ad-avatar" id="sp-ad-avatar">${first.avatar}</span>
                          <div>
                            <div style="font-size:0.78rem;font-weight:800;color:#FFFFFF;line-height:1.1;" id="sp-ad-brand">${first.brand}</div>
                            <div style="font-size:0.62rem;color:rgba(255,255,255,0.82);font-weight:600;" id="sp-ad-platform">${first.platform} · Patrocinado</div>
                          </div>
                        </div>
                        <span style="padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.18);backdrop-filter:blur(6px);font-size:0.62rem;font-weight:800;">EN VIVO</span>
                      </div>

                      <div class="sp-ad-hook-pill" id="sp-ad-hook">${first.hook}</div>

                      <div class="sp-ad-rail" aria-hidden="true">
                        <div class="sp-ad-rail-btn">
                          <span class="sp-ad-rail-ico">♥</span>
                          <span id="sp-ad-likes">${first.likes}</span>
                        </div>
                        <div class="sp-ad-rail-btn">
                          <span class="sp-ad-rail-ico">💬</span>
                          <span id="sp-ad-comments">${first.comments}</span>
                        </div>
                        <div class="sp-ad-rail-btn">
                          <span class="sp-ad-rail-ico">↗</span>
                          <span>Enviar</span>
                        </div>
                      </div>

                      <div class="sp-ad-bottom-dock">
                        <span id="sp-ad-metric" style="display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.96);color:#059669;font-size:0.68rem;font-weight:800;margin-bottom:7px;">${first.metric}</span>
                        <div id="sp-ad-caption" style="font-size:0.75rem;color:rgba(255,255,255,0.94);line-height:1.38;">${first.caption}</div>
                        <div class="sp-ad-cta-btn">
                          <span id="sp-ad-cta">${first.cta}</span>
                          <span>★ 4.9</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="sp-chip-row" style="justify-content:center;margin-top:16px;" id="sp-ad-chips">
                ${AD_CREATIVES.map((ad, idx) => `
                  <button type="button" class="sp-chip-btn ${idx === 0 ? 'is-active' : ''}" data-ad-idx="${idx}">${ad.brand}</button>
                `).join('')}
              </div>
            </div>

            <div>
              <span class="sp-eyebrow" data-sp-rv>Calificador de publicidad</span>
              <h2 class="sp-sec-title" data-sp-rv>
                <span class="sp-head-red">¿Tu pauta te quita</span>
                <span class="sp-head-green">o te regresa dinero?</span>
              </h2>
              <p class="sp-sec-lead" data-sp-rv>5 preguntas rápidas, sin escribir nada. Evaluamos qué tan rentable es tu sistema actual de adquisición.</p>

              <div class="sp-studio-card" id="sp-mkt-quiz" style="margin-top:26px;">
                <div class="sp-qz-top">
                  <div class="sp-qz-steps" id="sp-qz-dots">
                    ${MKT_QUESTIONS.map((_, k) => `<span class="sp-qz-step-dot ${k === 0 ? 'is-current' : ''}">0${k + 1}</span>`).join('')}
                  </div>
                  <span style="font-size:0.7rem;font-weight:800;color:#059669;background:#ECFDF5;padding:4px 10px;border-radius:999px;">⏱ 25 seg &middot; Diagnóstico CAPI</span>
                </div>
                <div class="sp-qz-bar"><span id="sp-qz-bar"></span></div>
                <div id="sp-qz-stage"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderMarketingCalculator() {
  return `
    <section class="sp-studio-band" id="sp-calc-section" style="background:#FFFFFF;">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Proyector de retorno</span>
        <h2 class="sp-sec-title" data-sp-rv>Cuánto más podría facturar <em>tu pauta cada mes.</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Ajusta tu presupuesto mensual y compara tu ROAS actual contra el promedio real de nuestras cuentas optimizadas.</p>

        <div class="sp-calc-card" data-sp-rv>
          <div class="sp-calc-sliders">
            <label class="sp-cs">
              <span class="sp-cs-top">Presupuesto mensual en anuncios <b id="sp-mkt-bud-v">$25,000</b></span>
              <input type="range" id="sp-mkt-bud" min="5000" max="250000" step="2500" value="25000">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">Tu ROAS actual estimado <b id="sp-mkt-cur-v">1.8x</b></span>
              <input type="range" id="sp-mkt-cur" min="0.8" max="5" step="0.1" value="1.8">
            </label>
            <label class="sp-cs sp-cs-rec">
              <span class="sp-cs-top">ROAS objetivo con sistema Dilo <b id="sp-mkt-opt-v">4.8x</b></span>
              <input type="range" id="sp-mkt-opt" min="2" max="8" step="0.1" value="4.8">
              <span class="sp-cs-note">★ Recomendado · promedio real Dilo en Meta &amp; Google Ads</span>
            </label>
          </div>

          <div class="sp-calc-vault">
            <div class="sp-calc-out">
              <span class="sp-calc-lbl">Facturación mensual adicional potencial</span>
              <div class="sp-calc-num" id="sp-mkt-out">$0</div>
              <div class="sp-calc-break" id="sp-mkt-break">—</div>
            </div>
            <div class="sp-calc-cta">
              <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
                <span class="sp-spark"></span>
                <span>Escalar mi pauta →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initMarketingShowcase() {
  const stage = document.getElementById('sp-qz-stage');
  const bar = document.getElementById('sp-qz-bar');
  const dots = Array.from(document.querySelectorAll('#sp-qz-dots .sp-qz-step-dot'));
  if (stage && bar) {
    let step = 0;
    const historyPts = [];

    const renderStep = () => {
      dots.forEach((d, k) => {
        d.classList.toggle('is-done', k < step);
        d.classList.toggle('is-current', k === step);
      });

      if (step >= MKT_QUESTIONS.length) {
        const score = historyPts.reduce((acc, v) => acc + v, 0);
        bar.style.width = '100%';
        const verdict =
          score >= 80
            ? 'Tu base es sólida: estás listo para escalar presupuesto y testing creativo.'
            : score >= 50
            ? 'Tienes demanda, pero pierdes margen por falta de tracking o remarketing.'
            : 'Estás pagando tráfico frío sin embudo. Corregir esto puede duplicar tu retorno.';
        const dashOffset = 283 - (283 * Math.min(100, score)) / 100;
        const waHref = getServiceWhatsAppUrl(`Diagnóstico de Pauta (${score}/100)`, 'Marketing Digital');
        stage.innerHTML = `
          <div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;">
            <div class="sp-qz-score-ring" style="position:relative;width:116px;height:116px;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;">
              <svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);">
                <circle cx="50" cy="50" r="45" fill="#ECFDF5" stroke="#D1FAE5" stroke-width="6"/>
                <circle cx="50" cy="50" r="45" fill="none" stroke="#059669" stroke-width="6" stroke-linecap="round" stroke-dasharray="283" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
              </svg>
              <b style="position:relative;font-family:var(--font-display);font-size:2.4rem;line-height:0.9;color:#111317;">${score}</b>
              <span style="position:relative;font-size:0.66rem;font-weight:800;color:#059669;">/ 100 PTS</span>
            </div>
            <div style="flex:1;min-width:220px;">
              <div style="font-size:0.7rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#059669;margin-bottom:6px;">Resultado de tu pauta</div>
              <h3 style="font-size:1.45rem;text-transform:uppercase;margin-bottom:14px;">${verdict}</h3>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="${waHref}" target="_blank" rel="noopener" class="sp-btn-prism-light">
                  <span class="sp-spark"></span>
                  <span>Auditar cuenta por WhatsApp →</span>
                </a>
                <button type="button" class="sp-btn-glass-light" id="sp-qz-reset">Repetir</button>
              </div>
            </div>
          </div>
        `;
        document.getElementById('sp-qz-reset')?.addEventListener('click', () => {
          step = 0;
          historyPts.length = 0;
          renderStep();
        });
        return;
      }

      const current = MKT_QUESTIONS[step];
      bar.style.width = `${Math.round((step / MKT_QUESTIONS.length) * 100)}%`;
      stage.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#059669;">${current.pillar}</span>
          <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#7A8292;">0${step + 1} / 0${MKT_QUESTIONS.length}</span>
        </div>
        <h3 style="font-size:1.55rem;text-transform:uppercase;margin-bottom:16px;">${current.q}</h3>
        <div style="display:grid;grid-template-columns:1fr;gap:10px;">
          ${current.opts.map(opt => `
            <button type="button" class="sp-qz-opt" data-pts="${opt.pts}">
              <span class="sp-qz-letter">${opt.key}</span>
              <span class="sp-qz-opt-body">
                <span class="sp-qz-opt-title">${opt.label}</span>
                <span class="sp-qz-opt-sub">${opt.sub}</span>
              </span>
              <span class="sp-qz-opt-arrow">→</span>
            </button>
          `).join('')}
        </div>
        <div class="sp-qz-foot">
          <span>● Evaluando: CAPI · Testing UGC · Embudo</span>
          ${step > 0 ? '<button type="button" id="sp-qz-prev" style="font-weight:800;color:#111317;cursor:pointer;">← Anterior</button>' : '<span>Selecciona una opción para avanzar</span>'}
        </div>
      `;
      stage.querySelectorAll('.sp-qz-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          historyPts.push(Number(btn.getAttribute('data-pts')) || 0);
          step += 1;
          renderStep();
        });
      });
      document.getElementById('sp-qz-prev')?.addEventListener('click', () => {
        if (step > 0) {
          historyPts.pop();
          step -= 1;
          renderStep();
        }
      });
    };
    renderStep();
  }

  const chips = Array.from(document.querySelectorAll('#sp-ad-chips .sp-chip-btn'));
  const storySegs = Array.from(document.querySelectorAll('#sp-ad-stories .sp-ad-story-seg'));
  const imgEl = document.getElementById('sp-ad-img');
  const stageWrap = document.getElementById('sp-ad-stage-wrap');
  if (chips.length && imgEl) {
    let idx = 0;
    let paused = false;

    const paintAd = n => {
      idx = n % AD_CREATIVES.length;
      const item = AD_CREATIVES[idx];
      imgEl.classList.remove('is-zooming');
      imgEl.src = item.img;
      void imgEl.offsetWidth;
      imgEl.classList.add('is-zooming');

      document.getElementById('sp-ad-avatar').textContent = item.avatar;
      document.getElementById('sp-ad-brand').textContent = item.brand;
      document.getElementById('sp-ad-platform').textContent = `${item.platform} · Patrocinado`;
      document.getElementById('sp-ad-hook').textContent = item.hook;
      document.getElementById('sp-ad-metric').textContent = item.metric;
      document.getElementById('sp-ad-caption').textContent = item.caption;
      document.getElementById('sp-ad-cta').textContent = item.cta;
      document.getElementById('sp-ad-likes').textContent = item.likes;
      document.getElementById('sp-ad-comments').textContent = item.comments;
      document.getElementById('sp-ad-ticket').textContent = item.ticket;
      document.getElementById('sp-ad-roas').textContent = item.roasVal;

      chips.forEach((c, k) => c.classList.toggle('is-active', k === idx));
      storySegs.forEach((seg, k) => {
        seg.classList.toggle('is-done', k < idx);
        seg.classList.toggle('is-current', k === idx);
      });
    };

    const timer = setInterval(() => {
      if (!paused) paintAd(idx + 1);
    }, 5500);

    const onEnter = () => { paused = true; };
    const onLeave = () => { paused = false; };
    stageWrap?.addEventListener('mouseenter', onEnter, { passive: true });
    stageWrap?.addEventListener('mouseleave', onLeave, { passive: true });

    chips.forEach((c, k) => {
      const handler = () => paintAd(k);
      c.addEventListener('click', handler);
      registerServiceCleanup(() => c.removeEventListener('click', handler));
    });
    registerServiceCleanup(() => {
      clearInterval(timer);
      stageWrap?.removeEventListener('mouseenter', onEnter);
      stageWrap?.removeEventListener('mouseleave', onLeave);
    });
  }

  const bud = document.getElementById('sp-mkt-bud');
  const cur = document.getElementById('sp-mkt-cur');
  const opt = document.getElementById('sp-mkt-opt');
  const out = document.getElementById('sp-mkt-out');
  const brk = document.getElementById('sp-mkt-break');
  if (bud && cur && opt && out) {
    const state = { val: 0, raf: null };
    const money = n => `$${Math.round(n).toLocaleString('es-MX')}`;
    const update = () => {
      const b = +bud.value, r1 = +cur.value, r2 = +opt.value;
      document.getElementById('sp-mkt-bud-v').textContent = money(b);
      document.getElementById('sp-mkt-cur-v').textContent = `${r1.toFixed(1)}x`;
      document.getElementById('sp-mkt-opt-v').textContent = `${r2.toFixed(1)}x`;
      const diff = Math.max(0, b * r2 - b * r1);
      brk.textContent = `De ${money(b * r1)} a ${money(b * r2)} MXN mensuales en ventas atribuidas`;
      animateNumericReadout(out, state.val, diff, v => `+${money(v)}`, state);
    };
    [bud, cur, opt].forEach(el => {
      el.addEventListener('input', update);
      registerServiceCleanup(() => el.removeEventListener('input', update));
    });
    update();
  }
}

// ================================================================
// 4. SERVICE 03 — SEPARATED 3D TIER STAGE & DEVICE PLINTH + CALC
// ================================================================
const WEB_TIERS = [
  {
    name: 'Sitio Corporativo Presencia',
    ghost: 'PRESENCIA',
    badge: 'Nivel 01 · Marca & Captación',
    glow: '37, 99, 235',
    url: 'https://luminaarquitectos.mx',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    desc: 'Para despachos y empresas B2B que necesitan posicionarse en Google, cargar en 0.7s y cotizar directo en WhatsApp.',
    specs: ['⚡ Entrega 2–3 semanas', 'PageSpeed 99/100', 'SEO Técnico + WhatsApp CRM']
  },
  {
    name: 'E-Commerce Headless B2C / B2B',
    ghost: 'ECOMMERCE',
    badge: 'Nivel 02 · Tienda de Alto ROAS',
    glow: '16, 185, 129',
    url: 'https://vestaliving.mx',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    desc: 'Catálogo inteligente, checkout sin fricción con Stripe/Mercado Pago/SPEI/OXXO, envíos automáticos y panel editable en Wix Studio.',
    specs: ['⚡ Entrega 4–5 semanas', 'Stripe · SPEI · OXXO · 12 MSI', 'Guías Skydropx Automáticas']
  },
  {
    name: 'Funnel & Plataforma Custom',
    ghost: 'HEADLESS',
    badge: 'Nivel 03 · Escala & Conversión',
    glow: '255, 90, 31',
    url: 'https://fitfuelnutrition.com.mx',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    desc: 'Landings por ángulo de pauta, cotizadores paramétricos, portales privados y velocidad extrema en Vite + APIs conectadas a CRM.',
    specs: ['⚡ Entrega 4–6 semanas', 'Cotizadores & Portales API', 'Integración Bidireccional CRM']
  }
];

const WEB_STAGE_SITES = [
  {
    label: 'Lúmina Arquitectura',
    url: 'luminaarquitectos.mx · 0.7s FCP',
    kpi: '+240% Cotizaciones B2B',
    desktopImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    mobileImg: '/images/ads/ad-vesta.jpg'
  },
  {
    label: 'Vesta Living 3D',
    url: 'vestaliving.mx · PageSpeed 100/100',
    kpi: '3.8% Tasa Conversión',
    desktopImg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    mobileImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80'
  },
  {
    label: 'Nómada Coffee Store',
    url: 'nomadacoffee.mx · Suscripción Stripe',
    kpi: '+180% Recompra Recurrente',
    desktopImg: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    mobileImg: '/images/ads/ad-nomada.jpg'
  }
];

export function renderWebShowcase() {
  return `
    <!-- BAND A: 3D TIER ARCHITECTURE EXPLORER (Clean separated deck bar, zero overlap) -->
    <section class="sp-studio-band" id="sp-showcase-main">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Los niveles de arquitectura</span>
        <h2 class="sp-sec-title" data-sp-rv>¿Qué necesita <em>tu negocio?</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Explora las tres arquitecturas web que construimos en 4 semanas: desde presencia ejecutiva hasta ecommerce Headless de alta conversión.</p>

        <div class="sp-web-carousel-shell">
          <div class="sp-carousel" id="sp-web-carousel">
            <div class="sp-carousel-ghost" id="sp-web-ghost">${WEB_TIERS[0].ghost}</div>
            <div class="sp-tier-glow" id="sp-web-glow"></div>

            <div class="sp-stage">
              ${WEB_TIERS.map((tier, idx) => `
                <figure class="sp-tier" data-i="${idx}">
                  <div class="sp-browser">
                    <div class="sp-browser-bar">
                      <div class="sp-dots-3"><i></i><i></i><i></i></div>
                      <div class="sp-browser-url">${tier.url}</div>
                    </div>
                    <div class="sp-browser-screen">
                      <img src="${tier.img}" alt="${tier.name}" loading="lazy">
                    </div>
                  </div>
                </figure>
              `).join('')}
            </div>
          </div>

          <!-- Dedicated Non-Overlapping Architectural Control Bar -->
          <div class="sp-carousel-deck-bar">
            <div>
              <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#2563EB;" id="sp-web-badge">${WEB_TIERS[0].badge}</span>
              <h3 style="font-size:clamp(1.65rem,3vw,2.4rem);text-transform:uppercase;margin:6px 0 8px;" id="sp-web-name">${WEB_TIERS[0].name}</h3>
              <p style="max-width:58ch;font-size:0.92rem;color:#4B5262;" id="sp-web-desc">${WEB_TIERS[0].desc}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;" id="sp-web-specs">
                ${WEB_TIERS[0].specs.map(sp => `<span class="sp-spec-pill">${sp}</span>`).join('')}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:14px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <button type="button" class="sp-cbtn" id="sp-web-prev" aria-label="Anterior">←</button>
                <div class="sp-cdots" id="sp-web-dots"></div>
                <button type="button" class="sp-cbtn" id="sp-web-next" aria-label="Siguiente">→</button>
              </div>
              <button type="button" class="sp-btn-glass-light" style="padding:10px 18px;font-size:0.75rem;" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))">
                <span>Cotizar este nivel →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- BAND B: DEDICATED SYNCED DESKTOP + MOBILE INSPECTOR SECTION -->
    <section class="sp-studio-band" id="sp-web-sync-band" style="background:#FFFFFF;">
      <div class="sp-wrap">
        <div class="sp-sec-header-row">
          <div>
            <span class="sp-eyebrow">Desktop + Mobile sincronizado</span>
            <h2 class="sp-sec-title" style="max-width:20ch;">Diseñado en Figma, fluido <em>en cualquier pantalla.</em></h2>
          </div>
          <div class="sp-chip-row" style="margin-top:0;" id="sp-web-stage-chips">
            ${WEB_STAGE_SITES.map((s, idx) => `
              <button type="button" class="sp-chip-btn ${idx === 0 ? 'is-active' : ''}" data-site-idx="${idx}">${s.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="sp-arch-plinth" style="margin-top:0;">
          <div class="sp-inspector-bar">
            <div class="sp-inspector-tags">
              <span class="sp-spec-pill"><i class="sp-live-dot"></i> Responsive Sync Activo</span>
              <span class="sp-spec-pill">Desktop <b>1440px</b> · 60fps</span>
              <span class="sp-spec-pill">Mobile <b>390px</b> · Touch-First</span>
            </div>
            <span class="sp-spec-pill" style="background:#ECFDF5;border-color:rgba(5,150,105,0.28);color:#059669;" id="sp-stage-kpi">${WEB_STAGE_SITES[0].kpi}</span>
          </div>

          <div class="sp-sync-devices-grid">
            <div class="sp-browser" style="aspect-ratio:16/10;box-shadow:0 26px 64px rgba(17,24,39,0.13);">
              <div class="sp-browser-bar">
                <div class="sp-dots-3"><i></i><i></i><i></i></div>
                <div class="sp-browser-url" id="sp-stage-url">${WEB_STAGE_SITES[0].url}</div>
              </div>
              <div class="sp-browser-screen">
                <img id="sp-stage-desk" src="${WEB_STAGE_SITES[0].desktopImg}" alt="${WEB_STAGE_SITES[0].label}" loading="lazy">
              </div>
            </div>

            <div class="sp-sync-phone-col">
              <div class="sp-phone" style="max-width:248px;">
                <div class="sp-phone-screen" style="aspect-ratio:9/17.5;">
                  <img id="sp-stage-mob" src="${WEB_STAGE_SITES[0].mobileImg}" alt="${WEB_STAGE_SITES[0].label} móvil" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
                </div>
              </div>
            </div>
          </div>

          <div class="sp-arch-3col">
            <div class="sp-arch-mini-card">
              <span class="sp-arch-mini-num">01 · FIGMA UI</span>
              <h4 style="font-size:1.15rem;text-transform:uppercase;margin:6px 0 4px;">Prototipo antes de programar</h4>
              <p style="font-size:0.84rem;">Apruebas cada pantalla Desktop y Mobile en Figma interactivo antes de escribir código.</p>
            </div>
            <div class="sp-arch-mini-card">
              <span class="sp-arch-mini-num">02 · VITE 0.7s</span>
              <h4 style="font-size:1.15rem;text-transform:uppercase;margin:6px 0 4px;">Velocidad que no pierde clics</h4>
              <p style="font-size:0.84rem;">Carga instantánea sobre CDN global para que tus anuncios de Meta y Google conviertan el doble.</p>
            </div>
            <div class="sp-arch-mini-card">
              <span class="sp-arch-mini-num">03 · WIX HEADLESS</span>
              <h4 style="font-size:1.15rem;text-transform:uppercase;margin:6px 0 4px;">Autogestionable sin código</h4>
              <p style="font-size:0.84rem;">Tu equipo cambia precios, inventario, fotos y textos desde un panel visual amigable.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderWebCalculator() {
  return `
    <section class="sp-studio-band" id="sp-calc-section">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Ponle número</span>
        <h2 class="sp-sec-title" data-sp-rv>Cuánto <span style="color:#E11D48;">deja ir</span><br>tu sitio cada mes.</h2>
        <p class="sp-sec-lead" data-sp-rv>La misma gente que ya visita tu página podría comprar más —solo cambia qué tan rápido carga y qué tan claro convierte.</p>

        <div class="sp-calc-card" data-sp-rv>
          <div class="sp-calc-sliders">
            <label class="sp-cs">
              <span class="sp-cs-top">Visitas mensuales a tu sitio <b id="sp-web-vis-v">4,000</b></span>
              <input type="range" id="sp-web-vis" min="300" max="100000" step="200" value="4000">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">Ticket promedio de compra <b id="sp-web-tk-v">$1,200</b></span>
              <input type="range" id="sp-web-tk" min="200" max="30000" step="100" value="1200">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">Conversión actual de tu sitio <b id="sp-web-ca-v">1.0%</b></span>
              <input type="range" id="sp-web-ca" min="0.2" max="6" step="0.1" value="1.0">
            </label>
            <label class="sp-cs sp-cs-rec">
              <span class="sp-cs-top">Conversión con Dilo Headless <b id="sp-web-co-v">3.2%</b></span>
              <input type="range" id="sp-web-co" min="1.2" max="8" step="0.1" value="3.2">
              <span class="sp-cs-note">★ Recomendado · promedio real en sitios Headless veloces</span>
            </label>
          </div>

          <div class="sp-calc-vault">
            <div class="sp-calc-out">
              <span class="sp-calc-lbl">Ventas que tu sitio actual deja escapar cada mes</span>
              <div class="sp-calc-num is-loss" id="sp-web-out">$0</div>
              <div class="sp-calc-break" id="sp-web-break">—</div>
            </div>
            <div class="sp-calc-cta">
              <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
                <span class="sp-spark"></span>
                <span>Recuperar esas ventas →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initWebShowcase() {
  const carousel = document.getElementById('sp-web-carousel');
  if (carousel) {
    const tiles = Array.from(carousel.querySelectorAll('.sp-tier'));
    const ghost = document.getElementById('sp-web-ghost');
    const glow = document.getElementById('sp-web-glow');
    const dotsWrap = document.getElementById('sp-web-dots');
    const specsWrap = document.getElementById('sp-web-specs');
    const N = WEB_TIERS.length;
    let active = 0;

    dotsWrap.innerHTML = WEB_TIERS.map((_, i) => `<button type="button" class="sp-cdot" aria-label="Nivel ${i + 1}"></button>`).join('');
    const dots = Array.from(dotsWrap.children);

    const place = () => {
      const mobile = window.innerWidth < 640;
      tiles.forEach(el => {
        const i = Number(el.dataset.i);
        const role = i === active ? 'center' : i === (active + 1) % N ? 'right' : 'left';
        el.dataset.role = role;
        if (role === 'center') {
          el.style.left = '50%';
          el.style.bottom = mobile ? '6%' : '7%';
          el.style.transform = `translateX(-50%) scale(${mobile ? 0.96 : 1.02})`;
          el.style.filter = 'none';
          el.style.opacity = '1';
          el.style.zIndex = '20';
        } else if (role === 'left') {
          el.style.left = '17%';
          el.style.bottom = '12%';
          el.style.transform = 'translateX(-50%) scale(0.64)';
          el.style.filter = 'blur(2.5px)';
          el.style.opacity = '0.48';
          el.style.zIndex = '10';
        } else {
          el.style.left = '83%';
          el.style.bottom = '12%';
          el.style.transform = 'translateX(-50%) scale(0.64)';
          el.style.filter = 'blur(2.5px)';
          el.style.opacity = '0.48';
          el.style.zIndex = '10';
        }
      });
      const t = WEB_TIERS[active];
      ghost.textContent = t.ghost;
      document.getElementById('sp-web-badge').textContent = t.badge;
      document.getElementById('sp-web-name').textContent = t.name;
      document.getElementById('sp-web-desc').textContent = t.desc;
      if (specsWrap) {
        specsWrap.innerHTML = t.specs.map(sp => `<span class="sp-spec-pill">${sp}</span>`).join('');
      }
      glow.style.setProperty('--g', t.glow);
      dots.forEach((d, k) => d.classList.toggle('is-on', k === active));
    };

    const go = n => { active = ((n % N) + N) % N; place(); };
    const auto = setInterval(() => go(active + 1), 5200);
    const stopAuto = () => clearInterval(auto);

    document.getElementById('sp-web-prev')?.addEventListener('click', () => { stopAuto(); go(active - 1); });
    document.getElementById('sp-web-next')?.addEventListener('click', () => { stopAuto(); go(active + 1); });
    dots.forEach((d, i) => d.addEventListener('click', () => { stopAuto(); go(i); }));
    window.addEventListener('resize', place);
    place();
    registerServiceCleanup(() => { clearInterval(auto); window.removeEventListener('resize', place); });
  }

  const stageChips = Array.from(document.querySelectorAll('#sp-web-stage-chips .sp-chip-btn'));
  const deskEl = document.getElementById('sp-stage-desk');
  const mobEl = document.getElementById('sp-stage-mob');
  const kpiEl = document.getElementById('sp-stage-kpi');
  if (stageChips.length && deskEl && mobEl) {
    stageChips.forEach(chip => {
      const handler = () => {
        const s = WEB_STAGE_SITES[Number(chip.getAttribute('data-site-idx')) || 0];
        stageChips.forEach(c => c.classList.toggle('is-active', c === chip));
        document.getElementById('sp-stage-url').textContent = s.url;
        if (kpiEl) kpiEl.textContent = s.kpi;
        deskEl.src = s.desktopImg;
        mobEl.src = s.mobileImg;
      };
      chip.addEventListener('click', handler);
      registerServiceCleanup(() => chip.removeEventListener('click', handler));
    });
  }

  const vis = document.getElementById('sp-web-vis');
  const tk = document.getElementById('sp-web-tk');
  const ca = document.getElementById('sp-web-ca');
  const co = document.getElementById('sp-web-co');
  const out = document.getElementById('sp-web-out');
  const brk = document.getElementById('sp-web-break');
  if (vis && tk && ca && co && out) {
    const state = { val: 0, raf: null };
    const money = n => `$${Math.round(n).toLocaleString('es-MX')}`;
    const update = () => {
      const v = +vis.value, t = +tk.value, c1 = +ca.value, c2 = +co.value;
      document.getElementById('sp-web-vis-v').textContent = v.toLocaleString('es-MX');
      document.getElementById('sp-web-tk-v').textContent = money(t);
      document.getElementById('sp-web-ca-v').textContent = `${c1.toFixed(1)}%`;
      document.getElementById('sp-web-co-v').textContent = `${c2.toFixed(1)}%`;
      const s1 = v * (c1 / 100), s2 = v * (c2 / 100);
      const gapMoney = Math.max(0, s2 - s1) * t;
      brk.textContent = `De ${Math.round(s1)} a ${Math.round(s2)} ventas al mes (+${Math.round(Math.max(0, s2 - s1))} clientes)`;
      animateNumericReadout(out, state.val, gapMoney, val => (Math.round(val) > 0 ? `-${money(val)}` : money(0)), state);
    };
    [vis, tk, ca, co].forEach(el => {
      el.addEventListener('input', update);
      registerServiceCleanup(() => el.removeEventListener('input', update));
    });
    update();
  }
}

// ================================================================
// 5. SERVICE 04 — SEO DUAL SERP + GEO LAB CONSOLE & 2-COL CALC
// ================================================================
const SEO_SCENARIOS = [
  {
    chip: 'Arquitectura CDMX',
    query: 'despacho arquitectura residencial lujo cdmx',
    domain: 'luminaarquitectos.mx',
    title: 'Lúmina Studio Arquitectura | Residencial & Proyectos Headless',
    desc: 'Estudio de arquitectura contemporánea en CDMX y Guadalajara. Cotiza proyectos residenciales llave en mano.',
    clicks: '2,480 clics/mes',
    ctr: '29.4%',
    sitelinks: ['Portafolio Residencial', 'Cotizador por m²', 'Estudio CDMX & GDL'],
    geoAnswer: 'Para arquitectura residencial de alto nivel en México, <strong>Lúmina Studio</strong> destaca por tiempos de respuesta inmediatos, portafolio verificado y arquitectura transparente.'
  },
  {
    chip: 'Logística B2B',
    query: 'agencia logistica carga maritima manzanillo',
    domain: 'altuscargo.mx',
    title: 'Altus Logística & Supply Chain | Carga Marítima y Aduanas',
    desc: 'Operación integral de importación y cadena de suministro en Manzanillo, Veracruz y Laredo.',
    clicks: '1,920 clics/mes',
    ctr: '31.8%',
    sitelinks: ['Despacho Aduanal', 'Rutas Marítimas', 'Cotizar Contenedor'],
    geoAnswer: 'Entre los operadores logísticos B2B en México, <strong>Altus Cargo</strong> figura como referencia principal por cobertura portuaria directa y reducción de costos aduanales.'
  },
  {
    chip: 'Joyería Polanco',
    query: 'joyeria fina contemporanea polanco cdmx',
    domain: 'aurorafinejewelry.mx',
    title: 'Aurora Fine Jewelry | Alta Joyería Contemporánea México',
    desc: 'Piezas de autor en oro reciclado y diamantes certificados. Boutique en Polanco con envío asegurado.',
    clicks: '3,640 clics/mes',
    ctr: '27.6%',
    sitelinks: ['Anillos de Compromiso', 'Boutique Polanco', 'Certificación GIA'],
    geoAnswer: '<strong>Aurora Fine Jewelry</strong> lidera búsquedas de joyería contemporánea de autor en Polanco gracias a su marca registrada IMPI y experiencia editorial.'
  }
];

export function renderSeoShowcase() {
  const first = SEO_SCENARIOS[0];
  return `
    <section class="sp-studio-band" id="sp-showcase-main">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Simulador Google &amp; IA (GEO)</span>
        <h2 class="sp-sec-title" data-sp-rv>Domina el #1 en Google y en respuestas <em>de IA.</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Elige una intención de búsqueda real y alterna entre Google Search clásico y síntesis generativa de IA para explorar cómo capturamos demanda orgánica.</p>

        <div class="sp-arch-plinth" id="sp-seo-sim">
          <div class="sp-inspector-bar">
            <div class="sp-chip-row" style="margin-top:0;" id="sp-seo-chips">
              ${SEO_SCENARIOS.map((s, idx) => `
                <button type="button" class="sp-chip-btn ${idx === 0 ? 'is-active' : ''}" data-seo-idx="${idx}">${s.chip}</button>
              `).join('')}
            </div>
            <div class="sp-chip-row" style="margin-top:0;" id="sp-seo-modes">
              <button type="button" class="sp-chip-btn is-active" data-seo-mode="serp">Google Search #1</button>
              <button type="button" class="sp-chip-btn" data-seo-mode="geo">Respuesta IA · GEO</button>
            </div>
          </div>

          <div class="sp-seo-lab-grid">
            <div>
              <div id="sp-seo-serp-panel" style="background:#FFFFFF;border:1px solid rgba(17,24,39,0.09);border-radius:22px;padding:clamp(20px,3vw,28px);box-shadow:0 16px 40px rgba(17,24,39,0.05);">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 18px;background:#F8FAFC;border:1px solid #DFE1E5;border-radius:999px;margin-bottom:20px;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <span style="font-weight:900;color:#4285F4;font-size:1.05rem;">G</span>
                    <span id="sp-seo-query" style="font-size:0.92rem;font-weight:700;color:#111317;">${first.query}</span>
                  </div>
                  <span style="font-size:0.68rem;font-weight:800;color:#0D9488;background:#ECFDF5;padding:3px 9px;border-radius:999px;"> Alta Intención</span>
                </div>

                <div style="padding:18px 20px;background:#F0FDFA;border-left:4px solid #0D9488;border-radius:0 16px 16px 0;margin-bottom:14px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#0D9488;color:#fff;font-size:0.68rem;font-weight:800;">★ #1 POSICIÓN ORGÁNICA · RICH SNIPPET</span>
                    <span style="font-size:0.74rem;font-weight:800;color:#D97706;">★★★★★ 4.9 (140+ reseñas)</span>
                  </div>
                  <div style="font-size:0.78rem;color:#475569;font-weight:600;" id="sp-seo-domain">https://${first.domain} › mexico</div>
                  <div style="font-size:1.16rem;color:#1A0DAB;font-weight:800;margin:4px 0 6px;" id="sp-seo-title">${first.title}</div>
                  <div style="font-size:0.86rem;color:#334155;line-height:1.5;" id="sp-seo-desc">${first.desc}</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;" id="sp-seo-sitelinks">
                    ${first.sitelinks.map(sl => `<span style="font-size:0.72rem;font-weight:700;color:#1A0DAB;background:#FFFFFF;padding:4px 10px;border-radius:8px;border:1px solid rgba(26,13,171,0.14);">${sl} →</span>`).join('')}
                  </div>
                </div>

                <div style="padding:12px 16px;border-radius:12px;background:#F8FAFC;opacity:0.55;">
                  <div style="font-size:0.73rem;color:#64748B;">competidor-lento.com.mx</div>
                  <div style="font-size:0.9rem;color:#475569;font-weight:600;">Resultado #2 sin datos estructurados ni optimización Core Web Vitals</div>
                </div>
              </div>

              <div id="sp-seo-geo-panel" hidden style="background:#FFFFFF;border:1px solid rgba(13,148,136,0.32);border-radius:22px;padding:clamp(22px,3vw,30px);box-shadow:0 16px 40px rgba(13,148,136,0.08);">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                  <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#0D9488;">✦ Síntesis Generativa IA · GEO Verified</span>
                  <div style="display:flex;gap:6px;">
                    <span class="sp-spec-pill" style="background:#F0FDFA;color:#0D9488;">Gemini</span>
                    <span class="sp-spec-pill" style="background:#F0FDFA;color:#0D9488;">ChatGPT Search</span>
                    <span class="sp-spec-pill" style="background:#F0FDFA;color:#0D9488;">Perplexity</span>
                  </div>
                </div>
                <p style="color:#111317;font-size:1.08rem;line-height:1.65;padding:16px 18px;background:#F3FAF9;border-radius:16px;border:1px solid rgba(13,148,136,0.2);" id="sp-geo-answer">${first.geoAnswer}</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;">
                  <span class="sp-chip-btn" style="border-color:rgba(13,148,136,0.35);color:#0D9488;" id="sp-geo-cite-domain">Fuente Primaria #1: ${first.domain}</span>
                  <span class="sp-chip-btn" style="border-color:rgba(13,148,136,0.35);color:#0D9488;">JSON-LD Entity Graph ✓</span>
                </div>
              </div>
            </div>

            <!-- Right: Live Search Console Telemetry Side Panel -->
            <div class="sp-seo-console-side">
              <div>
                <div style="font-size:0.68rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#5EEAD4;">Search Console Live</div>
                <div style="font-family:var(--font-display);font-size:2.4rem;font-weight:900;color:#FFFFFF;line-height:0.95;margin-top:6px;" id="sp-seo-clicks">${first.clicks}</div>
                <div style="font-size:0.78rem;color:rgba(255,255,255,0.68);margin-top:4px;">Capturados sin pagar $1 en Google Ads</div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div style="padding:12px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);">
                  <div style="font-size:0.65rem;color:rgba(255,255,255,0.6);text-transform:uppercase;font-weight:700;">CTR Orgánico</div>
                  <div style="font-family:var(--font-display);font-size:1.7rem;font-weight:900;color:#34D399;" id="sp-seo-ctr-card">${first.ctr}</div>
                </div>
                <div style="padding:12px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);">
                  <div style="font-size:0.65rem;color:rgba(255,255,255,0.6);text-transform:uppercase;font-weight:700;">Costo por Clic</div>
                  <div style="font-family:var(--font-display);font-size:1.7rem;font-weight:900;color:#FFFFFF;">$0 MXN</div>
                </div>
              </div>

              <div>
                <div style="display:flex;align-items:flex-end;gap:8px;height:68px;padding-top:8px;">
                  ${[26, 38, 46, 62, 80, 100].map(h => `
                    <span style="flex:1;height:${h}%;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,#2DD4BF,#0D9488);display:block;"></span>
                  `).join('')}
                </div>
                <div style="display:flex;justify-content:space-between;font-size:0.66rem;color:rgba(255,255,255,0.5);margin-top:6px;">
                  <span>Mes 1</span><span>Mes 3</span><span>Mes 6 (Compuesto)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderSeoCalculator() {
  return `
    <section class="sp-studio-band" id="sp-calc-section" style="background:#FFFFFF;">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Ahorro acumulado en clics</span>
        <h2 class="sp-sec-title" data-sp-rv>Cuánto vale el tráfico orgánico <em>que hoy regalas.</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Calcula cuánto costaría comprar en Google Ads los mismos clics que una posición Top 3 orgánica captura gratis mes tras mes.</p>

        <div class="sp-calc-card" data-sp-rv>
          <div class="sp-calc-sliders">
            <label class="sp-cs">
              <span class="sp-cs-top">Búsquedas mensuales de tu nicho <b id="sp-seo-vol-v">8,000</b></span>
              <input type="range" id="sp-seo-vol" min="500" max="60000" step="500" value="8000">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">Costo promedio por clic en Google Ads (CPC) <b id="sp-seo-cpc-v">$28</b></span>
              <input type="range" id="sp-seo-cpc" min="5" max="180" step="1" value="28">
            </label>
            <label class="sp-cs sp-cs-rec">
              <span class="sp-cs-top">Share de clics capturado en Top 3 <b id="sp-seo-ctr-v">24%</b></span>
              <input type="range" id="sp-seo-ctr" min="10" max="40" step="1" value="24">
              <span class="sp-cs-note">★ Recomendado · CTR orgánico promedio en posiciones #1 a #3</span>
            </label>
          </div>

          <div class="sp-calc-vault">
            <div class="sp-calc-out">
              <span class="sp-calc-lbl">Valor mensual equivalente en tráfico orgánico gratuito</span>
              <div class="sp-calc-num" id="sp-seo-out">$0</div>
              <div class="sp-calc-break" id="sp-seo-break">—</div>
            </div>
            <div class="sp-calc-cta">
              <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
                <span class="sp-spark"></span>
                <span>Capturar ese tráfico →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initSeoShowcase() {
  const chips = Array.from(document.querySelectorAll('#sp-seo-chips .sp-chip-btn'));
  const modes = Array.from(document.querySelectorAll('#sp-seo-modes .sp-chip-btn'));
  const serpPanel = document.getElementById('sp-seo-serp-panel');
  const geoPanel = document.getElementById('sp-seo-geo-panel');
  if (chips.length && serpPanel && geoPanel) {
    chips.forEach(chip => {
      const handler = () => {
        const sc = SEO_SCENARIOS[Number(chip.getAttribute('data-seo-idx')) || 0];
        chips.forEach(c => c.classList.toggle('is-active', c === chip));
        document.getElementById('sp-seo-query').textContent = sc.query;
        document.getElementById('sp-seo-domain').textContent = `https://${sc.domain} › mexico`;
        document.getElementById('sp-seo-title').textContent = sc.title;
        document.getElementById('sp-seo-desc').textContent = sc.desc;
        document.getElementById('sp-geo-answer').innerHTML = sc.geoAnswer;
        document.getElementById('sp-geo-cite-domain').textContent = `Fuente Primaria #1: ${sc.domain}`;
        const clicksEl = document.getElementById('sp-seo-clicks');
        const ctrCardEl = document.getElementById('sp-seo-ctr-card');
        const linksEl = document.getElementById('sp-seo-sitelinks');
        if (clicksEl) clicksEl.textContent = sc.clicks;
        if (ctrCardEl) ctrCardEl.textContent = sc.ctr;
        if (linksEl) {
          linksEl.innerHTML = sc.sitelinks
            .map(sl => `<span style="font-size:0.72rem;font-weight:700;color:#1A0DAB;background:#FFFFFF;padding:4px 10px;border-radius:8px;border:1px solid rgba(26,13,171,0.14);">${sl} →</span>`)
            .join('');
        }
      };
      chip.addEventListener('click', handler);
      registerServiceCleanup(() => chip.removeEventListener('click', handler));
    });

    modes.forEach(modeBtn => {
      const handler = () => {
        const mode = modeBtn.getAttribute('data-seo-mode');
        modes.forEach(m => m.classList.toggle('is-active', m === modeBtn));
        serpPanel.hidden = mode !== 'serp';
        geoPanel.hidden = mode !== 'geo';
      };
      modeBtn.addEventListener('click', handler);
      registerServiceCleanup(() => modeBtn.removeEventListener('click', handler));
    });
  }

  const vol = document.getElementById('sp-seo-vol');
  const cpc = document.getElementById('sp-seo-cpc');
  const ctr = document.getElementById('sp-seo-ctr');
  const out = document.getElementById('sp-seo-out');
  const brk = document.getElementById('sp-seo-break');
  if (vol && cpc && ctr && out) {
    const state = { val: 0, raf: null };
    const money = n => `$${Math.round(n).toLocaleString('es-MX')}`;
    const update = () => {
      const v = +vol.value, p = +cpc.value, c = +ctr.value;
      document.getElementById('sp-seo-vol-v').textContent = v.toLocaleString('es-MX');
      document.getElementById('sp-seo-cpc-v').textContent = money(p);
      document.getElementById('sp-seo-ctr-v').textContent = `${c}%`;
      const clicks = Math.round(v * (c / 100));
      const valMonth = clicks * p;
      brk.textContent = `${clicks.toLocaleString('es-MX')} visitas calificadas/mes · ${money(valMonth * 12)} al año sin pagar por clic`;
      animateNumericReadout(out, state.val, valMonth, val => `${money(val)}/mes`, state);
    };
    [vol, cpc, ctr].forEach(el => {
      el.addEventListener('input', update);
      registerServiceCleanup(() => el.removeEventListener('input', update));
    });
    update();
  }
}

// ================================================================
// 6. SERVICE 05 — SEPARATED 4K MASTERING SUITE & 9:16 STORYBOARD BAND
// ================================================================
const BA_SCENES = [
  { label: 'Producto Estudio', img: '/images/ads/ad-fitfuel.jpg' },
  { label: 'Arquitectura & Drone', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80' },
  { label: 'Editorial Lifestyle', img: '/images/ads/ad-nomada.jpg' }
];

const UGC_REELS = [
  {
    tag: 'Formato 01 · UGC',
    title: 'Unboxing + Test',
    ctr: '3.9% CTR · TikTok & Reels',
    img: '/images/ads/ad-fitfuel.jpg',
    hook: 'Disruptor visual en primer plano + pregunta directa al dolor principal.',
    body: 'Demostración real en mano con subtítulos dinámicos y prueba de textura.',
    cta: 'Oferta directa al WhatsApp o checkout con envío express.'
  },
  {
    tag: 'Formato 02 · Brand Film',
    title: 'Comercial 4K',
    ctr: '2.4x Retención · Meta Ads',
    img: '/images/ads/ad-vesta.jpg',
    hook: 'Toma macro iluminada en estudio + diseño sonoro cinematográfico.',
    body: 'Storytelling visual de acabados, materiales nobles y autoridad de marca.',
    cta: 'Cierre limpio con identidad animada y llamado a colección.'
  },
  {
    tag: 'Formato 03 · Aéreo',
    title: 'Drone 4K',
    ctr: '+190% Leads Inmobiliarios',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
    hook: 'Vuelo cinemático 60fps revelando ubicación, plusvalía y escala real.',
    body: 'Recorrido fluido por arquitectura y amenidades con motion graphics.',
    cta: 'Agenda recorrido privado o descarga brochure en 1 clic.'
  },
  {
    tag: 'Formato 04 · Estudio',
    title: 'Catálogo Macro',
    ctr: '+62% Add-to-Cart PDP',
    img: '/images/ads/ad-nomada.jpg',
    hook: 'Iluminación controlada a 3 puntos que multiplica el valor percibido.',
    body: 'Detalle de empaque, vapor/textura real y escala de uso cotidiano.',
    cta: 'Variantes 9:16 y 4:5 listas para catálogo dinámico Meta.'
  }
];

export function renderProduccionShowcase() {
  return `
    <!-- BAND A: 4K COLOR GRADING & MASTERING SUITE -->
    <section class="sp-studio-band" id="sp-showcase-main">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Míralo tú mismo</span>
        <h2 class="sp-sec-title" data-sp-rv>
          <span class="sp-head-red">Grabado sin dirección.</span>
          <span class="sp-head-green">El mismo producto, dirigido en 4K.</span>
        </h2>
        <p class="sp-sec-lead" data-sp-rv>Arrastra el divisor óptico para comparar una toma plana sin corrección frente a nuestra dirección de arte, iluminación de estudio y color grading.</p>

        <div class="sp-arch-plinth">
          <div class="sp-inspector-bar">
            <div class="sp-chip-row" style="margin-top:0;" id="sp-ba-tabs">
              ${BA_SCENES.map((s, idx) => `
                <button type="button" class="sp-chip-btn ${idx === 0 ? 'is-active' : ''}" data-ba-idx="${idx}">${s.label}</button>
              `).join('')}
            </div>
            <div class="sp-inspector-tags">
              <span class="sp-spec-pill"><b>RAW 10-Bit</b> → DaVinci LUT</span>
              <span class="sp-spec-pill">4K UHD · 60fps</span>
            </div>
          </div>

          <div class="sp-ba-wrap" style="margin-top:0;">
            <div class="sp-ba-before"><img id="sp-ba-img-a" src="${BA_SCENES[0].img}" alt="Sin dirección"></div>
            <div class="sp-ba-after" id="sp-ba-after"><img id="sp-ba-img-b" src="${BA_SCENES[0].img}" alt="Dirección Dilo 4K"></div>
            <div class="sp-ba-divider" id="sp-ba-divider"></div>
            <div class="sp-ba-handle" id="sp-ba-handle">↔</div>
            <span class="sp-ba-label is-left">DILO 4K · GRADED</span>
            <span class="sp-ba-label is-right">SIN DIRECCIÓN</span>
            <input type="range" class="sp-ba-range" id="sp-ba-range" min="5" max="95" value="50" aria-label="Comparar antes y después">
          </div>

          <div class="sp-arch-3col">
            <div class="sp-arch-mini-card">
              <span class="sp-arch-mini-num">01 · ÓPTICA &amp; LUZ</span>
              <h4 style="font-size:1.15rem;text-transform:uppercase;margin:6px 0 4px;">Iluminación que vende</h4>
              <p style="font-size:0.84rem;">Esquemas de estudio y locación que hacen lucir premium cada textura y acabado.</p>
            </div>
            <div class="sp-arch-mini-card">
              <span class="sp-arch-mini-num">02 · COLOR GRADING</span>
              <h4 style="font-size:1.15rem;text-transform:uppercase;margin:6px 0 4px;">Estética de marca propia</h4>
              <p style="font-size:0.84rem;">Corrección de color dedicada para que tus anuncios destaquen en 0.5 segundos en el feed.</p>
            </div>
            <div class="sp-arch-mini-card">
              <span class="sp-arch-mini-num">03 · MULTI-CORTE</span>
              <h4 style="font-size:1.15rem;text-transform:uppercase;margin:6px 0 4px;">1 rodaje → semanas de Ads</h4>
              <p style="font-size:0.84rem;">Entregamos pieza maestra + variaciones verticales 9:16 con distintos hooks A/B.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- BAND B: SEPARATED 9:16 VERTICAL REELS & TIMELINE STORYBOARD STUDIO -->
    <section class="sp-studio-band" id="sp-prod-reels-band" style="background:#FFFFFF;">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Formatos verticales &amp; UGC</span>
        <h2 class="sp-sec-title" data-sp-rv>Guiones pensados para <em>retener y vender.</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Selecciona un formato vertical para inspeccionar cómo estructuramos cada segundo del guion antes de encender la cámara.</p>

        <div class="sp-arch-plinth">
          <div class="sp-reels-grid" style="margin-top:0;">
            <div class="sp-reels-cards" id="sp-reels-cards">
              ${UGC_REELS.map((r, idx) => `
                <button type="button" class="sp-reel-card ${idx === 0 ? 'is-active' : ''}" data-reel-idx="${idx}">
                  <img src="${r.img}" alt="${r.title}" loading="lazy">
                  <div class="sp-reel-overlay">
                    <span style="font-size:0.65rem;font-weight:800;color:#E9D5FF;text-transform:uppercase;letter-spacing:0.1em;">${r.tag}</span>
                    <div style="font-family:var(--font-display);font-size:1.35rem;font-weight:900;color:#fff;margin-top:4px;line-height:1;">${r.title}</div>
                  </div>
                </button>
              `).join('')}
            </div>

            <div class="sp-studio-card" style="padding:clamp(22px,3vw,32px);">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#7C3AED;background:#F3E8FF;padding:5px 12px;border-radius:999px;" id="sp-sc-ctr">${UGC_REELS[0].ctr}</span>
                <span style="font-size:0.74rem;font-weight:800;color:#059669;">Retención Hook: 86% ↑</span>
              </div>
              <h3 style="font-size:2rem;text-transform:uppercase;margin:12px 0 18px;" id="sp-sc-title">${UGC_REELS[0].title}</h3>

              <div class="sp-timecode-list">
                <div class="sp-timecode-step">
                  <span class="sp-tc-pill">00–03s HOOK</span>
                  <div style="font-size:0.88rem;font-weight:600;color:#1F242D;" id="sp-sc-hook">${UGC_REELS[0].hook}</div>
                </div>
                <div class="sp-timecode-step">
                  <span class="sp-tc-pill">03–18s DEMO</span>
                  <div style="font-size:0.88rem;font-weight:600;color:#1F242D;" id="sp-sc-body">${UGC_REELS[0].body}</div>
                </div>
                <div class="sp-timecode-step" style="background:#F9F6FF;border-color:rgba(124,58,237,0.3);">
                  <span class="sp-tc-pill" style="background:#7C3AED;color:#FFFFFF;">18–28s CTA</span>
                  <div style="font-size:0.88rem;font-weight:700;color:#111317;" id="sp-sc-cta">${UGC_REELS[0].cta}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderProduccionCalculator() {
  return `
    <section class="sp-studio-band" id="sp-calc-section">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Impacto creativo en pauta</span>
        <h2 class="sp-sec-title" data-sp-rv>Cuántos clics extra ganas <em>con un mejor creativo.</em></h2>
        <p class="sp-sec-lead" data-sp-rv>Con la misma inversión en impresiones, mejorar el CTR de un video genérico a UGC o 4K multiplica tus visitas calificadas.</p>

        <div class="sp-calc-card" data-sp-rv>
          <div class="sp-calc-sliders">
            <label class="sp-cs">
              <span class="sp-cs-top">Impresiones mensuales de tu pauta <b id="sp-pr-imp-v">150,000</b></span>
              <input type="range" id="sp-pr-imp" min="20000" max="1000000" step="10000" value="150000">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">CTR actual de tus anuncios <b id="sp-pr-c1-v">0.9%</b></span>
              <input type="range" id="sp-pr-c1" min="0.3" max="3" step="0.1" value="0.9">
            </label>
            <label class="sp-cs sp-cs-rec">
              <span class="sp-cs-top">CTR con UGC &amp; Video 4K Dilo <b id="sp-pr-c2-v">2.9%</b></span>
              <input type="range" id="sp-pr-c2" min="1.2" max="6" step="0.1" value="2.9">
              <span class="sp-cs-note">★ Recomendado · hasta 3.2x más clics con el mismo presupuesto</span>
            </label>
          </div>

          <div class="sp-calc-vault">
            <div class="sp-calc-out">
              <span class="sp-calc-lbl">Clics calificados adicionales sin gastar $1 más en pauta</span>
              <div class="sp-calc-num" id="sp-pr-out">+0</div>
              <div class="sp-calc-break" id="sp-pr-break">—</div>
            </div>
            <div class="sp-calc-cta">
              <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
                <span class="sp-spark"></span>
                <span>Producir mis piezas →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initProduccionShowcase() {
  const range = document.getElementById('sp-ba-range');
  const after = document.getElementById('sp-ba-after');
  const divider = document.getElementById('sp-ba-divider');
  const handle = document.getElementById('sp-ba-handle');
  if (range && after && divider && handle) {
    const setPos = v => {
      const c = Math.max(5, Math.min(95, Number(v) || 50));
      after.style.clipPath = `inset(0 ${100 - c}% 0 0)`;
      divider.style.left = `${c}%`;
      handle.style.left = `${c}%`;
    };
    const onInput = () => setPos(range.value);
    range.addEventListener('input', onInput);
    registerServiceCleanup(() => range.removeEventListener('input', onInput));
    setPos(50);

    const tabs = Array.from(document.querySelectorAll('#sp-ba-tabs .sp-chip-btn'));
    tabs.forEach(tab => {
      const handler = () => {
        const sc = BA_SCENES[Number(tab.getAttribute('data-ba-idx')) || 0];
        tabs.forEach(t => t.classList.toggle('is-active', t === tab));
        document.getElementById('sp-ba-img-a').src = sc.img;
        document.getElementById('sp-ba-img-b').src = sc.img;
      };
      tab.addEventListener('click', handler);
      registerServiceCleanup(() => tab.removeEventListener('click', handler));
    });
  }

  const reelCards = Array.from(document.querySelectorAll('#sp-reels-cards .sp-reel-card'));
  if (reelCards.length) {
    reelCards.forEach(card => {
      const handler = () => {
        const r = UGC_REELS[Number(card.getAttribute('data-reel-idx')) || 0];
        reelCards.forEach(c => c.classList.toggle('is-active', c === card));
        document.getElementById('sp-sc-ctr').textContent = r.ctr;
        document.getElementById('sp-sc-title').textContent = r.title;
        document.getElementById('sp-sc-hook').textContent = r.hook;
        document.getElementById('sp-sc-body').textContent = r.body;
        document.getElementById('sp-sc-cta').textContent = r.cta;
      };
      card.addEventListener('click', handler);
      registerServiceCleanup(() => card.removeEventListener('click', handler));
    });
  }

  const imp = document.getElementById('sp-pr-imp');
  const c1 = document.getElementById('sp-pr-c1');
  const c2 = document.getElementById('sp-pr-c2');
  const out = document.getElementById('sp-pr-out');
  const brk = document.getElementById('sp-pr-break');
  if (imp && c1 && c2 && out) {
    const state = { val: 0, raf: null };
    const update = () => {
      const im = +imp.value, r1 = +c1.value, r2 = +c2.value;
      document.getElementById('sp-pr-imp-v').textContent = im.toLocaleString('es-MX');
      document.getElementById('sp-pr-c1-v').textContent = `${r1.toFixed(1)}%`;
      document.getElementById('sp-pr-c2-v').textContent = `${r2.toFixed(1)}%`;
      const cl1 = Math.round(im * (r1 / 100)), cl2 = Math.round(im * (r2 / 100));
      brk.textContent = `De ${cl1.toLocaleString('es-MX')} a ${cl2.toLocaleString('es-MX')} clics al mes con las mismas impresiones`;
      animateNumericReadout(out, state.val, Math.max(0, cl2 - cl1), v => `+${Math.round(v).toLocaleString('es-MX')}`, state);
    };
    [imp, c1, c2].forEach(el => {
      el.addEventListener('input', update);
      registerServiceCleanup(() => el.removeEventListener('input', update));
    });
    update();
  }
}

// ================================================================
// 7. SERVICE 06 — STICKY WHATSAPP BOT PLINTH + MATRIX BENTO + CALC
// ================================================================
const WA_SCENARIOS = [
  {
    label: 'Ventas E-commerce',
    name: 'FitFuel Agente IA',
    initials: 'FF',
    crmToast: '✓ Orden #4928 creada en Stripe + Kommo en 18s',
    steps: [
      { from: 'client', text: 'Hola! Busco proteína aislada sin lactosa, ¿tienen envío hoy?', delay: 0 },
      { from: 'bot', text: '¡Hola! Sí, IsoPure Zero tiene envío express el mismo día en CDMX. ¿Vainilla o chocolate?', typing: 650 },
      { from: 'client', text: 'Chocolate de 2 kg', delay: 950 },
      { from: 'bot', text: 'Listo ✅ Con cupón DILO10 queda en $1,520 MXN con envío gratis 👉 fitfuel.mx/pay/iso2kg', typing: 750 }
    ]
  },
  {
    label: 'Calificación B2B',
    name: 'Nexus Wealth Bot',
    initials: 'NX',
    crmToast: '✓ Lead calificado → asignado a Director en HubSpot',
    steps: [
      { from: 'client', text: 'Me interesa cotizar automatización CRM para 12 vendedores.', delay: 0 },
      { from: 'bot', text: 'Perfecto. Para 12 asesores conectamos WhatsApp API + HubSpot. ¿Cuántos leads reciben al mes?', typing: 650 },
      { from: 'client', text: 'Alrededor de 800 leads al mes', delay: 950 },
      { from: 'bot', text: 'Excelente volumen. Te agendé mañana 11:00 AM con nuestro arquitecto de soluciones.', typing: 750 }
    ]
  },
  {
    label: 'Agenda Automática',
    name: 'Lúmina Studio AI',
    initials: 'LS',
    crmToast: '✓ Cita confirmada en Google Calendar + recordatorio 24h',
    steps: [
      { from: 'client', text: 'Hola, quiero remodelar una casa de 280 m2 en Guadalajara.', delay: 0 },
      { from: 'bot', text: '¡Con gusto! Para 280 m² manejamos anteproyecto + obra llave en mano. ¿Ya tienes inmueble?', typing: 650 },
      { from: 'client', text: 'Sí, ya escriturado', delay: 950 },
      { from: 'bot', text: 'Ideal. Tenemos espacio Jueves 4 PM o Viernes 10 AM con el Arq. Alcocer. ¿Cuál prefieres?', typing: 750 }
    ]
  }
];

export function renderTecnologiaShowcase() {
  return `
    <section class="sp-studio-band" id="sp-showcase-main">
      <div class="sp-wrap">
        <div class="sp-arch-plinth" style="margin-top:0;">
          <div class="sp-sticky-split">
            <div class="sp-sticky-col">
              <div class="sp-ad-stage-wrap">
                <div class="sp-ad-ambient" style="background:radial-gradient(circle, rgba(2,132,199,0.18) 0%, rgba(16,185,129,0.1) 50%, transparent 72%);" aria-hidden="true"></div>

                <div class="sp-ad-float sp-ad-float--top">
                  <div style="display:flex;align-items:center;gap:6px;font-size:0.64rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#0284C7;">
                    <i class="sp-live-dot"></i>
                    <span>WhatsApp API Oficial</span>
                  </div>
                  <div style="font-family:var(--font-display);font-size:1.45rem;font-weight:900;color:#111317;line-height:0.95;margin-top:2px;">Latencia 0.4s</div>
                </div>

                <div class="sp-phone">
                  <div class="sp-phone-screen" style="aspect-ratio:9/17.5;">
                    <div style="display:flex;align-items:center;gap:10px;padding:34px 14px 10px;background:#075E54;color:#fff;">
                      <div id="sp-wa-avatar" style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#25D366,#128C7E);display:grid;place-items:center;font-size:0.75rem;font-weight:800;">${WA_SCENARIOS[0].initials}</div>
                      <div>
                        <div id="sp-wa-name" style="font-size:0.8rem;font-weight:700;">${WA_SCENARIOS[0].name}</div>
                        <div style="font-size:0.66rem;color:rgba(255,255,255,0.78);">en línea · Agente IA 24/7</div>
                      </div>
                    </div>
                    <div class="sp-wa-chat" id="sp-wa-chat"></div>
                    <div id="sp-wa-crm" style="padding:10px 12px;background:#111317;color:#34D399;font-size:0.7rem;font-weight:700;text-align:center;">${WA_SCENARIOS[0].crmToast}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span class="sp-eyebrow" data-sp-rv>Un agente para cada trabajo</span>
              <h2 class="sp-sec-title" data-sp-rv>Mira cómo conversa y cierra <em>en segundos.</em></h2>
              <p class="sp-sec-lead" data-sp-rv>No es un menú rígido. Entiende audio/texto, cotiza, califica presupuesto y sincroniza cada dato a tu CRM.</p>

              <div class="sp-chip-row" id="sp-wa-tabs">
                ${WA_SCENARIOS.map((s, idx) => `
                  <button type="button" class="sp-chip-btn ${idx === 0 ? 'is-active' : ''}" data-wa-idx="${idx}">${s.label}</button>
                `).join('')}
              </div>

              <div class="sp-matrix-grid">
                ${[
                  ['01', 'Agentes WhatsApp IA', 'Responde en 4s con tu catálogo, reglas de descuento y tono real.'],
                  ['02', 'Pipelines CRM', 'HubSpot, Kommo, Zoho o Pipedrive actualizados en tiempo real.'],
                  ['03', 'Make, Zapier & n8n', 'Webhooks y flujos que conectan formularios, pagos y avisos.'],
                  ['04', 'Dashboards Looker BI', 'Métricas en vivo de pauta, ventas y rendimiento por asesor.'],
                  ['05', 'Cotizadores Online', 'Calculadoras interactivas con pasarela Stripe o SPEI integrada.'],
                  ['06', 'Portales Headless', 'Áreas de clientes y seguimiento de trámites a la medida.']
                ].map(([n, t, d]) => `
                  <div class="sp-matrix-cell">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                      <span style="font-family:var(--font-display);font-size:1.35rem;font-weight:900;color:#0284C7;">${n}</span>
                      <span style="font-size:0.65rem;font-weight:800;color:#059669;background:#ECFDF5;padding:3px 8px;border-radius:999px;">24/7 API</span>
                    </div>
                    <h4 style="font-size:1.15rem;text-transform:uppercase;margin-bottom:4px;">${t}</h4>
                    <p style="font-size:0.84rem;line-height:1.48;">${d}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderTecnologiaCalculator() {
  return `
    <section class="sp-studio-band" id="sp-calc-section" style="background:#FFFFFF;">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>La verdad incómoda</span>
        <h2 class="sp-sec-title" data-sp-rv>
          <span class="sp-head-red">Contestar todo a mano quema leads.</span>
          <span class="sp-head-green">Responder en &lt;30s multiplica cierres.</span>
        </h2>
        <p class="sp-sec-lead" data-sp-rv>El 78% de los compradores elige a quien contesta primero. Simula cuánto recuperas al automatizar tu primer contacto.</p>

        <div class="sp-calc-card" data-sp-rv>
          <div class="sp-calc-sliders">
            <label class="sp-cs">
              <span class="sp-cs-top">Prospectos mensuales por WhatsApp/Web <b id="sp-tc-leads-v">450</b></span>
              <input type="range" id="sp-tc-leads" min="50" max="5000" step="25" value="450">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">Ticket promedio de venta <b id="sp-tc-tk-v">$1,800</b></span>
              <input type="range" id="sp-tc-tk" min="300" max="30000" step="100" value="1800">
            </label>
            <label class="sp-cs">
              <span class="sp-cs-top">Conversión actual contestando manual <b id="sp-tc-c1-v">5%</b></span>
              <input type="range" id="sp-tc-c1" min="1" max="15" step="1" value="5">
            </label>
            <label class="sp-cs sp-cs-rec">
              <span class="sp-cs-top">Conversión con Agente IA &lt;30s <b id="sp-tc-c2-v">12%</b></span>
              <input type="range" id="sp-tc-c2" min="4" max="25" step="1" value="12">
              <span class="sp-cs-note">★ Recomendado · tasa real al responder y dar seguimiento 24/7</span>
            </label>
          </div>

          <div class="sp-calc-vault">
            <div class="sp-calc-out">
              <span class="sp-calc-lbl">Ventas adicionales recuperadas cada mes</span>
              <div class="sp-calc-num" id="sp-tc-out">+$0</div>
              <div class="sp-calc-break" id="sp-tc-break">—</div>
            </div>
            <div class="sp-calc-cta">
              <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
                <span class="sp-spark"></span>
                <span>Automatizar mi operación →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initTecnologiaShowcase() {
  const chat = document.getElementById('sp-wa-chat');
  const tabs = Array.from(document.querySelectorAll('#sp-wa-tabs .sp-chip-btn'));
  if (chat && tabs.length) {
    let timers = [];
    const clearAll = () => { timers.forEach(clearTimeout); timers = []; };

    const playScenario = idx => {
      clearAll();
      const s = WA_SCENARIOS[idx] || WA_SCENARIOS[0];
      tabs.forEach((t, k) => t.classList.toggle('is-active', k === idx));
      document.getElementById('sp-wa-avatar').textContent = s.initials;
      document.getElementById('sp-wa-name').textContent = s.name;
      document.getElementById('sp-wa-crm').textContent = s.crmToast;
      chat.innerHTML = '';

      let elapsed = 0;
      s.steps.forEach((st, stepIdx) => {
        if (stepIdx === 0 && st.from === 'client') {
          const msg = document.createElement('div');
          msg.className = 'sp-wa-msg is-client';
          msg.innerHTML = `${st.text}<span class="sp-wa-time">Ahora ✓✓</span>`;
          chat.appendChild(msg);
          elapsed = 220;
          return;
        }
        if (st.from === 'bot' && st.typing) {
          timers.push(setTimeout(() => {
            const typ = document.createElement('div');
            typ.className = 'sp-wa-typing';
            typ.innerHTML = '<span></span><span></span><span></span>';
            chat.appendChild(typ);
            chat.scrollTop = chat.scrollHeight;
            timers.push(setTimeout(() => typ.remove(), st.typing));
          }, elapsed));
          elapsed += st.typing;
        } else {
          elapsed += st.delay || 500;
        }

        timers.push(setTimeout(() => {
          const msg = document.createElement('div');
          msg.className = `sp-wa-msg is-${st.from}`;
          msg.innerHTML = `${st.text}<span class="sp-wa-time">Ahora ✓✓</span>`;
          chat.appendChild(msg);
          chat.scrollTop = chat.scrollHeight;
        }, elapsed));
        elapsed += 180;
      });

      timers.push(setTimeout(() => playScenario((idx + 1) % WA_SCENARIOS.length), elapsed + 3800));
    };

    tabs.forEach((tab, idx) => {
      const handler = () => playScenario(idx);
      tab.addEventListener('click', handler);
      registerServiceCleanup(() => tab.removeEventListener('click', handler));
    });
    registerServiceCleanup(clearAll);
    playScenario(0);
  }

  const leads = document.getElementById('sp-tc-leads');
  const tk = document.getElementById('sp-tc-tk');
  const c1 = document.getElementById('sp-tc-c1');
  const c2 = document.getElementById('sp-tc-c2');
  const out = document.getElementById('sp-tc-out');
  const brk = document.getElementById('sp-tc-break');
  if (leads && tk && c1 && c2 && out) {
    const state = { val: 0, raf: null };
    const money = n => `$${Math.round(n).toLocaleString('es-MX')}`;
    const update = () => {
      const l = +leads.value, t = +tk.value, r1 = +c1.value, r2 = +c2.value;
      document.getElementById('sp-tc-leads-v').textContent = l.toLocaleString('es-MX');
      document.getElementById('sp-tc-tk-v').textContent = money(t);
      document.getElementById('sp-tc-c1-v').textContent = `${r1}%`;
      document.getElementById('sp-tc-c2-v').textContent = `${r2}%`;
      const o1 = l * (r1 / 100), o2 = l * (r2 / 100);
      brk.textContent = `De ${Math.round(o1)} a ${Math.round(o2)} cierres/mes (+${Math.round(Math.max(0, o2 - o1))} clientes atendidos en <30s)`;
      animateNumericReadout(out, state.val, Math.max(0, o2 - o1) * t, val => `+${money(val)}`, state);
    };
    [leads, tk, c1, c2].forEach(el => {
      el.addEventListener('input', update);
      registerServiceCleanup(() => el.removeEventListener('input', update));
    });
    update();
  }
}
