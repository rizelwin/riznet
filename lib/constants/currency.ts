export const CURRENCIES = {
  IDR: {
    code: 'IDR',
    symbol: 'Rp',
    name: 'Rupiah Indonesia',
    locale: 'id-ID',
    decimals: 0,
  },
  USD: {
    code: 'USD',
    symbol: '\$',
    name: 'US Dollar',
    locale: 'en-US',
    decimals: 2,
  },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

export const DEFAULT_CURRENCY: CurrencyCode = 'IDR';

export const formatCurrency = (
  amount: number,
  currency: CurrencyCode = DEFAULT_CURRENCY
): string => {
  const config = CURRENCIES[currency];
  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    minimumFractionDigits: config.decimals,
    maximumFractionDigits: config.decimals,
  }).format(amount);
};

export const formatCurrencyCompact = (
  amount: number,
  currency: CurrencyCode = DEFAULT_CURRENCY
): string => {
  const config = CURRENCIES[currency];
  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);
};

export const parseCurrency = (value: string): number => {
  const cleaned = value.replace(/[^0-9.-]/g, '');
  return parseFloat(cleaned) || 0;
};

export const EXCHANGE_RATES = {
  USD_TO_IDR: 15000,
  IDR_TO_USD: 1 / 15000,
} as const;

export const convertCurrency = (
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode
): number => {
  if (from === to) return amount;
  
  if (from === 'USD' && to === 'IDR') {
    return amount * EXCHANGE_RATES.USD_TO_IDR;
  }
  
  if (from === 'IDR' && to === 'USD') {
    return amount * EXCHANGE_RATES.IDR_TO_USD;
  }
  
  return amount;
};
