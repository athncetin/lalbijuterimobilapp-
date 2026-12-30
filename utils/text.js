export const toUpper = (text) => text.replace(/i/g, 'İ').toUpperCase();

export function formatPrice(price) {
  const [whole, cents] = price.toFixed(2).split('.');
  return `${whole.replace(/\B(?=(\d{3})+$)/g, '.')},${cents} TL`;
}
