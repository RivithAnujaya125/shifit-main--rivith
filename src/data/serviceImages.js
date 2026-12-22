const SERVICE_IMAGE_MAP = {
  'custom-software-development': '/services/offerings/photo-1555066931-4365d14bab8c.webp',
  'web-applications': '/services/offerings/photo-1551288049-bebda4e38f71.webp',
  'mobile-applications': '/services/offerings/photo-1512941937669-90a1b58e7e9c.webp',
  'desktop-applications': '/services/offerings/photo-1517694712202-14dd9538aa97.webp',
  'business-management-systems': '/services/offerings/photo-1460925895917-afdab827c52f.webp',
  'database-architecture': '/services/offerings/photo-1544197150-b99a580bb7a8.webp',
  'api-development': '/services/offerings/photo-1558494949-ef010cbdcc31.webp',
  'cloud-infrastructure': '/services/offerings/photo-1451187580459-43490279c0fa.webp',
  'devops-ci-cd': '/services/offerings/photo-1618401471353-b98afee0b2eb.webp',
  'microservices-architecture': '/services/offerings/photo-1526374965328-7f61d4dc18c5.webp',
  'qa-automated-testing': '/services/offerings/photo-1504639725590-34d0984388bd.webp',
  'legacy-system-modernization': '/services/offerings/photo-1531403009284-440f080d1e12.webp',
  'cybersecurity-hardening': '/services/offerings/photo-1563986768609-322da13575f3.webp',
  'sla-maintenance-support': '/services/offerings/photo-1581092921461-eab62e97a780.webp',

  'business-websites': '/services/offerings/photo-1467232004584-a241de8bcf5d.webp',
  'corporate-websites': '/services/offerings/photo-1497366216548-37526070297c.webp',
  'ecommerce-websites': '/services/offerings/photo-1472851294608-062f824d29cc.webp',
  'high-conversion-landing-pages': '/services/offerings/photo-1507238691740-187a5b1d37b8.webp',
  'portfolio-websites': '/services/offerings/photo-1508739773434-c26b3d09e071.webp',
  'tourism-travel-websites': '/services/offerings/photo-1488646953014-85cb44e25828.webp',
  'real-estate-websites': '/services/offerings/photo-1600585154340-be6161a56a0c.webp',
  'restaurant-food-websites': '/services/offerings/photo-1517248135467-4c7edcad34c4.webp',
  'educational-lms-websites': '/services/offerings/photo-1501504905252-473c47e087f8.webp',
  'healthcare-clinic-websites': '/services/offerings/photo-1576091160399-112ba8d25d1d.webp',
  'nonprofit-charity-websites': '/services/web-development.jpg',
  'custom-web-portals': '/services/offerings/photo-1551836022-d5d88e9218df.webp',
  'saas-marketing-websites': '/services/offerings/photo-1460925895917-afdab827c52f.webp',
  'news-magazine-websites': '/services/offerings/photo-1504711434969-e33886168f5c.webp',
  'event-conference-websites': '/services/offerings/photo-1540575467063-178a50c2df87.webp',
  'multilingual-websites': '/services/offerings/photo-1526778548025-fa2f459cd5c1.webp',

  'design-systems': '/services/ui-ux-design.jpg',
  'mobile-app-ui': '/services/offerings/photo-1586717791821-3f44a563fa4c.webp',
  'web-app-ux': '/services/offerings/photo-1581291518857-4e27b48ff24e.webp',
  'wireframing-prototyping': '/services/offerings/photo-1531403009284-440f080d1e12.webp',
  'user-research': '/services/offerings/photo-1552664730-d307ca884978.webp',
  'design-audit': '/services/offerings/photo-1507238691740-187a5b1d37b8.webp',
  'interaction-design': '/services/offerings/photo-1618005182384-a83a8bd57fbe.webp',
  'accessibility-wcag': '/services/offerings/photo-1573164713988-8665fc963095.webp',
  'information-architecture': '/services/offerings/photo-1454165804606-c3d57bc86b40.webp',
  'conversion-rate-optimization': '/services/offerings/photo-1551836022-d5d88e9218df.webp',
  'dashboard-data-visualization': '/services/offerings/photo-1551288049-bebda4e38f71.webp',
  'ecommerce-ux': '/services/ui-ux-design.jpg',

  'marketing-collateral': '/services/offerings/photo-1626785774573-4b799315345d.webp',
  'social-media-creatives': '/services/offerings/photo-1611162617474-5b21e879e113.webp',
  'brand-stationery': '/services/offerings/photo-1586075010923-2dd4570fb338.webp',
  'pitch-decks': '/services/offerings/photo-1557804506-669a67965ba0.webp',
  'infographics': '/services/offerings/photo-1542744094-24638eff58bb.webp',
  'packaging-design': '/services/offerings/photo-1544816155-12df9643f363.webp',
  'vector-illustrations': '/services/offerings/photo-1618005182384-a83a8bd57fbe.webp',
  '3d-illustrations': '/services/offerings/photo-1634017839464-5c339ebe3cb4.webp',

  'logo-design': '/services/offerings/photo-1626785774625-ddcddc3445e9.webp',
  'brand-identity-guidelines': '/services/offerings/photo-1634942537034-2531766767d1.webp',
  'brand-strategy-positioning': '/services/offerings/photo-1552664730-d307ca884978.webp',
  'rebranding-services': '/services/offerings/photo-1542744173-8e7e53415bb0.webp',

  'search-engine-optimization': '/services/offerings/photo-1571721795195-a2ca2d3370a9.webp',
  'performance-marketing': '/services/offerings/photo-1460925895917-afdab827c52f.webp',
  'content-marketing': '/services/offerings/photo-1499750310107-5fef28a66643.webp',
  'social-media-advertising': '/services/offerings/photo-1611162616305-c69b3fa7fbe0.webp',

  '3d-product-animation': '/services/offerings/photo-1574717024653-61fd2cf4d44d.webp',
  'explainer-videos': '/services/video-motion.jpg',
  'motion-graphics': '/services/offerings/photo-1550745165-9bc0b252726f.webp',
  'commercial-video-production': '/services/offerings/photo-1492691527719-9d1e07e534b4.webp',

  'ai-agent-development': '/services/ai-automation.jpg',
  'workflow-automation': '/services/offerings/photo-1518770660439-4636190af475.webp',
  'llm-fine-tuning': '/services/offerings/photo-1620712943543-bcc4688e7485.webp',
  'robotic-process-automation': '/services/offerings/photo-1485827404703-89b55fcc595e.webp',

  'it-strategy-consulting': '/services/offerings/photo-1451187580459-43490279c0fa.webp',
  'cloud-migration': '/services/offerings/photo-1544197150-b99a580bb7a8.webp',
  'enterprise-security': '/services/offerings/photo-1563986768609-322da13575f3.webp',
  'digital-transformation': '/services/offerings/photo-1519389950473-47ba0277781c.webp',
};

export function getCategoryImage(category) {
  if (category?.imageUrl) {
    return category.imageUrl;
  }
  if (category?.slug) {
    return `/services/${category.slug}.jpg`;
  }
  return '/services/web-development.jpg';
}

export function getServiceImage(service, categorySlug, category) {
  if (service?.imageUrl) {
    return service.imageUrl;
  }

  if (service?.id && SERVICE_IMAGE_MAP[service.id]) {
    return SERVICE_IMAGE_MAP[service.id];
  }

  const title = (service?.title || '').toLowerCase();
  if (title.includes('ecommerce') || title.includes('store') || title.includes('shop')) {
    return '/services/offerings/photo-1472851294608-062f824d29cc.webp';
  }
  if (title.includes('mobile') || title.includes('app') || title.includes('ios') || title.includes('android')) {
    return '/services/offerings/photo-1512941937669-90a1b58e7e9c.webp';
  }
  if (title.includes('corporate') || title.includes('business') || title.includes('enterprise')) {
    return '/services/offerings/photo-1497366216548-37526070297c.webp';
  }
  if (title.includes('portal') || title.includes('dashboard') || title.includes('system') || title.includes('saas')) {
    return '/services/offerings/photo-1551288049-bebda4e38f71.webp';
  }
  if (title.includes('travel') || title.includes('tourism')) {
    return '/services/offerings/photo-1488646953014-85cb44e25828.webp';
  }
  if (title.includes('real estate') || title.includes('property')) {
    return '/services/offerings/photo-1600585154340-be6161a56a0c.webp';
  }
  if (title.includes('restaurant') || title.includes('food')) {
    return '/services/offerings/photo-1517248135467-4c7edcad34c4.webp';
  }
  if (title.includes('health') || title.includes('clinic') || title.includes('medical')) {
    return '/services/offerings/photo-1576091160399-112ba8d25d1d.webp';
  }
  if (title.includes('design') || title.includes('ui') || title.includes('ux') || title.includes('wireframe')) {
    return '/services/ui-ux-design.jpg';
  }
  if (title.includes('brand') || title.includes('logo') || title.includes('identity')) {
    return '/services/offerings/photo-1626785774625-ddcddc3445e9.webp';
  }
  if (title.includes('ai') || title.includes('automation') || title.includes('bot') || title.includes('neural')) {
    return '/services/ai-automation.jpg';
  }
  if (title.includes('video') || title.includes('motion') || title.includes('animation') || title.includes('3d')) {
    return '/services/offerings/photo-1574717024653-61fd2cf4d44d.webp';
  }
  if (title.includes('cloud') || title.includes('security') || title.includes('database') || title.includes('server')) {
    return '/services/offerings/photo-1544197150-b99a580bb7a8.webp';
  }

  if (category?.imageUrl) {
    return category.imageUrl;
  }

  if (categorySlug) {
    return `/services/${categorySlug}.jpg`;
  }

  return '/services/web-development.jpg';
}
