export function formatNumber(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return 'N/A'
  return new Intl.NumberFormat('en-US').format(value)
}

export function getFlagUrl(code, width = 320) {
  if (!code) return ''
  return `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`
}
