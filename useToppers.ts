import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Topper } from '@/lib/types';

export const TOPPER_YEARS = [2025, 2024, 2023] as const;

export function useToppers(year: number) {
  const [toppers, setToppers] = useState<Topper[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    (async () => {
      const { data, error: err } = await supabase
        .from('toppers')
        .select('*')
        .eq('year', year)
        .lte('rank', 5)
        .order('rank', { ascending: true });
      if (!active) return;
      if (err) setError(err.message);
      setToppers((data as Topper[]) ?? []);
      setLoading(false);
    })();

    return () => {
      active = false;
    };
  }, [year]);

  return { toppers, loading, error };
}
