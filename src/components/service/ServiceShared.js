// ================================================================
// DILO DIGITAL — SHARED SPEKGEN LIGHT ARCHITECTURE & STICKY ENGINE
// Video Heroes, Work Wall, Sticky Manifesto + Word-by-Word Reveal,
// Sticky Specialties Stack + 60fps Kinetic SVGs, 3-Card Case Pyramid
// ================================================================

import { CATEGORIES } from '../../data/categories.js';
import { PROJECTS } from '../../data/projects.js';
import { SERVICE_BLUEPRINTS } from '../../data/serviceBlueprints.js';
import { SCENES as DINAMETRA_SCENES, W, H, INK, ACCENT, MINT, BLUE, draw, prog, inOut, out, fade, line, hair, mono } from '../DinametraScenes.js';

let cleanupCallbacks = [];

export function registerServiceCleanup(fn) {
  if (typeof fn === 'function') {
    cleanupCallbacks.push(fn);
  }
}

export function cleanupServicePage() {
  while (cleanupCallbacks.length > 0) {
    const fn = cleanupCallbacks.pop();
    try {
      fn();
    } catch {
      // Ignore cleanup errors on rapid route transition
    }
  }
  document.documentElement.classList.remove('sp-anim');
}

export function getServiceWhatsAppUrl(subject, categoryTitle) {
  const text = `Hola Dilo Digital, me interesa cotizar *${subject}* dentro de *${categoryTitle}*. ¿Podemos revisar mi proyecto?`;
  return `https://wa.me/525592441070?text=${encodeURIComponent(text)}`;
}

const WA_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.697c.969.529 1.777.784 2.806.784 3.18 0 5.767-2.586 5.768-5.766.001-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.505-4.479 9.984-9.969 9.984-1.748 0-3.385-.452-4.815-1.246l-5.216 1.369 1.393-5.086c-.885-1.488-1.393-3.228-1.393-5.021 0-5.505 4.479-9.984 9.969-9.984 5.505 0 10.026 4.479 10.026 9.984z"/>
  </svg>
`;

const CHECK_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
`;

function getNav3DIcon(id) {
  switch (id) {
    case 'branding': return '/images/nav-3d/palette.png';
    case 'marketing': return '/images/nav-3d/rocket.png';
    case 'web-ecommerce': return '/images/nav-3d/laptop.png';
    case 'seo': return '/images/nav-3d/search.png';
    case 'produccion': return '/images/nav-3d/clapper.png';
    case 'tecnologia': return '/images/nav-3d/robot.png';
    default: return '/images/nav-3d/sparkles.png';
  }
}

// ================================================================
// EXTRA PROCEDURAL 60FPS SVG SCENES (Complementing DinametraScenes)
// ================================================================
function drawTouchpoints(t) {
  const pCard = inOut(prog(t, 0.2, 1.4));
  const pBox = inOut(prog(t, 1.2, 2.5));
  const pFoil = prog(t, 2.6, 3.8);
  return `
    <g opacity="${fade(t, 10).toFixed(3)}">
      <rect x="110" y="95" width="210" height="130" rx="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2" ${draw(pCard)} />
      <rect x="130" y="116" width="54" height="54" rx="10" fill="${ACCENT}" fill-opacity="0.14" stroke="${ACCENT}" stroke-width="1.8" opacity="${pCard.toFixed(3)}" />
      <line x1="200" y1="128" x2="292" y2="128" ${line} stroke-opacity="0.7" ${draw(pCard)} />
      <line x1="200" y1="150" x2="270" y2="150" ${hair} ${draw(pCard)} />
      <rect x="275" y="145" width="215" height="165" rx="16" fill="#FFFFFF" stroke="${ACCENT}" stroke-width="2.5" ${draw(pBox)} />
      <path d="M275 188 H490" stroke="${INK}" stroke-opacity="0.15" stroke-width="1.5" ${draw(pBox)} />
      <circle cx="382" cy="245" r="34" fill="none" stroke="${ACCENT}" stroke-width="2.2" stroke-dasharray="4 4" opacity="${pFoil.toFixed(3)}" />
      <text x="382" y="250" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}" opacity="${pFoil.toFixed(3)}" style="${mono}">PACKAGING</text>
      <text x="300" y="375" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" fill-opacity="0.75" style="${mono}">SISTEMA GRÁFICO &amp; EMPAQUE COMERCIAL</text>
    </g>
  `;
}

function drawSeoTech(t) {
  const pBar = inOut(prog(t, 0.2, 1.5));
  const pRank = inOut(prog(t, 1.4, 2.8));
  const pulse = (t * 0.9) % 1;
  return `
    <g opacity="${fade(t, 10).toFixed(3)}">
      <rect x="95" y="74" width="410" height="44" rx="22" fill="#FFFFFF" stroke="${INK}" stroke-width="2" ${draw(pBar)} />
      <circle cx="122" cy="96" r="8" fill="none" stroke="${MINT}" stroke-width="2.2" opacity="${pBar.toFixed(3)}" />
      <line x1="145" y1="96" x2="335" y2="96" stroke="${INK}" stroke-width="2.5" stroke-opacity="0.55" ${draw(pBar)} />
      <rect x="95" y="144" width="410" height="92" rx="14" fill="#FFFFFF" stroke="${MINT}" stroke-width="2.4" ${draw(pRank)} />
      <circle cx="468" cy="172" r="${12 + pulse * 14}" fill="none" stroke="${MINT}" stroke-opacity="${(1 - pulse) * 0.45}" stroke-width="1.8" />
      <rect x="444" y="158" width="48" height="24" rx="12" fill="${MINT}" opacity="${pRank.toFixed(3)}" />
      <text x="468" y="174" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF" style="${mono}">#1</text>
      <line x1="120" y1="172" x2="360" y2="172" stroke="${BLUE}" stroke-width="3" ${draw(pRank)} />
      <line x1="120" y1="196" x2="410" y2="196" ${hair} ${draw(pRank)} />
      <rect x="95" y="254" width="410" height="58" rx="12" fill="#F8FAFC" stroke="${INK}" stroke-opacity="0.16" ${draw(pRank)} />
      <text x="300" y="375" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" fill-opacity="0.75" style="${mono}">INDEXACIÓN, SCHEMA.ORG &amp; POSICIÓN #1</text>
    </g>
  `;
}

function drawSeoGeo(t) {
  const cx = 300, cy = 195;
  const pHub = inOut(prog(t, 0.2, 1.4));
  const engines = [
    { name: 'Gemini', x: 145, y: 120, col: BLUE },
    { name: 'SearchGPT', x: 455, y: 120, col: MINT },
    { name: 'Perplexity', x: 300, y: 300, col: '#7C3AED' }
  ];
  let svg = `<g opacity="${fade(t, 10).toFixed(3)}">`;
  engines.forEach((e, i) => {
    const pL = inOut(prog(t, 1.0 + i * 0.4, 2.2 + i * 0.4));
    svg += `<line x1="${cx}" y1="${cy}" x2="${e.x}" y2="${e.y}" stroke="${e.col}" stroke-width="2" stroke-dasharray="5 5" ${draw(pL)} />`;
    svg += `<g transform="translate(${e.x},${e.y})" opacity="${pL.toFixed(3)}">
      <rect x="-52" y="-18" width="104" height="36" rx="18" fill="#FFFFFF" stroke="${e.col}" stroke-width="2" />
      <text x="0" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="${INK}" style="${mono}">${e.name}</text>
    </g>`;
  });
  svg += `<circle cx="${cx}" cy="${cy}" r="42" fill="#FFFFFF" stroke="${MINT}" stroke-width="3" ${draw(pHub)} />`;
  svg += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="${MINT}" opacity="${pHub.toFixed(3)}" style="${mono}">GEO #1</text>`;
  svg += `<text x="300" y="375" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" fill-opacity="0.75" style="${mono}">CITACIÓN EN MOTORES DE BÚSQUEDA IA</text></g>`;
  return svg;
}

function drawCinema4k(t) {
  const pFrame = inOut(prog(t, 0.2, 1.6));
  const wave = Math.sin(t * 3.5);
  return `
    <g opacity="${fade(t, 10).toFixed(3)}">
      <rect x="90" y="76" width="420" height="240" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2" ${draw(pFrame)} />
      <circle cx="132" cy="108" r="7" fill="#EF4444" opacity="${(0.5 + 0.5 * Math.abs(wave)).toFixed(2)}" />
      <text x="148" y="113" font-size="12" font-weight="800" fill="#EF4444" style="${mono}">REC 4K · 60FPS</text>
      <circle cx="300" cy="196" r="56" fill="none" stroke="#7C3AED" stroke-width="3" ${draw(pFrame)} />
      <circle cx="300" cy="196" r="32" fill="none" stroke="${ACCENT}" stroke-width="2" stroke-dasharray="4 4" ${draw(pFrame)} />
      <polygon points="291,180 291,212 318,196" fill="#7C3AED" opacity="${pFrame.toFixed(3)}" />
      <text x="300" y="375" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" fill-opacity="0.75" style="${mono}">FILMACIÓN CINEMATOGRÁFICA &amp; COLOR GRADING</text>
    </g>
  `;
}

function drawPhotoDrone(t) {
  const pCam = inOut(prog(t, 0.2, 1.6));
  const orbit = (t * 0.7) % 1;
  return `
    <g opacity="${fade(t, 10).toFixed(3)}">
      <circle cx="300" cy="192" r="${52 + orbit * 48}" fill="none" stroke="#7C3AED" stroke-opacity="${(1 - orbit) * 0.45}" stroke-width="2" />
      <rect x="170" y="112" width="260" height="164" rx="20" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4" ${draw(pCam)} />
      <circle cx="300" cy="194" r="46" fill="#F8FAFC" stroke="#7C3AED" stroke-width="2.8" ${draw(pCam)} />
      <circle cx="300" cy="194" r="20" fill="#7C3AED" fill-opacity="0.18" opacity="${pCam.toFixed(3)}" />
      <text x="300" y="375" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" fill-opacity="0.75" style="${mono}">ESTUDIO DE PRODUCTO &amp; DRONE AÉREO 4K</text>
    </g>
  `;
}

function drawUgcHooks(t) {
  const pPhone = inOut(prog(t, 0.2, 1.5));
  const hooks = [
    { y: 128, label: 'HOOK A · 3.4% CTR', w: 185 },
    { y: 188, label: 'HOOK B · 4.1% CTR', w: 215 },
    { y: 248, label: 'HOOK C · 4.6% CTR', w: 240 }
  ];
  let svg = `<g opacity="${fade(t, 10).toFixed(3)}">`;
  svg += `<rect x="112" y="74" width="128" height="232" rx="20" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4" ${draw(pPhone)} />`;
  svg += `<rect x="124" y="96" width="104" height="186" rx="12" fill="#F3E8FF" opacity="${pPhone.toFixed(3)}" />`;
  hooks.forEach((h, idx) => {
    const p = inOut(prog(t, 1.0 + idx * 0.45, 2.2 + idx * 0.45));
    svg += `<rect x="266" y="${h.y}" width="${h.w}" height="42" rx="10" fill="#FFFFFF" stroke="#7C3AED" stroke-width="2" ${draw(p)} />`;
    svg += `<text x="282" y="${h.y + 26}" font-size="12" font-weight="800" fill="${INK}" opacity="${p.toFixed(3)}" style="${mono}">${h.label}</text>`;
  });
  svg += `<text x="300" y="375" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" fill-opacity="0.75" style="${mono}">CREADORES UGC &amp; TESTING A/B EN PAUTA</text></g>`;
  return svg;
}

const ALL_KINETIC_SCENES = {
  ...DINAMETRA_SCENES,
  touchpoints: { draw: drawTouchpoints, loop: 10 },
  'seo-tech': { draw: drawSeoTech, loop: 10 },
  'seo-geo': { draw: drawSeoGeo, loop: 10 },
  'cinema-4k': { draw: drawCinema4k, loop: 10 },
  'photo-drone': { draw: drawPhotoDrone, loop: 10 },
  'ugc-hooks': { draw: drawUgcHooks, loop: 10 }
};

// ================================================================
// 1. TOP FLOATING DISCIPLINE SWITCHER
// ================================================================
export function renderServiceSwitcher(activeId) {
  return `
    <div class="sp-switcher-wrap">
      <div class="sp-wrap">
        <nav class="sp-switcher" aria-label="Cambiar de servicio">
          ${CATEGORIES.map(c => `
            <a href="#/categoria/${c.slug}" class="sp-switch-pill ${c.id === activeId ? 'is-active' : ''}" data-cursor="hover">
              <span class="sp-switch-num">${c.number}</span>
              <span>${c.shortTitle}</span>
            </a>
          `).join('')}
        </nav>
      </div>
    </div>
  `;
}

// ================================================================
// 2. SPEKGEN SKY COPY + PANORAMIC VIDEO & MOTION HERO STAGE
// ================================================================
export function renderServiceHero(blueprint, bespokeStageHtml) {
  const primaryBtn = blueprint.heroPrimaryScrollTarget
    ? `
      <button type="button" class="sp-btn-prism-light" data-sp-scroll="${blueprint.heroPrimaryScrollTarget}" data-cursor="hover">
        <span class="sp-spark" aria-hidden="true"></span>
        <span>${blueprint.heroPrimaryCta}</span>
      </button>
    `
    : `
      <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
        <span class="sp-spark" aria-hidden="true"></span>
        <span>${blueprint.heroPrimaryCta}</span>
      </button>
    `;

  const secondaryBtn = blueprint.heroSecondaryScrollTarget
    ? `
      <button type="button" class="sp-btn-glass-light" data-sp-scroll="${blueprint.heroSecondaryScrollTarget}" data-cursor="hover">
        <span>${blueprint.heroSecondaryCta}</span>
      </button>
    `
    : `
      <button type="button" class="sp-btn-glass-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
        <span>${blueprint.heroSecondaryCta}</span>
      </button>
    `;

  return `
    <header class="sp-hero sp-hero--video">
      <div class="sp-hero-media" aria-hidden="true">
        ${bespokeStageHtml}
      </div>
      <div class="sp-hero-overlay" aria-hidden="true"></div>

      <div class="sp-hero-content">
        <div class="sp-wrap">
          <div class="sp-hero-sky-copy">
            <span class="sp-eyebrow is-centered">${blueprint.eyebrow}</span>
            <h1 class="sp-hero-title">${blueprint.heroTitleHtml}</h1>
            <p class="sp-hero-lead">${blueprint.heroLeadHtml}</p>
            <div class="sp-hero-ctas">
              ${primaryBtn}
              ${secondaryBtn}
            </div>
            <p class="sp-hero-trust">${blueprint.heroTrustHtml}</p>
          </div>
        </div>
      </div>

      <div class="sp-hero-foot">
        ${renderServiceSwitcher(blueprint.id)}
        <span class="sp-hero-scroll" aria-hidden="true"><i></i>Desliza</span>
      </div>
    </header>
  `;
}

// ================================================================
// 3. DUAL-ROW WORK WALL MARQUEE (Light)
// ================================================================
export function renderWorkWall(blueprint) {
  const r1 = blueprint.wallRow1 || [];
  const r2 = blueprint.wallRow2 || [];
  if (!r1.length) return '';

  const renderTiles = items =>
    [...items, ...items]
      .map(
        item => `
          <a class="sp-ww-tile" href="${item.href}">
            <img src="${item.img}" alt="${item.cap}" loading="lazy">
            <span class="sp-ww-cap">${item.cap}</span>
          </a>
        `
      )
      .join('');

  return `
    <section class="sp-wall">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>${blueprint.wallEyebrow}</span>
        <h2 class="sp-sec-title" data-sp-rv>${blueprint.wallTitleHtml}</h2>
      </div>
      <div class="sp-ww-rows">
        <div class="sp-ww-row">
          <div class="sp-ww-track">
            <div class="sp-ww-half">${renderTiles(r1)}</div>
            <div class="sp-ww-half" aria-hidden="true">${renderTiles(r1)}</div>
          </div>
        </div>
        <div class="sp-ww-row sp-ww-row-2">
          <div class="sp-ww-track">
            <div class="sp-ww-half">${renderTiles(r2)}</div>
            <div class="sp-ww-half" aria-hidden="true">${renderTiles(r2)}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ================================================================
// 4. STICKY MANIFESTO + WORD-BY-WORD REVEAL + 2x2 PROOF BENTO
// ================================================================
export function renderStickyManifesto(blueprint) {
  return `
    <section class="sp-porque" id="sp-porque-section">
      <div class="sp-wrap">
        <div class="sp-porque-grid">
          <div class="sp-porque-left">
            <span class="sp-eyebrow">${blueprint.porqueEyebrow}</span>
            <h2 class="sp-sec-title">${blueprint.porqueTitleHtml}</h2>
            <p class="sp-word-lead" id="sp-word-lead">${blueprint.porqueManifesto}</p>
          </div>

          <div>
            <div class="sp-proof-grid" data-sp-rv>
              ${(blueprint.proofStats || []).map(st => `
                <div class="sp-proof-cell">
                  <div class="sp-proof-num">${st.num}${st.unit ? ` <em>${st.unit}</em>` : ''}</div>
                  <div class="sp-proof-lbl">${st.lbl}</div>
                  <div class="sp-proof-sub">${st.sub}</div>
                </div>
              `).join('')}
            </div>

            <div class="sp-why-mini-list">
              ${(blueprint.whyPoints || []).map(pt => `
                <div class="sp-why-mini-item" data-sp-rv>
                  <span class="sp-why-mini-dot" aria-hidden="true"></span>
                  <div>
                    <b>${pt.title}</b>
                    <span>${pt.desc}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ================================================================
// 5. STICKY-STACKING SPECIALTIES DECK + 60FPS KINETIC SVGS
// ================================================================
export function renderStickySpecialties(blueprint, category) {
  const subs = category?.subSections || [];
  if (!subs.length) return '';

  return `
    <section class="sp-spec-section" id="sp-specialties-section">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>${blueprint.specialtiesEyebrow}</span>
        <h2 class="sp-sec-title" data-sp-rv>${blueprint.specialtiesTitleHtml}</h2>

        <!-- Sticky Navigation & Progress Ribbon -->
        <div class="sp-spec-ribbon" id="sp-spec-ribbon">
          <div class="sp-spec-pills" id="sp-spec-pills">
            ${subs.map((sub, idx) => `
              <button type="button" class="sp-spec-nav-btn ${idx === 0 ? 'is-active' : ''}" data-spec-target="sp-spec-${idx}">
                <b>${String(idx + 1).padStart(2, '0')}</b>
                <span>${sub.title}</span>
              </button>
            `).join('')}
          </div>
          <div class="sp-spec-counter">
            <span id="sp-spec-curr">01</span> / ${String(subs.length).padStart(2, '0')}
          </div>
        </div>

        <!-- Sticky Stacking Cards -->
        <div class="sp-spec-track" id="sp-spec-track">
          ${subs.map((sub, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const sceneKey = blueprint.specialtyScenes?.[sub.id] || category.id;
            const routeCfg = blueprint.specialtyRoutes?.[sub.id];
            const waUrl = getServiceWhatsAppUrl(sub.title, category.title);

            return `
              <div class="sp-spec-sticky-item" id="sp-spec-${idx}" data-spec-idx="${idx}">
                <article class="sp-spec-card">
                  <div class="sp-spec-card-glow" aria-hidden="true"></div>
                  <div>
                    <span class="sp-spec-badge">${num} &middot; ${sub.highlightTag || 'MÓDULO ESPECIALIZADO'}</span>
                    <h3 class="sp-spec-title">${sub.title}</h3>
                    <p class="sp-spec-desc">${sub.description}</p>

                    <div class="sp-deliv-grid">
                      ${(sub.items || []).map(item => `
                        <div class="sp-deliv-item">
                          ${CHECK_ICON_SVG}
                          <span>${item}</span>
                        </div>
                      `).join('')}
                    </div>

                    <div class="sp-spec-actions">
                      <a href="${waUrl}" target="_blank" rel="noopener" class="sp-wa-pill" data-cursor="hover">
                        ${WA_ICON_SVG}
                        <span>Cotizar ${sub.title}</span>
                      </a>
                      ${routeCfg ? `
                        <a href="${routeCfg.href}" class="sp-btn-glass-light" style="padding: 10px 18px; font-size: 0.76rem;" data-cursor="hover">
                          <span>${routeCfg.label}</span>
                        </a>
                      ` : ''}
                    </div>
                  </div>

                  <div class="sp-kinetic-frame">
                    <svg class="sp-kinetic-svg" data-kinetic-scene="${sceneKey}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${sub.title}">
                      <g class="sp-kinetic-layer"></g>
                    </svg>
                  </div>
                </article>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

// ================================================================
// 6. 3-CARD PROGRESSIVE STICKY CASE STUDY PYRAMID
// ================================================================
export function renderStackingCases(blueprint) {
  const matched = (blueprint.projectIds || [])
    .map(id => PROJECTS.find(p => p.id === id))
    .filter(Boolean);

  if (!matched.length) return '';

  return `
    <section class="sp-stack-section" id="sp-cases-section">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>${blueprint.casesEyebrow}</span>
        <h2 class="sp-sec-title" data-sp-rv>${blueprint.casesTitleHtml}</h2>

        <div class="sp-stack-list">
          ${matched.map((p, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const side1 = p.gallery?.[0] || p.coverImage;
            const side2 = p.gallery?.[1] || p.coverImage;
            return `
              <article class="sp-pcard" data-sp-stack>
                <div class="sp-pcard-head">
                  <span class="sp-pcard-num">${num}</span>
                  <div>
                    <span class="sp-pcard-label">${p.sector} &middot; ${p.location}</span>
                    <h3 class="sp-pcard-name">${p.title}</h3>
                    <p class="sp-pcard-desc">${p.summary}</p>
                    <div class="sp-pcard-metrics">
                      ${(p.metrics || []).map(m => `
                        <span class="sp-pcard-metric"><b>${m.value}</b> ${m.label}</span>
                      `).join('')}
                    </div>
                  </div>
                  <a href="#/proyecto/${p.slug}" class="sp-pcard-btn" data-cursor="explore">Ver caso →</a>
                </div>

                <div class="sp-pcard-grid">
                  <div class="sp-pcard-side">
                    <figure class="sp-pcard-fig"><img src="${side1}" alt="${p.title} detalle 1" loading="lazy"></figure>
                    <figure class="sp-pcard-fig"><img src="${side2}" alt="${p.title} detalle 2" loading="lazy"></figure>
                  </div>
                  <figure class="sp-pcard-fig sp-pcard-fig--hero"><img src="${p.coverImage}" alt="${p.title}" loading="lazy"></figure>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

// ================================================================
// 7. FAQ ACCORDION + NUMBERED DISCIPLINES DIRECTORY + CONTACT SPLIT
// ================================================================
export function renderFaqDirectoryAndContact(activeId, blueprint) {
  const otherServices = CATEGORIES.filter(c => c.id !== activeId);
  const waDirect = getServiceWhatsAppUrl('Asesoría Directa', blueprint.shortName);

  return `
    <section class="sp-section" style="background:#FFFFFF;border-bottom:1px solid var(--sp-line);">
      <div class="sp-wrap" style="max-width:960px;">
        <span class="sp-eyebrow" data-sp-rv>Preguntas frecuentes</span>
        <h2 class="sp-sec-title" data-sp-rv>Dudas reales, <span class="sp-dim">respuestas claras.</span></h2>

        <div class="sp-faq-list" data-sp-rv>
          ${(blueprint.faqs || []).map(f => `
            <details>
              <summary>${f.q}</summary>
              <p>${f.a}</p>
            </details>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sp-section" style="background:var(--sp-bg);border-bottom:1px solid var(--sp-line);">
      <div class="sp-wrap">
        <span class="sp-eyebrow" data-sp-rv>Ecosistema integrado Dilo</span>
        <h2 class="sp-sec-title" data-sp-rv>Otras disciplinas <span class="sp-dim">del estudio.</span></h2>

        <div class="sp-dir-rows">
          ${otherServices.map(cat => `
            <a href="#/categoria/${cat.slug}" class="sp-dir-row" data-sp-rv data-cursor="hover">
              <span class="sp-dir-num">${cat.number}</span>
              <img src="${getNav3DIcon(cat.id)}" alt="" class="sp-dir-3d" loading="lazy">
              <div>
                <div class="sp-dir-name">${cat.title}</div>
                <p class="sp-dir-desc">${cat.concept}</p>
              </div>
              <span class="sp-dir-arrow" aria-hidden="true">→</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sp-section" style="background:var(--sp-tint);padding-bottom:24px;">
      <div class="sp-wrap">
        <div class="sp-contact-split" data-sp-rv>
          <div>
            <span class="sp-eyebrow">Contacto directo · CDMX</span>
            <h2 class="sp-sec-title" style="font-size:clamp(1.55rem,2.9vw,2.6rem);">${blueprint.bandTitleHtml}</h2>
            <p class="sp-sec-lead" style="margin-top:14px;">${blueprint.bandLead}</p>
            <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;">
              ${blueprint.bandScrollTarget ? `
                <button type="button" class="sp-btn-prism-light" data-sp-scroll="${blueprint.bandScrollTarget}" data-cursor="hover">
                  <span class="sp-spark"></span>
                  <span>${blueprint.bandCtaLabel}</span>
                </button>
              ` : `
                <button type="button" class="sp-btn-prism-light" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
                  <span class="sp-spark"></span>
                  <span>${blueprint.bandCtaLabel}</span>
                </button>
              `}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;">
            <a href="${waDirect}" target="_blank" rel="noopener" class="sp-ch-row" data-cursor="hover">
              <span class="sp-ch-ico">W</span>
              <div>
                <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--sp-ink-soft);">WhatsApp Directo · &lt; 15 min</div>
                <div style="font-weight:700;color:var(--sp-ink);">+52 55 9244 1070 · CDMX</div>
              </div>
            </a>
            <button type="button" class="sp-ch-row" style="text-align:left;width:100%;" onclick="window.dispatchEvent(new CustomEvent('open-cotizador-modal'))" data-cursor="cotizar">
              <span class="sp-ch-ico">⚡</span>
              <div>
                <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--sp-ink-soft);">Cotizador Interactivo</div>
                <div style="font-weight:700;color:var(--sp-ink);">Presupuesto estimado en 60 segundos</div>
              </div>
            </button>
            <a href="#/registro-marca" class="sp-ch-row" data-cursor="hover">
              <span class="sp-ch-ico">®</span>
              <div>
                <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--sp-ink-soft);">Blindaje Legal Online</div>
                <div style="font-weight:700;color:var(--sp-ink);">Escáner fonético de marca ante el IMPI</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ================================================================
// SHARED STICKY & ANIMATION ENGINE
// ================================================================
export function initServiceSharedInteractions() {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0. Center active pill inside mobile switcher
  const switcher = document.querySelector('.sp-switcher');
  const activePill = switcher?.querySelector('.sp-switch-pill.is-active');
  if (switcher && activePill) {
    switcher.scrollLeft = Math.max(0, activePill.offsetLeft - switcher.clientWidth / 2 + activePill.clientWidth / 2);
  }

  // 1. Scroll Reveal
  const revealEls = Array.from(document.querySelectorAll('.sp-page [data-sp-rv]'));
  if (!reduceMotion && 'IntersectionObserver' in window && revealEls.length > 0) {
    document.documentElement.classList.add('sp-anim');
    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(el => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < vh * 1.04) {
          el.classList.add('is-in');
        }
      });
    };
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min((i % 4) * 35, 110)}ms`;
      io.observe(el);
    });
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    registerServiceCleanup(() => {
      io.disconnect();
      window.removeEventListener('scroll', revealVisible);
    });
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  // 2. Hero Panoramic Stage Scroll-Expansion
  const heroStage = document.getElementById('sp-hero-stage');
  if (heroStage && !reduceMotion) {
    let hRaf = null;
    const updateHero = () => {
      hRaf = null;
      if (window.innerWidth <= 768) {
        heroStage.style.width = '';
        heroStage.style.borderRadius = '';
        return;
      }
      const r = heroStage.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progVal = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / (vh * 0.45)));
      const wPct = 94 + progVal * 6;
      const rad = 30 - progVal * 10;
      heroStage.style.width = `${wPct.toFixed(2)}%`;
      heroStage.style.borderRadius = `${rad.toFixed(1)}px`;
    };
    const onScrollHero = () => {
      if (!hRaf) hRaf = requestAnimationFrame(updateHero);
    };
    window.addEventListener('scroll', onScrollHero, { passive: true });
    updateHero();

    // Damped pointer parallax inside hero (desktop only)
    const heroEl = document.querySelector('.sp-hero');
    let pRaf = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const stepParallax = () => {
      pRaf = null;
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      heroStage.style.setProperty('--sp-mx', cx.toFixed(3));
      heroStage.style.setProperty('--sp-my', cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.005 || Math.abs(ty - cy) > 0.005) {
        pRaf = requestAnimationFrame(stepParallax);
      }
    };
    const onHeroMove = e => {
      if (window.innerWidth <= 900) return;
      const rect = heroStage.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2));
      if (!pRaf) pRaf = requestAnimationFrame(stepParallax);
    };
    const onHeroLeave = () => {
      tx = 0;
      ty = 0;
      if (!pRaf) pRaf = requestAnimationFrame(stepParallax);
    };
    heroEl?.addEventListener('mousemove', onHeroMove, { passive: true });
    heroEl?.addEventListener('mouseleave', onHeroLeave, { passive: true });

    registerServiceCleanup(() => {
      window.removeEventListener('scroll', onScrollHero);
      heroEl?.removeEventListener('mousemove', onHeroMove);
      heroEl?.removeEventListener('mouseleave', onHeroLeave);
      if (hRaf) cancelAnimationFrame(hRaf);
      if (pRaf) cancelAnimationFrame(pRaf);
    });
  }

  // 3. Word-by-Word Scroll Illumination (#sp-word-lead)
  const wordEl = document.getElementById('sp-word-lead');
  if (wordEl && wordEl.textContent.trim()) {
    const words = wordEl.textContent.trim().split(/\s+/);
    wordEl.textContent = '';
    const spans = words.map(w => {
      const s = document.createElement('span');
      s.textContent = w;
      if (reduceMotion) s.style.opacity = '1';
      wordEl.appendChild(s);
      return s;
    });

    if (!reduceMotion) {
      let wRaf = null;
      const lightUp = () => {
        wRaf = null;
        const r = wordEl.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const start = vh * 0.85;
        const end = vh * 0.28;
        const p = Math.max(0, Math.min(1, (start - r.top) / (start - end)));
        const litCount = Math.max(3, Math.round(p * spans.length));
        for (let i = 0; i < spans.length; i++) {
          spans[i].style.opacity = i < litCount ? '1' : '0.22';
        }
      };
      const onScrollWords = () => {
        if (!wRaf) wRaf = requestAnimationFrame(lightUp);
      };
      window.addEventListener('scroll', onScrollWords, { passive: true });
      lightUp();
      registerServiceCleanup(() => {
        window.removeEventListener('scroll', onScrollWords);
        if (wRaf) cancelAnimationFrame(wRaf);
      });
    }
  }

  // 4. Sticky Specialties Stack Tracking & Kinetic 60fps SVG Loop
  const specItems = Array.from(document.querySelectorAll('.sp-spec-sticky-item'));
  const specNavBtns = Array.from(document.querySelectorAll('#sp-spec-pills .sp-spec-nav-btn'));
  const specCurrEl = document.getElementById('sp-spec-curr');

  if (specItems.length > 0) {
    specNavBtns.forEach((btn, idx) => {
      const onClick = () => {
        const target = document.getElementById(`sp-spec-${idx}`);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      };
      btn.addEventListener('click', onClick);
      registerServiceCleanup(() => btn.removeEventListener('click', onClick));
    });

    if (!reduceMotion) {
      let spRaf = null;
      const updateSpecs = () => {
        spRaf = null;
        if (window.innerWidth <= 900) {
          specItems.forEach(item => {
            item.style.transform = '';
            item.classList.remove('is-active');
          });
          return;
        }
        const n = specItems.length;
        const vh = window.innerHeight || 900;
        let activeIdx = 0;

        for (let i = 0; i < n; i++) {
          const el = specItems[i];
          const r = el.getBoundingClientRect();
          const stickTop = 136 + i * 16;
          const past = Math.max(0, stickTop - r.top);
          const progVal = Math.max(0, Math.min(1, past / (vh * 0.5)));
          const scale = 1 - (n - 1 - i) * 0.03 * progVal;
          el.style.transform = `scale(${scale.toFixed(4)})`;
          if (r.top <= stickTop + 60 && r.bottom > 220) activeIdx = i;
        }

        specItems.forEach((el, idx) => el.classList.toggle('is-active', idx === activeIdx));
        specNavBtns.forEach((btn, idx) => btn.classList.toggle('is-active', idx === activeIdx));
        if (specCurrEl) specCurrEl.textContent = String(activeIdx + 1).padStart(2, '0');
      };

      const onScrollSpecs = () => {
        if (!spRaf) spRaf = requestAnimationFrame(updateSpecs);
      };
      window.addEventListener('scroll', onScrollSpecs, { passive: true });
      updateSpecs();
      registerServiceCleanup(() => {
        window.removeEventListener('scroll', onScrollSpecs);
        if (spRaf) cancelAnimationFrame(spRaf);
      });
    }
  }

  // Shared IntersectionObserver-gated rAF loop for kinetic SVGs
  const svgNodes = Array.from(document.querySelectorAll('.sp-kinetic-svg[data-kinetic-scene]'));
  if (svgNodes.length > 0) {
    const visibleSet = new Set();
    const layers = svgNodes.map(svg => ({
      svg,
      layer: svg.querySelector('.sp-kinetic-layer'),
      scene: ALL_KINETIC_SCENES[svg.getAttribute('data-kinetic-scene')] || ALL_KINETIC_SCENES.branding
    }));

    // Draw initial crisp frame at t=4.2s immediately
    layers.forEach(item => {
      if (item.layer && item.scene) {
        item.layer.innerHTML = item.scene.draw(4.2);
      }
    });

    if (!reduceMotion && 'IntersectionObserver' in window) {
      let animRaf = null;
      const startTs = performance.now();

      const tick = now => {
        const elapsed = (now - startTs) / 1000;
        layers.forEach(item => {
          if (!visibleSet.has(item.svg) || !item.layer || !item.scene) return;
          const t = (elapsed + 2.5) % item.scene.loop;
          item.layer.innerHTML = item.scene.draw(t);
        });
        if (visibleSet.size > 0) {
          animRaf = requestAnimationFrame(tick);
        } else {
          animRaf = null;
        }
      };

      const svgIo = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) visibleSet.add(entry.target);
            else visibleSet.delete(entry.target);
          });
          if (visibleSet.size > 0 && !animRaf) {
            animRaf = requestAnimationFrame(tick);
          }
        },
        { threshold: 0.05 }
      );

      svgNodes.forEach(s => svgIo.observe(s));
      registerServiceCleanup(() => {
        svgIo.disconnect();
        if (animRaf) cancelAnimationFrame(animRaf);
      });
    }
  }

  // 5. Sticky 3-Card Case Pyramid Scaling & Glow
  const stackCards = Array.from(document.querySelectorAll('.sp-page [data-sp-stack]'));
  if (stackCards.length > 0 && !reduceMotion) {
    let cRaf = null;
    const updateStack = () => {
      cRaf = null;
      if (window.innerWidth <= 820) {
        stackCards.forEach(card => {
          card.style.transform = '';
          card.classList.remove('is-active');
        });
        return;
      }
      const n = stackCards.length;
      const vh = window.innerHeight || 900;
      let activeIdx = -1;
      for (let i = 0; i < n; i++) {
        const card = stackCards[i];
        const r = card.getBoundingClientRect();
        const stickTop = 94 + i * 28;
        const past = Math.max(0, stickTop - r.top);
        const p = Math.max(0, Math.min(1, past / (vh * 0.55)));
        const scale = 1 - (n - 1 - i) * 0.032 * p;
        card.style.transform = `scale(${scale.toFixed(4)})`;
        if (r.top <= stickTop + 44 && r.bottom > 220) activeIdx = i;
      }
      stackCards.forEach((card, idx) => card.classList.toggle('is-active', idx === activeIdx));
    };
    const onScrollCases = () => {
      if (!cRaf) cRaf = requestAnimationFrame(updateStack);
    };
    window.addEventListener('scroll', onScrollCases, { passive: true });
    updateStack();
    registerServiceCleanup(() => {
      window.removeEventListener('scroll', onScrollCases);
      if (cRaf) cancelAnimationFrame(cRaf);
    });
  }

  // 6. Hash-safe smooth scroll buttons ([data-sp-scroll])
  const scrollBtns = Array.from(document.querySelectorAll('.sp-page [data-sp-scroll]'));
  scrollBtns.forEach(btn => {
    const handler = e => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-sp-scroll');
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        const top = targetEl.getBoundingClientRect().top + window.scrollY - 92;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    };
    btn.addEventListener('click', handler);
    registerServiceCleanup(() => btn.removeEventListener('click', handler));
  });
}

export function animateNumericReadout(el, fromVal, toVal, formatter, stateRef) {
  if (!el) return;
  if (stateRef.raf) cancelAnimationFrame(stateRef.raf);

  el.classList.remove('is-pop');
  void el.offsetWidth;
  el.classList.add('is-pop');

  const start = fromVal;
  const startTime = performance.now();
  const duration = 500;

  const step = now => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + (toVal - start) * eased;
    el.textContent = formatter(current);
    if (progress < 1) {
      stateRef.raf = requestAnimationFrame(step);
    } else {
      stateRef.val = toVal;
      el.textContent = formatter(toVal);
      stateRef.raf = null;
    }
  };

  stateRef.raf = requestAnimationFrame(step);
}
