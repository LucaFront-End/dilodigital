import { FEATURED_PROJECTS, PROJECTS } from '../data/projects.js';

function renderColumn(items, column, duration) {
  const cards = duplicate => items.map(p => `
    <a class="tst-card" href="#/proyecto/${p.slug}" ${duplicate ? 'tabindex="-1" aria-hidden="true"' : ''}>
      <img class="tst-detail" src="${p.gallery[0]}" alt="${p.galleryAlt[0]}" loading="lazy" width="1440" height="900">
      <div class="tst-card-top">
        <span class="tst-author-name">${p.client}</span>
        <span class="tst-card-badge">${p.tags[1]}</span>
      </div>
      <p class="tst-card-quote">${p.summary}</p>
      <span class="tst-author-role">Explorar proyecto ↗</span>
    </a>
  `).join('');
  return `
    <div class="tst-column tst-col-${column}" style="--col-duration:${duration}s">
      <div class="tst-column-track">${cards(false)}${cards(true)}</div>
    </div>`;
}

export function renderProjectHighlights() {
  return `
  <section class="tst-section" id="testimonios">
    <header class="tst-header">
      <div class="tst-tag-wrap">
        <span class="tst-diamond-dot"></span>
        <span class="tst-tag-text">DENTRO DEL PROYECTO</span>
      </div>
      <h2 class="tst-title">DISEÑO EN <span class="tst-title-accent">ACCIÓN.</span></h2>
      <p class="tst-subtitle">Desde comparar dos acabados hasta ubicar un taller. Así resolvimos una tarea concreta en cada sitio.</p>
      <a class="tst-trust-pill" href="#/portafolio">Ver los ${PROJECTS.length} proyectos ↗</a>
    </header>
    <div class="tst-columns-container" aria-label="Detalles del portafolio">
      ${[1, 2, 3].map((column, i) => renderColumn(FEATURED_PROJECTS.filter((_, n) => n % 3 === i), column, [30, 34, 24][i])).join('')}
    </div>
  </section>`;
}
