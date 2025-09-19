// components/UpgradeButton.tsx
'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';

export default function UpgradeButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { data: session, update } = useSession();

  const handleUpgrade = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`/api/tenants/${session?.user.tenantSlug}/upgrade`, {
        method: 'POST'
      });

      if (response.ok) {
        setMessage('Successfully upgraded to Pro plan!');
        // Update session to reflect new plan
        await update({
          ...session,
          user: {
            ...session?.user,
            tenantPlan: 'pro'
          }
        });
      } else {
        setMessage('Failed to upgrade. Please try again.');
      }
    } catch (error) {
      setMessage('Failed to upgrade. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (session?.user.tenantPlan === 'pro') {
    return (
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
        You're on the Pro plan! Enjoy unlimited notes.
      </div>
    );
  }

  return (
    <div className="bg-blue-100 border border-blue-400 text-blue-700 p-4 rounded">
      <h3 className="font-bold text-lg mb-2">Upgrade to Pro</h3>
      <p className="mb-2">Free plan is limited to 3 notes. Upgrade to Pro for unlimited notes!</p>
      <button
        onClick={handleUpgrade}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {loading ? 'Upgrading...' : 'Upgrade to Pro'}
      </button>
      {message && <p className="mt-2">{message}</p>}
    </div>
  );
}