import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') setAuthed(!!localStorage.getItem('token'));
  }, []);

  return (
    <div>
      <header className="bg-primary text-white">
        <div className="container-app py-4 flex items-center justify-between">
          <Link href="/"><span className="text-xl font-semibold">ГосПортал | IC</span></Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/acts-gov">Акты правительства</Link>
            <Link href="/acts-court">Акты суда</Link>
            <Link href="/fines">Штрафы</Link>
            <Link href="/wanted">Розыск</Link>
            <Link href="/appointments">Запись на приём</Link>
            {authed ? <Link href="/dashboard">Кабинет</Link> : <Link href="/login">Войти</Link>}
          </nav>
        </div>
      </header>
      <main className="container-app py-8">{children}</main>
      <footer className="mt-16 border-t">
        <div className="container-app py-6 text-sm text-gray-500">Сервис для ролевого IC-взаимодействия. Форумы и OOC не упоминаются.</div>
      </footer>
    </div>
  );
}