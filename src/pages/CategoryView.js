// ================================================================
// CATEGORY VIEW — LIGHT SPEKGEN-STRUCTURED SERVICE EXPERIENCE
// Cinematic Video Stage Hero, Sticky Manifesto & Specialties,
// Unique Interactive Showcases, Calculators & 3-Card Case Pyramid
// ================================================================

import { CATEGORIES } from '../data/categories.js';
import { SERVICE_BLUEPRINTS } from '../data/serviceBlueprints.js';
import { renderFinalCta, initFinalCtaEvents } from '../components/FinalCta.js';
import { renderWebLandingView, initWebLandingEvents } from './WebLandingView.js';
import {
  renderServiceHero,
  renderWorkWall,
  renderStickyManifesto,
  renderStickySpecialties,
  renderStackingCases,
  renderFaqDirectoryAndContact,
  initServiceSharedInteractions,
  cleanupServicePage
} from '../components/service/ServiceShared.js';
import {
  renderHeroStage,
  initHeroStage,
  renderMarketingShowcase,
  renderMarketingCalculator,
  initMarketingShowcase,
  renderWebShowcase,
  renderWebCalculator,
  initWebShowcase,
  renderSeoShowcase,
  renderSeoCalculator,
  initSeoShowcase,
  renderProduccionShowcase,
  renderProduccionCalculator,
  initProduccionShowcase,
  renderTecnologiaShowcase,
  renderTecnologiaCalculator,
  initTecnologiaShowcase
} from '../components/service/ServiceShowcases.js';

function resolveCategoryBySlug(slug) {
  return CATEGORIES.find(c => c.slug === slug) || CATEGORIES[1] || CATEGORIES[0];
}

function renderBespokeShowcase(catId) {
  switch (catId) {
    case 'marketing':
      return renderMarketingShowcase();
    case 'web-ecommerce':
      return renderWebShowcase();
    case 'seo':
      return renderSeoShowcase();
    case 'produccion':
      return renderProduccionShowcase();
    case 'tecnologia':
      return renderTecnologiaShowcase();
    default:
      return '';
  }
}

function renderBespokeCalculator(catId) {
  switch (catId) {
    case 'marketing':
      return renderMarketingCalculator();
    case 'web-ecommerce':
      return renderWebCalculator();
    case 'seo':
      return renderSeoCalculator();
    case 'produccion':
      return renderProduccionCalculator();
    case 'tecnologia':
      return renderTecnologiaCalculator();
    default:
      return '';
  }
}

function initBespokeShowcase(catId) {
  switch (catId) {
    case 'marketing':
      initMarketingShowcase();
      break;
    case 'web-ecommerce':
      initWebShowcase();
      break;
    case 'seo':
      initSeoShowcase();
      break;
    case 'produccion':
      initProduccionShowcase();
      break;
    case 'tecnologia':
      initTecnologiaShowcase();
      break;
    default:
      break;
  }
}

export function renderCategoryView(slug = 'marketing-digital') {
  const category = resolveCategoryBySlug(slug);
  if (category.id === 'web-ecommerce') {
    return renderWebLandingView();
  }
  const blueprint = SERVICE_BLUEPRINTS[category.id] || SERVICE_BLUEPRINTS.marketing;

  return `
    <main class="sp-page ${blueprint.themeClass}" data-service-id="${category.id}">
      ${renderServiceHero(blueprint, renderHeroStage(category.id))}

      ${renderWorkWall(blueprint)}

      ${renderStickyManifesto(blueprint)}

      ${renderStickySpecialties(blueprint, category)}

      ${renderBespokeShowcase(category.id)}

      ${renderBespokeCalculator(category.id)}

      ${renderStackingCases(blueprint)}

      ${renderFaqDirectoryAndContact(category.id, blueprint)}

      ${renderFinalCta()}
    </main>
  `;
}

export function initCategoryEvents(slug = 'marketing-digital') {
  const category = resolveCategoryBySlug(slug);
  if (category.id === 'web-ecommerce') {
    initWebLandingEvents();
    return;
  }
  initServiceSharedInteractions();
  initHeroStage(category.id);
  initBespokeShowcase(category.id);
  initFinalCtaEvents();
}

export function cleanupCategoryEvents() {
  cleanupServicePage();
}
