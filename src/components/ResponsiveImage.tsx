import type { PropertyImage } from "../types/content";
interface Props {
  image: PropertyImage;
  sizes: string;
  className?: string;
  priority?: boolean;
}
export function ResponsiveImage({
  image,
  sizes,
  className,
  priority = false,
}: Props) {
  return (
    <picture>
      {image.sources?.map((source) => (
        <source
          key={source.media ?? source.type}
          media={source.media}
          type={source.type}
          srcSet={source.srcSet}
          sizes={source.media ? "100vw" : sizes}
        />
      ))}
      <img
        className={className}
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? sizes : undefined}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}
