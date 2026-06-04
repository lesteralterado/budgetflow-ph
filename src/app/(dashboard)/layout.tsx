import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!DEMO_MODE) {
    const { auth } = await import('@clerk/nextjs/server');
    const { userId } = await auth();
  
    if (!userId) {
      redirect('/sign-in');
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">{children}</main>
      </div>
    </div>
  );
}