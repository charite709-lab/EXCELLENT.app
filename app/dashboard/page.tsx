import { redirect } from 'next/navigation';
import { getServerAuthSession } from '@/lib/auth';

export default async function DashboardPage() {
  const session = await getServerAuthSession();
  if (!session) {
    redirect('/api/auth/signin');
  }
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground">Welcome, {session.user?.name ?? 'User'}.</p>
    </div>
  );
}
