// ================================================================
// INDIVIDUAL SERVICE VIEW — MAPS #/servicio/* ROUTES TO SPEKGEN SERVICE VIEWS
// ================================================================

import { renderCategoryView, initCategoryEvents, cleanupCategoryEvents } from './CategoryView.js';

const SERVICE_SLUG_MAP = {
  'desarrollo-web-wix-headless': 'desarrollo-web-ecommerce',
  'meta-google-ads-performance': 'marketing-digital',
  'produccion-audiovisual-ugc': 'produccion-digital',
  'seo-posicionamiento': 'seo-posicionamiento',
  'tecnologia-soluciones': 'tecnologia-soluciones'
};

function mapServiceSlug(serviceSlug) {
  return SERVICE_SLUG_MAP[serviceSlug] || 'desarrollo-web-ecommerce';
}

export function renderServiceView(serviceSlug = 'desarrollo-web-wix-headless') {
  return renderCategoryView(mapServiceSlug(serviceSlug));
}

export function initServiceEvents(serviceSlug = 'desarrollo-web-wix-headless') {
  initCategoryEvents(mapServiceSlug(serviceSlug));
}

export function cleanupServiceEvents() {
  cleanupCategoryEvents();
}
