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

export const exchangeRates = {
  USD: 1.00,
  CNY: 7.25,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 155.00,
  KRW: 1350.00,
  AUD: 1.55,
  CAD: 1.38,
  CHF: 0.88,
  HKD: 7.80,
};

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

export const calculateTotal = (transactions) => {
  return transactions
    .map(t => t.amount)
    .reduce((acc, item) => acc + item, 0);
};

export const calculateIncome = (transactions) => {
  return transactions
    .map(t => t.amount)
    .filter(amount => amount > 0)
    .reduce((acc, item) => acc + item, 0);
};

export const calculateExpense = (transactions) => {
  return Math.abs(
    transactions
      .map(t => t.amount)
      .filter(amount => amount < 0)
      .reduce((acc, item) => acc + item, 0)
  );
};

export const convertCurrency = (amount, fromCurrency, toCurrency) => {
  const fromRate = exchangeRates[fromCurrency] || 1;
  const toRate = exchangeRates[toCurrency] || 1;
  const amountInUSD = amount / fromRate;
  return amountInUSD * toRate;
};

export const calculateTotalInBaseCurrency = (transactions, baseCurrency) => {
  return transactions.reduce((total, transaction) => {
    const currency = transaction.currency || 'USD';
    const convertedAmount = convertCurrency(transaction.amount, currency, baseCurrency);
    return total + convertedAmount;
  }, 0);
};

export const calculateIncomeInBaseCurrency = (transactions, baseCurrency) => {
  return transactions
    .filter(t => t.amount > 0)
    .reduce((total, transaction) => {
      const currency = transaction.currency || 'USD';
      const convertedAmount = convertCurrency(transaction.amount, currency, baseCurrency);
      return total + convertedAmount;
    }, 0);
};

export const calculateExpenseInBaseCurrency = (transactions, baseCurrency) => {
  return Math.abs(
    transactions
      .filter(t => t.amount < 0)
      .reduce((total, transaction) => {
        const currency = transaction.currency || 'USD';
        const convertedAmount = convertCurrency(transaction.amount, currency, baseCurrency);
        return total + convertedAmount;
      }, 0)
  );
};

export const getCurrencySummary = (transactions, baseCurrency) => {
  const grouped = groupTransactionsByCurrency(transactions);
  const summary = {};
  
  Object.keys(grouped).forEach(currency => {
    const trans = grouped[currency];
    summary[currency] = {
      total: calculateTotal(trans),
      income: calculateIncome(trans),
      expense: calculateExpense(trans),
      count: trans.length
    };
  });

  const totalInBase = calculateTotalInBaseCurrency(transactions, baseCurrency);
  const incomeInBase = calculateIncomeInBaseCurrency(transactions, baseCurrency);
  const expenseInBase = calculateExpenseInBaseCurrency(transactions, baseCurrency);

  return {
    byCurrency: summary,
    totalInBaseCurrency: totalInBase,
    incomeInBaseCurrency: incomeInBase,
    expenseInBaseCurrency: expenseInBase,
    baseCurrency
  };
};
