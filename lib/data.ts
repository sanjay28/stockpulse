import type { Product, StatCardData, PricingPlan, ScanItem } from './types';

export const PRODUCTS: Product[] = [
  { initials: 'NB', name: 'Nimbus Running Shoe', sku: 'SKU-4021', units: '142', status: 'in-stock' },
  { initials: 'AC', name: 'Aero Cycling Jersey', sku: 'SKU-4022', units: '8',   status: 'low'      },
  { initials: 'TR', name: 'Trail Daypack 24L',   sku: 'SKU-4019', units: '67',  status: 'in-stock' },
  { initials: 'HW', name: 'Hydro Water Bottle',  sku: 'SKU-4031', units: '0',   status: 'out'      },
  { initials: 'MG', name: 'Merino Base Layer',   sku: 'SKU-4028', units: '11',  status: 'low'      },
];

export const STAT_CARDS: StatCardData[] = [
  { label: 'Total SKUs',     value: '1,248',   note: '↑ 36 this week',  up: true,  spark: [30,42,35,55,44,70,58,80,70,90] },
  { label: 'Units in Stock', value: '24,610',  note: 'across 4 sites',  up: null,  spark: [60,58,62,55,59,52,57,50,54,48] },
  { label: 'Low Stock',      value: '18',      note: '↓ 5 vs last week', up: true, spark: [12,14,11,13,10,9,11,8,7,6]      },
  { label: 'Out of Stock',   value: '3',       note: 'reorder pending', up: false, spark: [1,2,1,3,2,4,3,4,3,3]            },
];

export const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/** Inventory value (£k) per month — drives the hover tooltip on the chart. */
export const MONTH_VALUE = [52, 58, 55, 64, 61, 72, 68, 79, 74, 83, 78, 86];

/** Approximate SVG y-positions (viewBox 0 0 395 100) for each monthly dot */
export const CHART_DOT_Y = [78, 63, 52, 45, 38, 56, 49, 40, 27, 22, 18, 4];

export const CHART_PATH =
  'M0,78 C18,68 30,55 48,46 C66,37 78,58 96,49 C114,40 128,26 146,22 C164,18 178,34 196,28 C214,22 228,12 246,9 C264,6 278,19 296,15 C314,11 328,4 346,3 C364,2 380,5 395,3';

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: { monthly: '£0', annual: '£0' },
    period: 'forever',
    description: 'Track a single location, free.',
    features: ['Up to 100 SKUs', 'Live stock levels', 'Low-stock alerts', 'Email support'],
    cta: 'Get started →',
    highlighted: false,
  },
  {
    name: 'Business',
    price: { monthly: '£14', annual: '£11' },
    period: 'per month',
    description: 'For multi-site retail operations.',
    features: ['Unlimited SKUs & locations', 'Barcode scanning', 'Supplier auto-reorder', 'Real-time sync via WebSockets', 'Inventory analytics', 'Priority support'],
    cta: 'Start 14-day trial →',
    highlighted: true,
  },
];

export const TECH_STACK = ['React', 'Node.js', 'MongoDB', 'WebSockets', 'Docker'];

export const SCAN_ITEMS: ScanItem[] = [
  { name: 'Nimbus Running Shoe', units: '+48' },
  { name: 'Aero Cycling Jersey', units: '+24' },
  { name: 'Trail Daypack 24L',   units: '+30' },
];

export const SIDEBAR_NAV = [
  { label: 'Dashboard', active: true  },
  { label: 'Products',  active: false },
  { label: 'Suppliers', active: false },
  { label: 'Reports',   active: false },
  { label: 'Settings',  active: false },
];

export const GITHUB_URL    = 'https://github.com/sanjay28/stockpulse';
export const DEMO_URL      = 'https://sujeethm.com/stockpulse';
export const PORTFOLIO_URL = 'https://sujeethm.com';
