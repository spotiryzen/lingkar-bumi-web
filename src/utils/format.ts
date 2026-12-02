export function formatIDR(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export function formatWeightFromGrams(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toLocaleString('id-ID', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    })} kg`;
  }
  return `${Math.round(grams).toLocaleString('id-ID')} g`;
}

export function formatTimeNow(): string {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
