// Builds a srcset for photos produced by scripts/optimize-images.mjs (name-640.webp, name-1024.webp, name.webp)
export function srcset(src: string, fullWidth: number): string {
  const base = src.replace(/\.webp$/, '');
  return `${base}-640.webp 640w, ${base}-1024.webp 1024w, ${src} ${fullWidth}w`;
}
