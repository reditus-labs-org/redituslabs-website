interface ArtworkImageProps {
  src: string;
  alt: string;
  className: string;
}

export function ArtworkImage({ src, alt, className }: ArtworkImageProps) {
  return <img src={src} alt={alt} className={`section-artwork ${className}`} />;
}
