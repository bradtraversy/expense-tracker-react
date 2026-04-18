export default (state, action) => {
  switch(action.type) {
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(transaction => transaction.id !== action.payload)
      }
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      }
    case 'SET_DEFAULT_CURRENCY':
      return {
        ...state,
        defaultCurrency: action.payload
      }
    case 'SET_BASE_CURRENCY':
      return {
        ...state,
        baseCurrency: action.payload
      }
    default:
      return state;
  }
}