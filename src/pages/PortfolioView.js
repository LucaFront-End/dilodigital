import { FEATURED_PROJECTS, PROJECTS } from '../data/projects.js';
import { sounds } from '../utils/SoundEngine.js';
import { renderFinalCta, initFinalCtaEvents } from '../components/FinalCta.js';

const groups = {
  destacados: 'Destacados',
  estudios: 'Estudios',
  tiendas: 'Tiendas',
  industria: 'Industria',
  servicios: 'Servicios',
  tecnologia: 'Tecnología',
  experiencias: 'Experiencias'
};

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function renderPortfolioView(category = 'all') {
  const filterCategory = Object.hasOwn(groups, category) ? category : 'all';
  const filteredProjects = filterCategory === 'destacados'
    ? FEATURED_PROJECTS
    : PROJECTS.filter(p => filterCategory === 'all' || p.category === filterCategory);

  return `
    <main class="page-portfolio" style="padding-top: calc(var(--header-height) + 2.5rem); padding-bottom: 0;">
      <section class="container" style="margin-bottom: 4rem;">
        <div class="cat-tag-wrap" style="margin-bottom: 1.2rem;">
          <span class="cat-diamond-dot"></span>
          <span class="cat-tag-text">PORTAFOLIO SELECCIONADO</span>
        </div>
        <h1 style="font-family: var(--sm-font-heading); font-size: clamp(2rem, 4vw, 3.8rem); font-weight: 900; line-height: 1.06; letter-spacing: -0.03em; word-spacing: normal; text-transform: uppercase; color: #141718; margin: 0 0 1rem;">
          PROYECTOS QUE <span class="cat-hero-title-accent" style="margin-left: 0.06em;">DEJAN MARCA</span>
        </h1>
        <p style="font-family: var(--sm-font-body); font-size: clamp(1.05rem, 1.25vw, 1.2rem); color: var(--text-secondary); max-width: 680px; line-height: 1.6; margin-bottom: 2.5rem;">
          Desde planear un viaje a Japón hasta probar un nuevo look. Descubre cómo diseñamos cada experiencia para escritorio y celular.
        </p>

        <!-- Filter Bar -->
        <div class="cases-filter-bar" id="portfolio-filter-bar">
          <button class="case-filter-btn ${filterCategory === 'all' ? 'is-active' : ''}" aria-pressed="${filterCategory === 'all'}" data-filter="all" data-cursor="hover">
            Todos (${PROJECTS.length})
          </button>
          ${Object.entries(groups).map(([id, label]) => `
            <button class="case-filter-btn ${filterCategory === id ? 'is-active' : ''}" aria-pressed="${filterCategory === id}" data-filter="${id}" data-cursor="hover">
              ${label}
            </button>
          `).join('')}
        </div>

        <div class="portfolio-search">
          <label>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
            </svg>
            <input type="search" aria-label="Buscar en la selección" placeholder="Buscar marca o sector" id="portfolio-search">
          </label>
          <span id="portfolio-count" role="status">${filteredProjects.length} proyectos</span>
        </div>
        <p class="portfolio-empty" hidden>Sin coincidencias en esta selección. Prueba con otro nombre o elige <a href="#/portafolio">Todos</a>.</p>

        <div class="cases-grid" id="portfolio-grid">
          ${filteredProjects.map(p => `
            <div class="case-card scale-on-hover" data-project-id="${p.id}" data-search="${normalize([p.client, p.title, p.sector, p.location, p.categoryName, ...p.tags].join(' '))}">
              <a href="#/proyecto/${p.slug || p.id}" class="case-media-box" style="display: block; text-decoration: none;" data-cursor="view">
                <img src="${p.coverImage}" alt="Sitio de ${p.title}" width="1440" height="900" loading="lazy">
                <span class="case-badge-top">${p.categoryName}</span>
              </a>
              <div class="case-body">
                <div>
                  <div class="case-client-row">
                    <span>${p.sector}</span>
                    <span>${p.location}</span>
                  </div>
                  <h4 class="case-title">
                    <a href="#/proyecto/${p.slug || p.id}" style="color: inherit; text-decoration: none;" data-cursor="view">
                      ${p.title}
                    </a>
                  </h4>
                  <p class="case-summary">${p.summary}</p>
                </div>

                <div>
                  <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.2rem;">
                    ${p.tags.map(t => `
                      <span class="badge" style="background: var(--bg-subtle); color: var(--text-secondary); font-size: 0.72rem; padding: 0.25rem 0.6rem;">
                        #${t}
                      </span>
                    `).join('')}
                  </div>

                  <a href="#/proyecto/${p.slug || p.id}" class="btn btn-outline btn-sm btn-view-project" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 0.5rem; text-decoration: none;" data-cursor="view">
                    <span>Ver proyecto</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Signature Final CTA -->
      ${renderFinalCta()}
    </main>
  `;
}

export function initPortfolioEvents() {
  initFinalCtaEvents();

  const search = document.getElementById('portfolio-search');
  const cards = Array.from(document.querySelectorAll('#portfolio-grid .case-card'));
  const count = document.getElementById('portfolio-count');
  const empty = document.querySelector('.portfolio-empty');
  search.addEventListener('input', () => {
    const words = normalize(search.value).split(/\s+/);
    let visible = 0;
    for (const card of cards) {
      card.hidden = !words.every(word => card.dataset.search.includes(word));
      if (!card.hidden) visible++;
    }
    count.textContent = visible === 1 ? '1 proyecto' : `${visible} proyectos`;
    empty.hidden = visible > 0;
  });

  const filterBtns = document.querySelectorAll('.case-filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      sounds.playClick();
      window.location.hash = filter === 'all' ? '#/portafolio' : `#/portafolio?cat=${filter}`;
    });
  });

  // Sound feedback on clicking project cards
  const projectLinks = document.querySelectorAll('.btn-view-project');
  projectLinks.forEach(link => {
    link.addEventListener('click', () => {
      sounds.playClick();
    });
  });
}
