/**
 * Responsive, lazy-loaded image with reserved space (no layout shift).
 *
 *   <Img image={images.hero} />                        natural aspect ratio
 *   <Img image={images.room1} ratio="4 / 3" />          force a crop
 *   <Img image={…} ratio="css" className="aspect-[4/3] lg:aspect-[4/5]" />   responsive crop via Tailwind
 *   <Img image={images.hero} fill eager className="absolute inset-0" />
 *
 * `image` comes from src/data/images.js. If it has a `webp` entry a <picture>
 * is rendered so modern browsers get WebP automatically.
 * Use `eager` ONLY for the single largest image above the fold (the hero).
 */
export default function Img({
  image,
  alt,
  sizes = '100vw',
  eager = false,
  fill = false,
  ratio,
  className = '',
  imgClassName = '',
}) {
  const { src, webp, srcSet, width, height, position } = image;

  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={alt ?? image.alt ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${imgClassName}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );

  return (
    <div
      className={`overflow-hidden bg-ivory-dark ${fill ? 'h-full w-full' : ''} ${className}`}
      style={fill || ratio === 'css' ? undefined : { aspectRatio: ratio ?? `${width} / ${height}` }}
    >
      {webp ? (
        <picture className="contents">
          <source type="image/webp" srcSet={webp} sizes={sizes} />
          {img}
        </picture>
      ) : (
        img
      )}
    </div>
  );
}
