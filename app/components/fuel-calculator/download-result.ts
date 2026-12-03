/**
 * Turns the off-screen result sheet into a PNG image and downloads it.
 * The browser renders the sheet, so Gujarati text and the ₹ sign come out
 * exactly as on screen. html-to-image is loaded only when the button is clicked.
 */

const PIXEL_RATIO = 2; // 794 px sheet → 1588 px wide image

function isWebKit(): boolean {
  const ua = navigator.userAgent;
  return /^((?!chrome|android|crios|fxios).)*safari/i.test(ua) || /iP(hone|ad|od)/.test(ua);
}

async function waitForAssets(node: HTMLElement): Promise<void> {
  if (document.fonts) await document.fonts.ready;
  await Promise.all(
    Array.from(node.querySelectorAll('img')).map((img) =>
      img.complete && img.naturalWidth > 0 ? undefined : img.decode().catch(() => undefined),
    ),
  );
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** e.g. Giriraj-Fuel-Comparison-Furnace-Oil-2026-12-03.png */
function resultFilename(fuel: string, date: Date): string {
  const fuelPart = fuel.trim().replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  return `Giriraj-Fuel-Comparison-${fuelPart}-${day}.png`;
}

export async function downloadFuelResultImage(sheet: HTMLElement, meta: { fuel: string; date: Date }): Promise<void> {
  const { toBlob, toCanvas } = await import('html-to-image');
  await waitForAssets(sheet);
  const options = { pixelRatio: PIXEL_RATIO, backgroundColor: '#ffffff' };
  // Safari often leaves out fonts and images on the first snapshot; a warm-up pass fixes it.
  if (isWebKit()) await toCanvas(sheet, options);
  const blob = await toBlob(sheet, options);
  if (!blob) throw new Error('Image export failed');
  downloadBlob(blob, resultFilename(meta.fuel, meta.date));
}
