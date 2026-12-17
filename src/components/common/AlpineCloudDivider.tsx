import { useEffect, useRef } from 'react';

export interface AlpineCloudDividerProps {
  variant?: 'hero' | 'case-studies';
  className?: string;
}

const CLOUD_CACHE = new Map<string, HTMLCanvasElement>();

function hash2(ix: number, iy: number, seed: number): number {
  let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >> 13)) * 1274126177;
  n = n ^ (n >> 16);
  return (n >>> 0) / 4294967295;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, seed: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    value += amp * valueNoise(x * freq, y * freq, seed + i * 31);
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }
  return value / norm;
}

function billowFbm(x: number, y: number, seed: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = valueNoise(x * freq, y * freq, seed + i * 47);
    const puff = 1 - Math.abs(n * 2 - 1);
    value += amp * (puff * puff);
    norm += amp;
    amp *= 0.5;
    freq *= 2.07;
  }
  return value / norm;
}

function synthesizeCloudCanvas(variant: 'hero' | 'case-studies'): HTMLCanvasElement {
  const cached = CLOUD_CACHE.get(variant);
  if (cached) return cached;

  const width = 1440;
  const height = variant === 'hero' ? 230 : 190;
  const seed = variant === 'hero' ? 19 : 71;
  const aspect = width / height;

  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return offscreen;

  const img = ctx.createImageData(width, height);
  const data = img.data;

  for (let py = 0; py < height; py++) {
    const v = py / (height - 1);
    const paperBlend = smoothstep(0.66, 0.94, v);
    const floorDensity = smoothstep(0.58, 0.88, v);

    for (let px = 0; px < width; px++) {
      const u = px / (width - 1);
      const nx = u * aspect;

      // Low-frequency undulating cumulus bank heights along the mountain base
      const macroBank = fbm(nx * 0.44, 0.8, seed + 5, 3);
      const crestDetail = billowFbm(nx * 1.15, 2.3, seed + 13, 4);
      const valleyDip = variant === 'hero' ? 0.34 : 0.36;
      const ridgeHeight = valleyDip + (1 - crestDetail) * 0.28 + (macroBank - 0.5) * 0.22;

      // Domain-warped interior cauliflower cloud structure
      const warpX = (fbm(nx * 1.4, v * 1.5, seed + 29, 3) - 0.5) * 0.55;
      const warpY = (fbm(nx * 1.4 + 4.3, v * 1.5 + 1.9, seed + 41, 3) - 0.5) * 0.24;
      const wx = nx + warpX;
      const wy = v + warpY;

      const puffDensity = billowFbm(wx * 2.55, wy * 2.75, seed + 61, 5);
      const fineWisp = fbm(wx * 6.4, wy * 6.4, seed + 97, 3);

      const depthIntoCloud = v - ridgeHeight;
      const rawDensity =
        depthIntoCloud * 2.35 + (puffDensity - 0.34) * 0.86 + (fineWisp - 0.46) * 0.26;

      let alpha = smoothstep(-0.04, 0.34, rawDensity);
      alpha = Math.max(alpha, floorDensity);
      if (alpha <= 0.004) continue;

      // Directional sunlight relief toward upper right (+x, -y) matching Hero sun
      const puffLit = billowFbm((wx + 0.045) * 2.55, (wy - 0.055) * 2.75, seed + 61, 4);
      const ridgeLight = smoothstep(-0.18, 0.22, puffDensity - puffLit);
      const crownHeightBoost = 1 - smoothstep(0.18, 0.84, v);
      const light = Math.max(0, Math.min(1, 0.38 + ridgeLight * 0.48 + crownHeightBoost * 0.26));

      // Palette: sunlit white (#ffffff) over cool glacial blue-grey underbellies (#c4d8df),
      // tapering down cleanly into exact --paper (#f5f1e5) at the bottom seam.
      let r = 198 + light * 57;
      let g = 215 + light * 40;
      let b = 223 + light * 32;

      r = r + (245 - r) * paperBlend;
      g = g + (241 - g) * paperBlend;
      b = b + (229 - b) * paperBlend;

      const idx = (py * width + px) * 4;
      data[idx] = Math.round(r);
      data[idx + 1] = Math.round(g);
      data[idx + 2] = Math.round(b);
      data[idx + 3] = Math.round(Math.min(1, alpha) * 255);
    }
  }

  ctx.putImageData(img, 0, 0);
  CLOUD_CACHE.set(variant, offscreen);
  return offscreen;
}

/**
 * Photorealistic procedural FBM white alpine cloud bank that dissolves the cut
 * mountain bases into the warm paper canvas of the following section.
 */
export function AlpineCloudDivider({
  variant = 'hero',
  className = '',
}: AlpineCloudDividerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = canvasRef.current;
    if (!target) return;
    const source = synthesizeCloudCanvas(variant);
    target.width = source.width;
    target.height = source.height;
    const ctx = target.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, target.width, target.height);
      ctx.drawImage(source, 0, 0);
    }
  }, [variant]);

  return (
    <div
      className={`alpine-cloud-divider alpine-cloud-divider--${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="alpine-cloud-canvas" />
      <div className="alpine-cloud-apron" />
    </div>
  );
}
