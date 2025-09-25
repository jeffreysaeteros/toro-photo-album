'use client';
import Link from "next/link";

export default function Body() {
    return (
        <div className="flex items-center justify-center flex-col">
            <Link href="/">Gallery</Link>
            <Link href="/">Upload</Link>
            <Link href="/">Sign in</Link>
        </div>
    );
}