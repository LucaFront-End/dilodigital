// ================================================================
// INDIVIDUAL SERVICE VIEW — MAPS #/servicio/* ROUTES TO SPEKGEN SERVICE VIEWS
// ================================================================

import { renderCategoryView, initCategoryEvents, cleanupCategoryEvents } from './CategoryView.js';
import { renderBrandingPurchaseView, initBrandingEvents } from './BrandingPurchaseView.js';

const SERVICE_SLUG_MAP = {
  branding: 'branding-diseno',
  'branding-diseno': 'branding-diseno',
  'desarrollo-web-wix-headless': 'desarrollo-web-ecommerce',
  'desarrollo-web-ecommerce': 'desarrollo-web-ecommerce',
  'desarrollo-web': 'desarrollo-web-ecommerce',
  'web-ecommerce': 'desarrollo-web-ecommerce',
  web: 'desarrollo-web-ecommerce',
  'meta-google-ads-performance': 'marketing-digital',
  'marketing-digital': 'marketing-digital',
  marketing: 'marketing-digital',
  'produccion-audiovisual-ugc': 'produccion-digital',
  'produccion-digital': 'produccion-digital',
  produccion: 'produccion-digital',
  'seo-posicionamiento': 'seo-posicionamiento',
  seo: 'seo-posicionamiento',
  'tecnologia-soluciones': 'tecnologia-soluciones',
  tecnologia: 'tecnologia-soluciones'
};

function mapServiceSlug(serviceSlug) {
  const clean = String(serviceSlug || '').toLowerCase().trim();
  return SERVICE_SLUG_MAP[clean] || 'desarrollo-web-ecommerce';
}

export function renderServiceView(serviceSlug = 'desarrollo-web-wix-headless') {
  const mapped = mapServiceSlug(serviceSlug);
  if (mapped === 'branding-diseno') {
    return renderBrandingPurchaseView();
  }
  return renderCategoryView(mapped);
}

export function initServiceEvents(serviceSlug = 'desarrollo-web-wix-headless') {
  const mapped = mapServiceSlug(serviceSlug);
  if (mapped === 'branding-diseno') {
    initBrandingEvents();
    return;
  }
  initCategoryEvents(mapped);
}

export function cleanupServiceEvents() {
  cleanupCategoryEvents();
}
