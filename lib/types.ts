export type StockStatus = 'in-stock' | 'low' | 'out';

export interface Product {
  initials: string;
  name: string;
  sku: string;
  units: string;
  status: StockStatus;
}

export interface StatCardData {
  label: string;
  value: string;
  note: string;
  up: boolean | null;
  spark: number[];
}

export interface PricingPlan {
  name: string;
  price: { monthly: string; annual: string };
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface ScanItem {
  name: string;
  units: string;
}
