'use client';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from 'lib/firestore';
import { useEffect, useState } from 'react';
import PhotoCard from 'components/PhotoCard';
import { Photo } from 'types/photo';

export default function GalleryGrid() {
    const [photos, setPhotos] = useState<Photo[]>([]);

    useEffect(() => {
        const q = query(collection(db, 'photos'), orderBy('createdAt', 'desc'), limit(100));
        const unsub = onSnapshot(q, (snap) => {
            setPhotos(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Photo, 'id'>) })));
        });
        return () => unsub();
    }, []);

    return (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((p) => <PhotoCard key={p.id} p={p} />)}
        </div>
    );
}
