import { IMAGE_WIDTHS } from '../data/imageManifest';

/**
 * Turns a photo path from content.ts ("/src/assets/images/<name>.jpg") into
 * <img> props that load a WebP sized for the slot: the browser picks the
 * smallest file from `srcSet` that covers `sizes` at the screen's pixel density.
 * Falls back to the original file for photos the optimize script hasn't seen.
 */
export function responsiveImg(path: string, sizes: string) {
  const name = path.split('/').pop()?.replace(/\.[a-z]+$/i, '') ?? '';
  const widths = IMAGE_WIDTHS[name];
  if (!widths) return { src: path };
  const url = (w: number) => `/img/${name}-${w}.webp`;
  return {
    src: url(widths[widths.length - 1]),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(', '),
    sizes,
  };
}
