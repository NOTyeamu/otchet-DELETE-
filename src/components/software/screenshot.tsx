import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** Screenshots are 16:10. SVG placeholders are served as is, raster files go through the optimizer. */
export function Screenshot({ src, alt, className, priority, sizes = "(min-width: 1024px) 60vw, 100vw" }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      sizes={sizes}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      className={className}
    />
  );
}
