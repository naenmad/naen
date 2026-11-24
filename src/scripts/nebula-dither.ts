// The nebula is printed, not glowing: an ordered dither of three gas fields.
// It is drawn once into a small canvas and scaled up, so the grain has a fixed
// size and costs one paint instead of a per-frame shader.
const BLOBS = [
  { cx: 0.14, cy: 0.62, rx: 0.3, ry: 0.22, gain: 1 },
  { cx: 0.84, cy: 0.34, rx: 0.26, ry: 0.2, gain: 0.85 },
  { cx: 0.62, cy: 0.72, rx: 0.24, ry: 0.16, gain: 0.5 },
];

// Bayer 8x8, the classic ordered-dither threshold matrix.
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
];

const INK = [86, 122, 182];

export const initNebulaDither = () => {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-nebula-dither]');
  const host = canvas?.parentElement;
  if (!canvas || !host) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const paint = () => {
    const rect = host.getBoundingClientRect();
    if (rect.width === 0) return;

    // The buffer follows the layer's aspect, so a dot stays square at any window.
    // Height is capped first, then width follows, so tall phone layers stay square.
    const height = Math.max(200, Math.min(1000, Math.round((620 * rect.height) / rect.width)));
    const width = Math.max(160, Math.round((height * rect.width) / rect.height));
    canvas.width = width;
    canvas.height = height;

    const image = context.createImageData(width, height);
    const pixels = image.data;

    for (let y = 0; y < height; y += 1) {
      const v = y / (height - 1);
      for (let x = 0; x < width; x += 1) {
        const u = x / (width - 1);
        let field = 0;

        for (const blob of BLOBS) {
          const dx = (u - blob.cx) / blob.rx;
          const dy = (v - blob.cy) / blob.ry;
          field += blob.gain * Math.exp(-(dx * dx + dy * dy) * 1.55);
        }

        // A floor keeps empty sky empty. Without it the whole viewport turns into
        // an even screen door instead of gas that gathers and thins out.
        field = Math.max(0, field - 0.06);
        const density = Math.min(0.55, field * 1.15);

        // A little jitter breaks the ordered grid into grain, so the pattern reads
        // as printed stipple rather than woven fabric.
        const jitter = (Math.random() - 0.5) * 0.16;
        const threshold = (BAYER[(y % 8) * 8 + (x % 8)] + 0.5) / 64 + jitter;
        const offset = (y * width + x) * 4;

        pixels[offset] = INK[0];
        pixels[offset + 1] = INK[1];
        pixels[offset + 2] = INK[2];
        pixels[offset + 3] = density > threshold ? 96 : 0;
      }
    }

    context.putImageData(image, 0, 0);
  };

  paint();

  let resizeTimer = 0;
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(paint, 220);
    },
    { passive: true },
  );
};
