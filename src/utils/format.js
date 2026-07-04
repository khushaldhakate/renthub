export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
}

export function formatShort(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
