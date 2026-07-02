import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge conditional class names and de-duplicate conflicting Tailwind
 * utilities (later wins). Use everywhere instead of manual template strings.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format a number as ZAR currency, e.g. 138600 -> "R138 600". */
export function formatCurrency(value: number, opts?: { decimals?: number }) {
  const decimals = opts?.decimals ?? 0
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(Number.isFinite(value) ? value : 0)
}

/** Format a plain number with thousands separators, e.g. 2496 -> "2 496". */
export function formatNumber(value: number, opts?: { decimals?: number }) {
  const decimals = opts?.decimals ?? 0
  return new Intl.NumberFormat('en-ZA', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(Number.isFinite(value) ? value : 0)
}

/** Clamp a number into the inclusive [min, max] range. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}
