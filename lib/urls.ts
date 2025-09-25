export function storagePublicURL(path: string) {
    const bucket = process.env.NEXT_PUBLIC_FB_STORAGE_BUCKET!;
    const encoded = encodeURIComponent(path);
    return `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encoded}?alt=media`;
}

export function webVariantURL(storageBaseWeb: string, w: number, ext: 'avif' | 'webp' | 'jpg' = 'webp') {
    return storagePublicURL(`${storageBaseWeb}-${w}.${ext}`);
}