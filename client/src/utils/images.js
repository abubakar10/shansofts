// Responsive srcset for self-hosted WebP content images.
// Each /images/<section>/<slug>.webp has a -640.webp sibling (see scripts/optimize-images.mjs).
export function imageSrcSet(src) {
  if (!src || !/^\/images\/.+\.webp$/.test(src)) return undefined
  return `${src.replace(/\.webp$/, '-640.webp')} 640w, ${src} 1200w`
}

export const SIZES = {
  card: '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw',
  article: '(min-width: 768px) 720px, 100vw',
  full: '100vw',
}
