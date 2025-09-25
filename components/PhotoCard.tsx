'use client';
import ResponsiveImage from './ResponsiveImage';
import { Photo } from 'types/photo';
import { storagePublicURL } from 'lib/urls';

export default function PhotoCard({ p }: { p: Photo }) {
    return (
        <figure className="group overflow-hidden rounded-xl border">
            <ResponsiveImage base={p.storageBaseWeb} alt="" />
            <figcaption className="flex items-center justify-between text-sm p-2 border-t">
                <span>Uploaded by {p.uploadedBy?.displayName ?? 'Someone'}</span>
                <a href={storagePublicURL(p.storagePathOriginal)} download className="underline">Download</a>
            </figcaption>
        </figure>
    );
}