export const currencies = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc' },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar' },
];

export const getCurrencySymbol = (code) => {
  const currency = currencies.find(c => c.code === code);
  return currency ? currency.symbol : '$';
};

export const getCurrencyName = (code) => {
  const currency = currencies.find(c => c.code === code);
  return currency ? currency.name : 'US Dollar';
};

export const moneyFormatter = (num, currencyCode = 'USD') => {
  const symbol = getCurrencySymbol(currencyCode);
  let p = num.toFixed(2).split('.');
  return (
    symbol + ' ' + (p[0].split('')[0] === '-' ? '-' : '') +
    p[0]
      .split('')
      .reverse()
      .reduce(function (acc, num, i, orig) {
        return num === '-' ? acc : num + (i && !(i % 3) ? ',' : '') + acc;
      }, '') +
    '.' +
    p[1]
  );
};

export const groupTransactionsByCurrency = (transactions) => {
  return transactions.reduce((groups, transaction) => {
    const currency = transaction.currency || 'USD';
    if (!groups[currency]) {
      groups[currency] = [];
    }
    groups[currency].push(transaction);
    return groups;
  }, {});
};
