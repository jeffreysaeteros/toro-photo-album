export type Photo = {
    id: string;
    albumId: string | null;
    storagePathOriginal: string;
    storageBaseWeb: string;
    formats: { avif: boolean; webp: boolean; jpeg: boolean };
    sizes: number[];
    width: number;
    height: number;
    mimeOriginal: string;
    uploadedBy: { uid: string; displayName: string };
    createdAt?: Date;
};