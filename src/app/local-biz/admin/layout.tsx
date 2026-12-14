import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getServerAdminSession } from '@/lib/admin-session-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Local Business Admin | JoinGroupLinks.in',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function LocalBizAdminProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerAdminSession();
  if (!session) {
    redirect('/');
  }
  return <>{children}</>;
}
