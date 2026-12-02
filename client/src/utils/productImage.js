import productFallback from '../assets/product-fallback.svg';

export function handleProductImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = productFallback;
}
