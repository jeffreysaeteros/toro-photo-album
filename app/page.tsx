import Header from 'components/Header';
import Body from 'components/Body';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex items-center justify-center min-h-screen">
        <Body />
      </main>
    </>
  );
}