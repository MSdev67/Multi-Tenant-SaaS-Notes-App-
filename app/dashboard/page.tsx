// app/dashboard/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import NoteList from '@/components/NoteList';
import NoteForm from '@/components/NoteForm';
import UpgradeButton from '@/components/UpgradeButton';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [refreshNotes, setRefreshNotes] = useState(0);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">
              {session.user.email} ({session.user.role})
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {session.user.tenantSlug} - {session.user.tenantPlan}
            </span>
            <button
              onClick={() => router.push('/api/auth/signout')}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <NoteForm onNoteCreated={() => setRefreshNotes(prev => prev + 1)} />
            </div>
            
            <div className="space-y-8">
              <UpgradeButton />
              
              {session.user.role === 'admin' && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold mb-4">Admin Actions</h2>
                  <button className="bg-green-500 text-white px-4 py-2 rounded">
                    Invite Users
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-8">
            <NoteList key={refreshNotes} />
          </div>
        </div>
      </main>
    </div>
  );
}