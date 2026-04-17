export function lightenColor(color: number, percent: number): number {
  const amount = Math.round(2.55 * percent);
  const red = Math.min(
    255,
    Math.max(0, ((color >> 16) & 0xff) + amount),
  );
  const green = Math.min(
    255,
    Math.max(0, ((color >> 8) & 0xff) + amount),
  );
  const blue = Math.min(255, Math.max(0, (color & 0xff) + amount));

  return (red << 16) + (green << 8) + blue;
}

function colorToHexString(color: number): string {
  return '#' + color.toString(16).padStart(6, '0');
}

export function buildFillSvgString(
  pathData: string,
  fillColor: number,
  alpha: number,
): string {
  const hexColor = colorToHexString(fillColor);
  return `<svg xmlns="http://www.w3.org/2000/svg"><path d="${pathData}" fill="${hexColor}" fill-opacity="${alpha}" /></svg>`;
}

export function buildStrokeSvgString(
  pathData: string,
  strokeColor: number,
  strokeWidth: number,
): string {
  const hexColor = colorToHexString(strokeColor);
  return `<svg xmlns="http://www.w3.org/2000/svg"><path d="${pathData}" fill="none" stroke="${hexColor}" stroke-width="${strokeWidth}" /></svg>`;
}
