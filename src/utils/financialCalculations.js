export function calculateFinancialSummary(transactions) {
  const income = transactions.reduce(
    (total, transaction) =>
      transaction.type === 'income' ? total + transaction.amountInCents : total,
    0,
  )
  const expenses = transactions.reduce(
    (total, transaction) =>
      transaction.type === 'expense' ? total + transaction.amountInCents : total,
    0,
  )

  return {
    income,
    expenses,
    balance: income - expenses,
    transactionCount: transactions.length,
  }
}
