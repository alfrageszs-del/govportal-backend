import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Guard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) router.replace('/login');
    else setReady(true);
  }, [router]);

  if (!ready) return null;
  return <>{children}</>;
}