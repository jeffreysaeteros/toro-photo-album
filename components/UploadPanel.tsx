'use client';
import { auth, db, storage } from '../lib/firestore';
import { ref, uploadBytesResumable } from 'firebase/storage';
import { useDropzone } from 'react-dropzone';
import { useAuthState } from 'react-firebase-hooks/auth';
import { v4 as uuid } from 'uuid';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useCallback, useState } from 'react';

const ACCEPTED = {
    'image/jpeg': ['.jpeg', '.jpg'],
    'image/heic': ['.heic', '.heif'],
    'image/heif': ['.heif'],
    'image/png': ['.png'], // optional
};

export default function UploadPanel() {
    const [user] = useAuthState(auth);
    const [busy, setBusy] = useState(false);

    const onDrop = useCallback(async (files: File[]) => {
        if (!user || files.length === 0) return;
        setBusy(true);
        try {
            for (const file of files) {
                const id = uuid();
                const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
                const originalPath = `gallery/originals/${id}.${ext}`;
                const storageRef = ref(storage, originalPath);
                await new Promise<void>((resolve, reject) => {
                    const task = uploadBytesResumable(storageRef, file, { contentType: file.type });
                    task.on('state_changed', undefined, reject, () => resolve());
                });
                await addDoc(collection(db, 'photos'), {
                    albumId: null,
                    storagePathOriginal: originalPath,
                    storageBaseWeb: `gallery/web/${id}`,
                    formats: { avif: true, webp: true, jpeg: true },
                    sizes: [480, 960, 1440, 2048],
                    width: 0,
                    height: 0,
                    mimeOriginal: file.type,
                    uploadedBy: { uid: user.uid, displayName: user.displayName || 'Anonymous' },
                    createdAt: serverTimestamp(),
                });
            }
            alert('Upload complete! Your photos will appear after processing.');
        } catch (e: unknown) {
            console.error(e);
            alert('Upload failed: ' + (e as Error).message);
        } finally {
            setBusy(false);
        }
    }, [user]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: ACCEPTED as Record<string, string[]>,
        multiple: true,
    });

    if (!user) return <p className="text-center mt-8">Please sign in to upload.</p>;

    return (
        <div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-10 text-center ${isDragActive ? 'bg-gray-50' : ''}`}>
            <input {...getInputProps()} />
            <p className="text-lg mb-2">Drag & drop photos here, or click to select</p>
            <p className="text-sm text-gray-500">JPEG / HEIC supported</p>
            {busy && <p className="mt-4">Uploading…</p>}
        </div>
    );
}
