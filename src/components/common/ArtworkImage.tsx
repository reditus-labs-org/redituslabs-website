interface ArtworkImageProps {
  src: string;
  alt: string;
  className: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
}

export function ArtworkImage({
  src,
  alt,
  className,
  width,
  height,
  loading = 'lazy',
}: ArtworkImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={`section-artwork ${className}`}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
    />
  );
}
