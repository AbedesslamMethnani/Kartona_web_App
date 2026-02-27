// Configuration de la devise Tunisienne
export const CURRENCY = {
  symbol: 'DT',
  name: 'Dinar Tunisien',
  code: 'TND',
  decimals: 3,
  euroRate: 3.33, // Taux approximatif EUR → TND
  thousandSeparator: ',',
  decimalSeparator: '.'
};

// Formater un prix en DT
export const formatPrice = (price) => {
  if (price === null || price === undefined) return '0.000 DT';
  
  const num = typeof price === 'string' ? parseFloat(price.replace(',', '')) : price;
  
  return num.toLocaleString('fr-TN', {
    minimumFractionDigits: CURRENCY.decimals,
    maximumFractionDigits: CURRENCY.decimals
  }) + ' DT';
};

// Convertir EUR vers TND
export const convertEURtoTND = (eur) => {
  return parseFloat((eur * CURRENCY.euroRate).toFixed(CURRENCY.decimals));
};

// Extraire le montant numérique d'une chaîne "XX.XXX DT"
export const extractAmount = (priceStr) => {
  if (!priceStr) return 0;
  const match = priceStr.match(/[\d,\.]+/);
  if (!match) return 0;
  return parseFloat(match[0].replace(',', ''));
};

// Calculer la TVA (20% standard en Tunisie)
export const calculateTVA = (amount) => {
  return parseFloat((amount * 0.20).toFixed(CURRENCY.decimals));
};

// Arrondir au millime le plus proche
export const roundToMillime = (amount) => {
  return Math.round(amount * 1000) / 1000;
};