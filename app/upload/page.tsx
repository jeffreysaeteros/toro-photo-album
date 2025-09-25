import Header from 'components/Header';
import UploadPanel from 'components/UploadPanel';

export default function UploadPage() {
    return (
        <main>
            <Header />
            <div className="max-w-3xl mx-auto p-4">
                <UploadPanel />
            </div>
        </main>
    );
}