// ================================================================
// DILO DIGITAL — SPEKGEN-STRUCTURED LIGHT SERVICE BLUEPRINTS
// 6 Distinct Disciplines: Sky+Video Heroes, Work Walls, Sticky Manifestos,
// Kinetic Specialties, 3-Card Case Pyramids, & Tailored FAQs
// ================================================================

export const SERVICE_BLUEPRINTS = {
  branding: {
    id: 'branding',
    slug: 'branding-diseno',
    themeClass: 'sp-theme-branding',
    number: '01',
    shortName: 'Branding',
    eyebrow: 'Servicio 01 · Branding & Blindaje Legal IMPI',
    heroTitleHtml: 'Tu marca no debería<br>parecer <em>una más.</em>',
    heroLeadHtml:
      'Creamos tu marca, construimos su identidad visual y la blindamos ante el IMPI. Sistemas gráficos hechos para <strong>cobrar más, vender mejor y perdurar</strong>.',
    heroPrimaryCta: 'Ver paquetes y precios →',
    heroPrimaryScrollTarget: 'seccion-paquetes-branding',
    heroSecondaryCta: 'Explorar identidad viva',
    heroSecondaryScrollTarget: 'sp-showcase-main',
    heroTrustHtml:
      '<strong>+140 marcas registradas</strong> ante el IMPI · <strong>98.4% viabilidad positiva</strong> · Sprints desde 7 días.',

    wallEyebrow: 'Nuestro trabajo en real',
    wallTitleHtml: 'Identidades, empaques y registros <span class="sp-dim">en producción.</span>',
    wallRow1: [
      { img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', cap: 'Aurora · Alta Joyería' },
      { img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', cap: 'Nómada · Specialty Coffee' },
      { img: '/images/heroes/hero-branding.jpg', cap: 'Dirección de Arte' },
      { img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', cap: 'Vesta Living · Editorial' }
    ],
    wallRow2: [
      { img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80', cap: 'Manuales de Marca' },
      { img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80', cap: 'Packaging Compostable' },
      { img: '/images/ads/ad-vesta.jpg', cap: 'Blindaje Legal IMPI' },
      { img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', cap: 'Experiencia Retail' }
    ],

    porqueEyebrow: 'Por qué Dilo Branding',
    porqueTitleHtml: 'No hacemos logos bonitos.<br><span class="sp-dim">Construimos activos que valen.</span>',
    porqueManifesto:
      'Un despacho tradicional entrega un archivo suelto y desaparece; un despacho legal no entiende tu producto. Aquí estrategia comercial, retícula visual y registro oficial ante el IMPI operan bajo el mismo equipo — sin plantillas, sin rodeos y con cesión total de derechos.',
    proofStats: [
      { num: '+140', lbl: 'Marcas protegidas', sub: 'Expedientes concedidos ante el IMPI' },
      { num: '98.4%', lbl: 'Viabilidad positiva', sub: 'Dictamen fonético previo en 24h' },
      { num: '15d', lbl: 'Sprint identidad', sub: 'De concepto a manual completo' },
      { num: '10', unit: 'años', lbl: 'Exclusividad legal', sub: 'Blindaje territorial en México' }
    ],
    whyPoints: [
      { title: '0% plantillas genéricas', desc: 'Cada signo, retícula áurea y paleta cromática se construye a medida.' },
      { title: 'Precio cerrado y CFDI deducible', desc: 'Sabes exactamente cuánto inviertes y qué recibes desde el día uno.' },
      { title: 'Listo para imprenta, web y pauta', desc: 'Entregables en AI, SVG, Figma, Pantone y papelería lista para escalar.' }
    ],

    specialtiesEyebrow: 'Especialidades incluidas',
    specialtiesTitleHtml: 'Todo lo que necesita tu marca <span class="sp-dim">para cobrar más.</span>',
    specialtyScenes: {
      'branding-core': 'branding',
      'diseno-grafico': 'touchpoints',
      'registro-impi': 'registro-marca'
    },
    specialtyRoutes: {
      'registro-impi': { href: '#/registro-marca', label: 'Escanear marca ante IMPI →' }
    },

    casesEyebrow: 'Casos en producción',
    casesTitleHtml: 'Marcas que ya dominan <span class="sp-dim">su categoría.</span>',
    projectIds: ['case-aurora', 'case-nomada', 'case-lumina'],

    faqs: [
      {
        q: '¿Qué pasa si mi marca ya existe o tiene riesgo ante el IMPI?',
        a: 'Antes de registrar, realizamos una búsqueda fonética y figurativa oficial en las 45 clases NIZA. Si detectamos riesgo, te proponemos ajustes estratégicos antes de pagar derechos ante el instituto.'
      },
      {
        q: '¿Entregan los archivos editables y la cesión de derechos?',
        a: 'Sí. Al finalizar recibes la carpeta maestra con vectores AI, SVG, EPS, PDF, fuentes, paleta HEX/RGB/CMYK/Pantone y la cesión patrimonial completa a favor de tu empresa.'
      },
      {
        q: '¿Puedo contratar solo el branding o incluir el registro IMPI en combo?',
        a: 'Ambos. Nuestro paquete Flagship ya incluye el trámite IMPI sin costo extra, y en Starter o Ecosistema 360° puedes activarlo como complemento con descuento.'
      },
      {
        q: '¿Cómo funciona el esquema de pago 50/50 o de contado?',
        a: 'Puedes apartar tu arranque con el 50% de anticipo y liquidar el otro 50% al aprobar tu manual final, o pagar 100% de contado con 5% de descuento directo.'
      }
    ],

    bandTitleHtml: 'Deja de competir<br><span class="sp-dim">por precio.</span>',
    bandLead: 'Configura tu paquete de branding arriba o agenda una sesión directa en CDMX.',
    bandCtaLabel: 'Elegir paquete de marca →',
    bandScrollTarget: 'seccion-paquetes-branding'
  },

  marketing: {
    id: 'marketing',
    slug: 'marketing-digital',
    themeClass: 'sp-theme-marketing',
    number: '02',
    shortName: 'Marketing Digital',
    eyebrow: 'Servicio 02 · Performance Ads · Meta · Google · TikTok',
    heroTitleHtml: 'Gastar en anuncios<br>no es <em>vender.</em>',
    heroLeadHtml:
      'Boostear publicaciones solo compra likes. Construimos <strong>arquitecturas de pauta medidas a ROAS y facturación</strong>, con creativos de alto enganche y optimización diaria.',
    heroPrimaryCta: 'Calificar mi pauta ahora →',
    heroPrimaryScrollTarget: 'sp-showcase-main',
    heroSecondaryCta: 'Calcular mi retorno',
    heroSecondaryScrollTarget: 'sp-calc-section',
    heroTrustHtml:
      '<strong>4.8x ROAS promedio</strong> en Meta &amp; Google Ads · <strong>+380K leads</strong> · <strong>$12M+ MXN</strong> en ventas generadas.',

    wallEyebrow: 'Campañas vivas',
    wallTitleHtml: 'Creativos y embudos que ya <span class="sp-dim">regresan dinero.</span>',
    wallRow1: [
      { img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80', cap: 'FitFuel · ROAS 5.4x' },
      { img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', cap: 'Vesta · Google Shopping' },
      { img: '/images/heroes/hero-marketing.jpg', cap: 'Escala Multi-Canal' },
      { img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', cap: 'Nómada · TikTok Ads' }
    ],
    wallRow2: [
      { img: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=900&q=80', cap: 'Hooks UGC Directos' },
      { img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80', cap: 'Retargeting Dinámico' },
      { img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80', cap: 'Prospección B2B' },
      { img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80', cap: 'Funnels WhatsApp' }
    ],

    porqueEyebrow: 'Por qué Dilo Ads',
    porqueTitleHtml: 'No vendemos likes.<br><span class="sp-dim">Optimizamos margen neto.</span>',
    porqueManifesto:
      'El 90% de las empresas presiona el botón promocionar sin embudo, sin API de conversiones y sin testing creativo. En Dilo conectamos pauta, creativos que frenan el scroll, landings rápidas y seguimiento por WhatsApp CRM para rastrear cada peso hasta la venta.',
    proofStats: [
      { num: '4.8x', lbl: 'ROAS promedio', sub: 'En cuentas activas Meta & Google' },
      { num: '+380K', lbl: 'Leads calificados', sub: 'Captados en B2B y D2C México' },
      { num: '-38%', lbl: 'Reducción CPA', sub: 'Mediante testing semanal de hooks' },
      { num: '24/7', lbl: 'Monitoreo activo', sub: 'Dashboards en vivo en Looker' }
    ],
    whyPoints: [
      { title: 'Atribución real hasta la venta', desc: 'CAPI, UTMs y eventos conectados a Stripe, Shopify o WhatsApp CRM.' },
      { title: 'Creativos frescos cada semana', desc: 'Nunca dejamos que tus anuncios se quemen con la misma imagen meses.' },
      { title: 'Tus cuentas siempre son tuyas', desc: 'Operamos sobre tu Business Manager y tu Google Ads con total transparencia.' }
    ],

    specialtiesEyebrow: 'Qué ejecutamos',
    specialtiesTitleHtml: 'Arquitectura completa <span class="sp-dim">de adquisición.</span>',
    specialtyScenes: {
      'estrategia-mkt': 'marketing',
      'publicidad-pauta': 'reportes',
      'social-media-automation': 'automatizacion'
    },

    casesEyebrow: 'Pruebas reales',
    casesTitleHtml: 'Marcas que escalan con <span class="sp-dim">pauta rentable.</span>',
    projectIds: ['case-fitfuel', 'case-vesta', 'case-nomada'],

    faqs: [
      {
        q: '¿Cuál es la inversión mínima recomendada en pauta publicitaria?',
        a: 'Recomendamos partir desde $10,000 a $15,000 MXN mensuales en medios para tener volumen estadístico suficiente en Meta o Google Ads y optimizar costos por adquisición desde el primer mes.'
      },
      {
        q: '¿Ustedes producen los anuncios o tengo que enviarlos yo?',
        a: 'Nosotros diseñamos la matriz de creativos, copys y variaciones de anuncio. Si además requieres rodaje 4K o creadores UGC, lo integramos en el mismo sprint.'
      },
      {
        q: '¿En cuánto tiempo se ven los primeros resultados medibles?',
        a: 'La arquitectura, píxeles y primeras campañas salen en vivo en los primeros 7 días. Entre la semana 2 y 4 calibramos ganadores para escalar presupuesto con ROAS positivo.'
      },
      {
        q: '¿Trabajan campañas directas a WhatsApp y también a Ecommerce?',
        a: 'Sí. Diseñamos tanto flujos directos a WhatsApp Business con calificación automatizada como campañas de catálogo y Search para tiendas en línea.'
      }
    ],

    bandTitleHtml: 'Deja de adivinar<br><span class="sp-dim">con tu presupuesto.</span>',
    bandLead: 'Cotiza tu plan de Performance Ads o agenda una auditoría de tu cuenta actual.',
    bandCtaLabel: 'Cotizar campaña de Ads →'
  },

  'web-ecommerce': {
    id: 'web-ecommerce',
    slug: 'desarrollo-web-ecommerce',
    themeClass: 'sp-theme-web',
    number: '03',
    shortName: 'Desarrollo Web',
    eyebrow: 'Servicio 03 · Wix Headless · Vite + React · Ecommerce',
    heroTitleHtml: 'Tu sitio<br>debería <em>vender.</em>',
    heroLeadHtml:
      'Si tu página no genera clientes, es un gasto —no una inversión. Construimos <strong>plataformas Headless y tiendas en línea</strong> en 0.8s pensadas para convertir visitas en ventas.',
    heroPrimaryCta: 'Cotizar plataforma web →',
    heroPrimaryScrollTarget: null,
    heroSecondaryCta: 'Ver los 3 niveles',
    heroSecondaryScrollTarget: 'sp-showcase-main',
    heroTrustHtml:
      '<strong>0.8s carga FCP</strong> · <strong>99.9% uptime Headless</strong> · <strong>+120 sitios y tiendas</strong> lanzadas en México.',

    wallEyebrow: 'Sitios en producción',
    wallTitleHtml: 'Velocidad extrema y diseño <span class="sp-dim">que cierra ventas.</span>',
    wallRow1: [
      { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', cap: 'Lúmina · 0.7s FCP' },
      { img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', cap: 'Vesta · Visualizador 3D' },
      { img: '/images/heroes/hero-web.jpg', cap: 'Arquitectura Vite' },
      { img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', cap: 'Nómada · Suscripciones' }
    ],
    wallRow2: [
      { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80', cap: 'UX Mobile Nativa' },
      { img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80', cap: 'PageSpeed 100/100' },
      { img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=80', cap: 'Cotizador Paramétrico' },
      { img: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80', cap: 'Checkout Stripe + SPEI' }
    ],

    porqueEyebrow: 'Por qué Headless Dilo',
    porqueTitleHtml: 'No te entregamos un sitio lento.<br><span class="sp-dim">Construimos tu mejor vendedor.</span>',
    porqueManifesto:
      'Las plantillas pesadas tardan 4 segundos en abrir en celular y matan la conversión de tus anuncios. Combinamos la facilidad de editar tus contenidos en Wix Studio con un frontend desacoplado en Vite que carga en menos de un segundo y guía al comprador directo al pago o WhatsApp.',
    proofStats: [
      { num: '0.8s', lbl: 'Carga promedio FCP', sub: 'Core Web Vitals en verde móvil' },
      { num: '99.9%', lbl: 'Uptime Headless', sub: 'Infraestructura Cloud CDN global' },
      { num: '+120', lbl: 'Sitios lanzados', sub: 'Corporativos, B2B y Ecommerce' },
      { num: '4', unit: 'sem', lbl: 'De Figma a vivo', sub: 'Sprint de entrega garantizado' }
    ],
    whyPoints: [
      { title: 'Pasarelas completas para México', desc: 'Stripe, Mercado Pago, PayPal, SPEI, OXXO y hasta 12 Meses sin Intereses.' },
      { title: 'Editable por tu equipo sin código', desc: 'Actualiza precios, banners y productos desde el panel visual de Wix Studio.' },
      { title: 'El código y dominio son 100% tuyos', desc: 'Sin rentas ocultas ni candados de agencia: propiedad total desde el día uno.' }
    ],

    specialtiesEyebrow: 'Qué construimos',
    specialtiesTitleHtml: 'Todo pensado <span class="sp-dim">para convertir.</span>',
    specialtyScenes: {
      'diseno-web-ux': 'web-ecommerce',
      'ecommerce-platforms': 'marketing',
      'headless-integrations': 'automatizacion'
    },

    casesEyebrow: 'Pruebas en vivo',
    casesTitleHtml: 'Plataformas que ya <span class="sp-dim">facturan 24/7.</span>',
    projectIds: ['case-lumina', 'case-vesta', 'case-nomada'],

    faqs: [
      {
        q: '¿Por qué Wix Headless + Vite es mejor que una plantilla tradicional?',
        a: 'Porque separas la gestión de contenido (muy fácil de usar en Wix Studio) de la capa visual (renderizada en Vite/React sobre CDN global), logrando tiempos de carga de 0.7s y libertad total de diseño.'
      },
      {
        q: '¿También desarrollan en Shopify o WordPress si ya lo uso?',
        a: 'Sí. Integramos y optimizamos tiendas existentes en Shopify, WooCommerce y Wix Studio, o migramos tu catálogo a arquitectura Headless sin perder tu posicionamiento SEO.'
      },
      {
        q: '¿Incluye pasarelas de pago y paqueterías de México?',
        a: 'Sí. Configuramos Stripe, Mercado Pago, PayPal, transferencias SPEI y pagos en OXXO, además de guías automáticas con Skydropx o Envia.com.'
      },
      {
        q: '¿En cuánto tiempo queda lista mi nueva plataforma?',
        a: 'Un sitio corporativo o landing de conversión se entrega en 2 a 4 semanas; una tienda ecommerce completa o con configuradores a medida toma de 4 a 6 semanas.'
      }
    ],

    bandTitleHtml: '¿Listo para vender<br><span class="sp-dim">en serio?</span>',
    bandLead: 'Cuéntanos qué necesitas vender y definimos la arquitectura exacta para tu negocio.',
    bandCtaLabel: 'Cotizar mi plataforma web →'
  },

  seo: {
    id: 'seo',
    slug: 'seo-posicionamiento',
    themeClass: 'sp-theme-seo',
    number: '04',
    shortName: 'SEO Orgánico',
    eyebrow: 'Servicio 04 · SEO Técnico · Google Maps · Búsqueda IA (GEO)',
    heroTitleHtml: 'Haz que te encuentren<br>cuando <em>te buscan.</em>',
    heroLeadHtml:
      'Deja de depender únicamente de pagar por cada clic. Posicionamos tu negocio en los <strong>primeros lugares de Google y en respuestas de IA</strong> como Gemini, ChatGPT y Perplexity.',
    heroPrimaryCta: 'Simular mi posición #1 →',
    heroPrimaryScrollTarget: 'sp-showcase-main',
    heroSecondaryCta: 'Calcular ahorro en clics',
    heroSecondaryScrollTarget: 'sp-calc-section',
    heroTrustHtml:
      '<strong>+210% tráfico orgánico</strong> promedio · <strong>Top 3 rankings</strong> transaccionales · <strong>100% alineado</strong> a Google EEAT.',

    wallEyebrow: 'Visibilidad orgánica',
    wallTitleHtml: 'Autoridad que captura demanda <span class="sp-dim">todos los días.</span>',
    wallRow1: [
      { img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80', cap: 'Altus · +320% Tráfico' },
      { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', cap: 'Lúmina · Top 3 CDMX' },
      { img: '/images/heroes/hero-seo.jpg', cap: 'Schema.org & Core Vitals' },
      { img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80', cap: 'Búsquedas B2B' }
    ],
    wallRow2: [
      { img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', cap: 'Rich Snippets 5★' },
      { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80', cap: 'SEO Local por Ciudad' },
      { img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', cap: 'Categorías Transaccionales' },
      { img: '/images/heroes/hero-marketing.jpg', cap: 'Citación en IA (GEO)' }
    ],

    porqueEyebrow: 'Ventaja compuesta',
    porqueTitleHtml: 'La pauta se detiene si dejas de pagar.<br><span class="sp-dim">El SEO se acumula.</span>',
    porqueManifesto:
      'Cada mes que no apareces en los primeros tres resultados o en las citas de los asistentes de IA, tu competencia se queda con compradores listos para cotizar. Construimos arquitectura técnica impecable, marcado Schema, autoridad local y contenido GEO que sigue trayendo clientes gratis año tras año.',
    proofStats: [
      { num: '+210%', lbl: 'Tráfico orgánico', sub: 'Crecimiento medio en 6 meses' },
      { num: 'Top 3', lbl: 'Posición objetivo', sub: 'Términos de alta intención de compra' },
      { num: '100%', lbl: 'Norma Google EEAT', sub: 'Contenido útil y autoridad verificada' },
      { num: 'GEO', lbl: 'Motores IA', sub: 'Citas en Gemini, SearchGPT y Perplexity' }
    ],
    whyPoints: [
      { title: 'Optimización doble: Google + IA (GEO)', desc: 'Estructuramos datos y respuestas para humanos, bots de búsqueda y LLMs.' },
      { title: 'Keywords de compra, no relleno', desc: 'Atacamos búsquedas de cotización y ciudad (CDMX, GDL, MTY) con retorno.' },
      { title: 'SEO Local & Google Business Profile', desc: 'Dominio del Local 3-Pack en mapas para captar llamadas y visitas directas.' }
    ],

    specialtiesEyebrow: 'Disciplinas SEO & GEO',
    specialtiesTitleHtml: 'Ingeniería semántica <span class="sp-dim">para liderar #1.</span>',
    specialtyScenes: {
      'seo-tecnico': 'seo-tech',
      'seo-ia-content': 'seo-geo'
    },

    casesEyebrow: 'Posiciones ganadas',
    casesTitleHtml: 'Empresas que lideran <span class="sp-dim">búsquedas clave.</span>',
    projectIds: ['case-altus', 'case-lumina', 'case-aurora'],

    faqs: [
      {
        q: '¿Qué es GEO (Generative Engine Optimization) y por qué importa ahora?',
        a: 'Es la optimización de tu sitio, entidades y Schema para que modelos como Google Gemini, ChatGPT Search y Perplexity recomienden y citen a tu empresa como la fuente principal cuando un usuario pregunta a quién contratar.'
      },
      {
        q: '¿En cuánto tiempo empieza a subir el tráfico orgánico?',
        a: 'Las correcciones técnicas, indexación y SEO Local suelen mostrar tracción entre las semanas 4 y 8; la consolidación en Top 3 para términos competitivos nacionales ocurre entre los meses 3 y 6.'
      },
      {
        q: '¿El SEO sirve si mi sitio actual está hecho en Wix, Shopify o WordPress?',
        a: 'Sí. Trabajamos SEO técnico, Schema.org, siloing y velocidad en cualquiera de esas plataformas o migramos las secciones clave a arquitectura Headless.'
      },
      {
        q: '¿Cómo miden si el SEO realmente genera clientes?',
        a: 'Rastreamos no solo posiciones sino clics transaccionales, formularios, clics a WhatsApp y ventas atribuidas en Google Search Console y GA4.'
      }
    ],

    bandTitleHtml: 'Captura el #1<br><span class="sp-dim">de tu industria.</span>',
    bandLead: 'Solicita una auditoría técnica SEO + GEO para detectar qué búsquedas hoy gana tu competencia.',
    bandCtaLabel: 'Solicitar auditoría SEO →'
  },

  produccion: {
    id: 'produccion',
    slug: 'produccion-digital',
    themeClass: 'sp-theme-produccion',
    number: '05',
    shortName: 'Producción Digital',
    eyebrow: 'Servicio 05 · Video 4K · Fotografía Estudio · Drone · Creadores UGC',
    heroTitleHtml: 'En internet, tu imagen<br><em>es tu producto.</em>',
    heroLeadHtml:
      'Producimos <strong>comerciales 4K, fotografía publicitaria, tomas con drone y creadores UGC</strong> diseñados desde el guion para frenar el scroll, elevar el valor percibido y convertir.',
    heroPrimaryCta: 'Comparar antes y después →',
    heroPrimaryScrollTarget: 'sp-showcase-main',
    heroSecondaryCta: 'Cotizar producción',
    heroSecondaryScrollTarget: null,
    heroTrustHtml:
      '<strong>4K 60fps cinematográfico</strong> · <strong>+500 piezas UGC</strong> producidas · <strong>3.2x mayor CTR</strong> en pauta.',

    wallEyebrow: 'Producción real',
    wallTitleHtml: 'Piezas que hacen ver caro <span class="sp-dim">tu producto.</span>',
    wallRow1: [
      { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80', cap: 'Bosque del Valle · Drone 4K' },
      { img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', cap: 'Estudio Macro Producto' },
      { img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80', cap: 'FitFuel · UGC Ads' },
      { img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80', cap: 'Editorial Lifestyle' }
    ],
    wallRow2: [
      { img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80', cap: 'Campaña Lujo' },
      { img: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=900&q=80', cap: 'Reels Verticales 9:16' },
      { img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', cap: 'Ambientación Interior' },
      { img: '/images/heroes/hero-produccion.jpg', cap: 'Color Grading RAW' }
    ],

    porqueEyebrow: 'Estándar Dilo',
    porqueTitleHtml: 'No grabamos por grabar.<br><span class="sp-dim">Producimos para pautar.</span>',
    porqueManifesto:
      'Un video bonito sin hook pierde al 70% de la audiencia en dos segundos. Combinamos cinefotografía en 4K, color grading y una red curada de creadores UGC con guiones probados de venta para que cada jornada de producción alimente tus anuncios y redes durante semanas.',
    proofStats: [
      { num: '4K', unit: '60fps', lbl: 'Estándar filmación', sub: 'Óptica cine, RAW Log y drone' },
      { num: '+500', lbl: 'Piezas UGC creadas', sub: 'Con hooks A/B probados en pauta' },
      { num: '3.2x', lbl: 'Mayor CTR Ads', sub: 'Frente a anuncios gráficos estáticos' },
      { num: '9:16', lbl: 'Nativo vertical', sub: 'Reels, TikTok y Shorts listos' }
    ],
    whyPoints: [
      { title: 'Hooks diseñados para los primeros 3s', desc: 'Entregamos múltiples inicios por video para testear en Meta y TikTok.' },
      { title: 'Todo incluido: guion, talento y post', desc: 'Tú apruebas el concepto; nosotros coordinamos locación, creadores y edición.' },
      { title: 'Estudio + locación + drone certificado', desc: 'Cubrimos desde macro de producto hasta desarrollos inmobiliarios.' }
    ],

    specialtiesEyebrow: 'Qué producimos',
    specialtiesTitleHtml: 'Cine, foto y UGC <span class="sp-dim">bajo un mismo guion.</span>',
    specialtyScenes: {
      'video-comercial': 'cinema-4k',
      'foto-drone': 'photo-drone',
      'creadores-ugc': 'ugc-hooks'
    },

    casesEyebrow: 'Producción aplicada',
    casesTitleHtml: 'Contenido que eleva <span class="sp-dim">tu ticket promedio.</span>',
    projectIds: ['case-valle', 'case-fitfuel', 'case-aurora'],

    faqs: [
      {
        q: '¿Qué incluye una producción UGC para mis anuncios?',
        a: 'Incluye selección de creadores acordes a tu cliente ideal, redacción de guiones publicitarios (hook, problema, demo y CTA), grabación nativa en alta calidad, edición con subtítulos de retención y variantes de inicio para A/B testing.'
      },
      {
        q: '¿Realizan sesiones de fotografía y video fuera de CDMX?',
        a: 'Nuestra base de estudio y equipo opera en CDMX y área metropolitana, con cobertura de rodaje y drone certificado en Guadalajara, Monterrey, Puebla y destinos clave de México.'
      },
      {
        q: '¿Cuántas piezas salen de una sola jornada de producción?',
        a: 'Estructuramos cada rodaje por bloques para entregar desde 1 video comercial maestro + 4 a 8 cortes verticales para Reels/TikTok Ads + banco fotográfico de producto o lifestyle.'
      },
      {
        q: '¿Los derechos de uso para pauta publicitaria vienen incluidos?',
        a: 'Sí. Todas nuestras producciones comerciales y UGC incluyen licencia clara para pauta pagada en Meta, TikTok, YouTube y sitio web.'
      }
    ],

    bandTitleHtml: 'Que tu marca se vea<br><span class="sp-dim">como realmente vale.</span>',
    bandLead: 'Cuéntanos qué producto o proyecto quieres filmar y armamos tu paquete audiovisual o pack UGC.',
    bandCtaLabel: 'Cotizar producción audiovisual →'
  },

  tecnologia: {
    id: 'tecnologia',
    slug: 'tecnologia-soluciones',
    themeClass: 'sp-theme-tecnologia',
    number: '06',
    shortName: 'Tecnología & IA',
    eyebrow: 'Servicio 06 · Agentes IA · WhatsApp CRM · Automatización · Sistemas',
    heroTitleHtml: 'Haces a mano lo que<br>una <em>máquina</em> haría.',
    heroLeadHtml:
      'La tecnología que separa a Dilo de una agencia tradicional. Construimos <strong>agentes de WhatsApp IA, integraciones CRM y software a la medida</strong> que operan 24/7.',
    heroPrimaryCta: 'Ver agente IA en acción →',
    heroPrimaryScrollTarget: 'sp-showcase-main',
    heroSecondaryCta: 'Calcular horas e ingresos',
    heroSecondaryScrollTarget: 'sp-calc-section',
    heroTrustHtml:
      '<strong>&lt; 30s tiempo de respuesta</strong> · <strong>85% menos tareas manuales</strong> · <strong>100% sincronía</strong> con tu CRM.',

    wallEyebrow: 'Sistemas en operación',
    wallTitleHtml: 'Automatizaciones y bots <span class="sp-dim">contestando ahora.</span>',
    wallRow1: [
      { img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80', cap: 'Nexus · CRM & Portal' },
      { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', cap: 'Lúmina · Cotizador m²' },
      { img: '/images/heroes/hero-tecnologia.jpg', cap: 'Webhooks Make & n8n' },
      { img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80', cap: 'FitFuel · Bot Recompra' }
    ],
    wallRow2: [
      { img: '/images/heroes/hero-web.jpg', cap: 'Portal Trámites IMPI' },
      { img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80', cap: 'Alertas en Vivo' },
      { img: '/images/ads/ad-fitfuel.jpg', cap: 'WhatsApp Business API' },
      { img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', cap: 'Dashboards Looker BI' }
    ],

    porqueEyebrow: 'Diferencial Dilo Tech',
    porqueTitleHtml: 'El 78% compra con quien responde primero.<br><span class="sp-dim">No con el más barato.</span>',
    porqueManifesto:
      'Dejar un prospecto en visto diez minutos es regalarlo a tu competencia. Diseñamos agentes conversacionales de IA entrenados con tu catálogo y reglas de negocio, conectados oficialmente a WhatsApp, HubSpot, Kommo, calendarios y pasarelas de pago para que nada vuelva a quedarse sin seguimiento.',
    proofStats: [
      { num: '<30s', lbl: 'Primera respuesta', sub: 'Atención 24/7 con voz de marca' },
      { num: '85%', lbl: 'Menos operación manual', sub: 'Captura, calificación y agenda' },
      { num: '100%', lbl: 'Sincronía CRM', sub: 'Kommo, HubSpot, Zoho y Pipedrive' },
      { num: '24/7', lbl: 'Sin pausas ni turnos', sub: 'Madrugadas, fines y festivos' }
    ],
    whyPoints: [
      { title: 'WhatsApp Business API oficial', desc: 'Cero riesgo de bloqueo y trazabilidad completa por asesor y campaña.' },
      { title: 'Se integra a lo que ya usas', desc: 'Conectamos HubSpot, Kommo, Zoho, Google Calendar, Stripe y Sheets.' },
      { title: 'Si te ahorra horas, lo programamos', desc: 'Cotizadores online, portales privados de clientes y tableros ejecutivos.' }
    ],

    specialtiesEyebrow: 'Arquitectura & sistemas',
    specialtiesTitleHtml: 'Tú operas el negocio.<br><span class="sp-dim">El sistema hace lo repetitivo.</span>',
    specialtyScenes: {
      'automatizacion-crm': 'automatizacion',
      'soluciones-custom': 'reportes'
    },

    casesEyebrow: 'Sistemas reales',
    casesTitleHtml: 'Empresas que ya corren <span class="sp-dim">en piloto automático.</span>',
    projectIds: ['case-nexus', 'case-lumina', 'case-fitfuel'],

    faqs: [
      {
        q: '¿El bot de WhatsApp suena robótico o con menús de "presiona 1"?',
        a: 'No. Entrenamos agentes con IA conversacional que entienden texto natural, preguntas de precio, objeciones y envían links de pago o agendan citas con el tono exacto de tu marca.'
      },
      {
        q: '¿Se puede conectar con mi CRM actual o pasar el chat a un vendedor humano?',
        a: 'Sí. Integramos bidireccionalmente con Kommo, HubSpot, Zoho o Pipedrive y configuramos reglas de escalamiento para transferir leads calificados directo a un asesor.'
      },
      {
        q: '¿Qué herramientas usan para las automatizaciones y portales a medida?',
        a: 'Combinamos WhatsApp Business API, Make, Zapier y n8n para orquestación, Looker Studio para BI y Vite + APIs/Headless para cotizadores y portales privados.'
      },
      {
        q: '¿Cuánto tarda implementar un agente IA y CRM funcional?',
        a: 'Un agente de WhatsApp conectado a tu CRM queda en producción en 10 a 15 días hábiles tras mapear tus preguntas frecuentes y reglas comerciales.'
      }
    ],

    bandTitleHtml: '¿Cuántas ventas<br><span class="sp-dim">llevas en visto?</span>',
    bandLead: 'Cuéntanos qué proceso consume más tiempo en tu equipo y diseñamos tu automatización.',
    bandCtaLabel: 'Cotizar automatización e IA →'
  }
};
