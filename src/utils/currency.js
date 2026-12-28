const euroFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

export function formatCurrency(amountInCents) {
  return euroFormatter.format(amountInCents / 100)
}
