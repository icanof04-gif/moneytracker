export function getCurrentLocalDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('es-ES')
}
