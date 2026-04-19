export function formatPrice(price) {
  if (price == null || price === '') {
    return ''
  }
  const num = typeof price === 'number' ? price : Number(String(price).replace(/,/g, '').trim())
  if (!Number.isFinite(num) || num < 0) {
    return ''
  }
  const whole = Math.floor(num)
  const withCommas = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `$${withCommas}`
}
