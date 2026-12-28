import { getTransactionCategory } from './categories.js'

function getMonthKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function getLastMonths(monthCount, referenceDate = new Date()) {
  return Array.from({ length: monthCount }, (_, index) => {
    const date = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth() - monthCount + index + 1,
      1,
    )

    return {
      key: getMonthKey(date),
      label: date.toLocaleDateString('es-ES', {
        month: 'short',
        year: '2-digit',
      }),
    }
  })
}

export function filterTransactionsByMonths(
  transactions,
  months,
  referenceDate = new Date(),
) {
  const currentMonth = getMonthKey(referenceDate)
  const firstMonth = months[0]?.key

  if (!firstMonth) {
    return []
  }

  return transactions.filter((transaction) => {
    const transactionMonth = transaction.date.slice(0, 7)
    return transactionMonth >= firstMonth && transactionMonth <= currentMonth
  })
}

export function calculateMonthlyBreakdown(transactions, months) {
  const monthlyTotals = new Map(
    months.map((month) => [
      month.key,
      { ...month, income: 0, expenses: 0, balance: 0 },
    ]),
  )

  transactions.forEach((transaction) => {
    const month = monthlyTotals.get(transaction.date.slice(0, 7))
    if (!month) {
      return
    }

    if (transaction.type === 'income') {
      month.income += transaction.amountInCents
    } else if (transaction.type === 'expense') {
      month.expenses += transaction.amountInCents
    }
  })

  return [...monthlyTotals.values()].map((month) => ({
    ...month,
    balance: month.income - month.expenses,
  }))
}

export function calculateExpenseCategoryBreakdown(transactions) {
  const totals = new Map()

  transactions
    .filter((transaction) => transaction.type === 'expense')
    .forEach((transaction) => {
      totals.set(
        transaction.category,
        (totals.get(transaction.category) ?? 0) + transaction.amountInCents,
      )
    })

  return [...totals.entries()]
    .map(([categoryId, amountInCents]) => {
      const category = getTransactionCategory(categoryId)
      return {
        categoryId,
        name: category?.name ?? categoryId,
        color: category?.chartColor ?? '#6c757d',
        amountInCents,
      }
    })
    .sort((first, second) => second.amountInCents - first.amountInCents)
}
