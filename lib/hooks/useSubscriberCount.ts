// lib/hooks/useSubscriberCount.ts
import { useState, useEffect } from 'react';

interface SubscriberData {
  count: number;
  profile: {
    name: string;
    avatar: string;
    bio: string;
  };
}

export function useSubscriberCount() {
  const [data, setData] = useState<SubscriberData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/subscribers');
        if (!res.ok) throw new Error('Failed to fetch subscribers');

        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}