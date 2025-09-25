'use client';
import { webVariantURL, storagePublicURL } from 'lib/urls';

type Props = { base: string; alt?: string; widths?: number[] };
export default function ResponsiveImage({ base, alt = '', widths = [480, 960, 1440, 2048] }: Props) {
    const avif = widths.map(w => `${webVariantURL(base, w, 'avif')} ${w}w`).join(', ');
    const webp = widths.map(w => `${webVariantURL(base, w, 'webp')} ${w}w`).join(', ');
    const jpg = widths.map(w => `${webVariantURL(base, w, 'jpg')} ${w}w`).join(', ');
    return (
        <picture>
            <source type="image/avif" srcSet={avif} />
            <source type="image/webp" srcSet={webp} />
            <img
                src={storagePublicURL(`${base}-960.jpg`)}
                srcSet={jpg}
                sizes="(min-width:1024px)25vw,(min-width:640px)33vw,50vw"
                alt={alt}
                loading="lazy"
                decoding="async"
                className="w-full h-64 object-cover"
            />
        </picture>
    );
}