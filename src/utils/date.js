export function getCurrentLocalDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function isValidDateString(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false
  }

  const parsedDate = new Date(`${dateString}T00:00:00.000Z`)
  return (
    !Number.isNaN(parsedDate.getTime())
    && parsedDate.toISOString().slice(0, 10) === dateString
  )
}

export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('es-ES')
}
