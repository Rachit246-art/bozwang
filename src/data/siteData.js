export const SITE_INFO = {
  companyName: 'Competent Crimping Machinery Pvt. Ltd.',
  shortName: 'REGENATO',
  logo: '/assets/logo.png',
  footerLogo: '/assets/logo.png',
  footerBg: '/assets/images/6317126739606.jpg',
  phone: '0086-519-85603386',
  telSidebar: '0086-519-85912300',
  mobile: '+86-15161158526',
  whatsappLink: 'https://api.whatsapp.com/send?phone=8615161158526&text=Hello',
  email: 'bwgm1@wire-processor.com',
  contactPerson: 'Mr. Aaron',
  address: 'No.19 Huashan Middle Road, Xinbei District, Changzhou, Jiangsu, China',
  copyright: 'Copyright © 2026 Competent Crimping Machinery Pvt. Ltd. All rights reserved',
  footerStatement:
    'Our company strictly follows the ISO 9000 quality standard to produce the product, and has superior aftersales service and precise processing equipments in first class.\nThank you for your support and attention to Regenato. Please feel free to contact us for more detailed information.',
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/landpage_aboutus' },
  {
    label: 'Products',
    path: '/product.html',
    children: [
      {
        label: 'Wire & Cable Processing Line',
        path: '/product_category/wire-cable-processing-line.html',
      },
      {
        label: 'Terminal Crimping Machine',
        path: '/product_category/terminal-crimping-machine.html',
      },
      {
        label: 'Cutting & Stripping Machine',
        path: '/product_category/cutting-and-stripping-machine.html',
      },
      {
        label: 'Auxiliary Equipment',
        path: '/product_category/auxiliary-equipment.html',
      },
      {
        label: 'Special Application Machine',
        path: '/product_category/special-application-machine.html',
      },
    ],
  },
  { label: 'News', path: '/news.html' },
  { label: 'FAQ', path: '/othercate/othername/faq.html' },
  { label: 'Status', path: '/status.html' },
  { label: 'Contact Us', path: '/contactus.html' },
];

export const LANGUAGES = [
  { code: 'zh-cn', label: '简体中文', flag: '/assets/flags/ico_zh-cn.svg', href: 'https://www.cz-bowang.com/', external: true },
  { code: 'es', label: 'Español', flag: '/assets/flags/ico_es.svg', href: '#es' },
  { code: 'pt', label: 'Português', flag: '/assets/flags/ico_pt.svg', href: '#pt' },
  { code: 'fr', label: 'Français', flag: '/assets/flags/ico_fr.svg', href: '#fr' },
  { code: 'ru', label: 'Русский', flag: '/assets/flags/ico_ru.svg', href: '#ru' },
  { code: 'de', label: 'Deutsch', flag: '/assets/flags/ico_de.svg', href: '#de' },
  { code: 'nl', label: 'Nederlands', flag: '/assets/flags/ico_nl.svg', href: '#nl' },
  { code: 'ko', label: '한국어', flag: '/assets/flags/ico_ko.svg', href: '#ko' },
  { code: 'tr', label: 'Türkçe', flag: '/assets/flags/ico_tr.svg', href: '#tr' },
  { code: 'ar', label: 'العربية', flag: '/assets/flags/ico_ar.svg', href: '#ar' },
  { code: 'vi', label: 'Tiếng Việt', flag: '/assets/flags/ico_vi.svg', href: '#vi' },
  { code: 'en', label: 'English', flag: '/assets/flags/ico_en.svg', href: '/', current: true },
  { code: 'hi', label: 'हिन्दी', flag: '/assets/flags/ico_hi.svg', href: '#hi' },
  { code: 'ja', label: '日本語', flag: '/assets/flags/ico_ja.svg', href: 'http://jp.wire-processor.com/', external: true },
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'linkedin' },
  { name: 'Facebook', href: 'https://www.facebook.com', icon: 'facebook' },
  { name: 'YouTube', href: 'https://www.youtube.com', icon: 'youtube' },
  { name: 'TikTok', href: 'https://www.tiktok.com', icon: 'tiktok' },
  { name: 'X', href: 'https://x.com', icon: 'x' },
  { name: 'VK', href: 'https://vk.com', icon: 'vk' },
];

export const GLOBAL_OFFICES = [
  {
    country: 'Mexico',
    address: 'Anillo Vial II No. 10271, Int. 65, Microparque Pyme Q3, Cumbres de Conín, El Marqués, Queretaro, México. C.P. 76246',
    phone: '+52 4423459287',
    email: 'dhernandez@bzwglobal.com',
  },
  {
    country: 'Morocco',
    address: 'N2 Building 1222, Gzeneya Industrial Zone, Tangier, Morocco',
    phone: '+212 695888399',
    email: 'rezgui@bzwglobal.com',
  },
  {
    country: 'Tunisia',
    address: 'N°28, Street Kazakhstan, Ennasr I, Ariana, Tunisia',
    phone: '+216 90152128',
    email: 'rezgui@bzwglobal.com',
  },
  {
    country: 'India',
    address: 'B Tower, Unit No. 305, Gera Imperium Gateway, Nashik Phata Metro Station, Nashik Phata Flyover, opp. Bhosari, Pune, Maharashtra 411034',
    phone: '+91 7358157466',
    email: 'pawal@bzwglobal.com',
  },
];
