import type { CSSProperties } from 'react';

interface AtlasArtProps {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export function AtlasArt({ name, x, y, w, h, label }: AtlasArtProps) {
  const style = {
    '--art-ratio': `${w}/${h}`,
    backgroundSize: `${(1536 / w) * 100}% ${(1024 / h) * 100}%`,
    backgroundPosition: `${(x / (1536 - w)) * 100}% ${(y / (1024 - h)) * 100}%`,
  } as CSSProperties;

  return <div className={`atlas-art ${name}`} role="img" aria-label={label} style={style} />;
}
