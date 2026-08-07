import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type CurrencyCode = 'INR' | 'USD';

let activeCurrency: CurrencyCode = 'INR';

export function setGlobalCurrency(currency: CurrencyCode) {
  activeCurrency = currency;
}

export function getGlobalCurrency(): CurrencyCode {
  return activeCurrency;
}

export function formatCurrency(amount: number, currencyOverride?: CurrencyCode): string {
  const code = currencyOverride || activeCurrency;
  if (code === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatPercent(val: number): string {
  return `${val >= 0 ? '+' : ''}${val.toFixed(1)}%`;
}

