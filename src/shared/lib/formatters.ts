/**
 * Formats an amount in minor units (e.g. cents) into a standard currency string.
 * @param amountInMinorUnits Integer amount in cents
 * @param currencyCode Currency code (default USD)
 */
export function formatCurrency(amountInMinorUnits: number, currencyCode: string = 'USD'): string {
  const amount = amountInMinorUnits / 100
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return formatter.format(amount)
}

/**
 * Formats a date string or Date object into a readable date.
 * @param date Input date
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return 'Invalid Date'
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}

/**
 * Formats a decimal percentage to readable percentage format.
 * @param value value from 0 to 1
 */
export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)
}
