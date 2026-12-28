import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { University } from '@/types';
import { DEFAULT_GRADING_SCALE } from './constants';

export function useUniversities() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUniversities() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('universities')
          .select('*')
          .order('name');

        if (error) throw error;

        const mapped: University[] = (data || []).map(row => ({
          id: row.id,
          name: row.name,
          logoUrl: row.logo_url || undefined,
          gradingScale: row.grading_scale || DEFAULT_GRADING_SCALE
        }));

        setUniversities(mapped);
      } catch (err: any) {
        setError(err.message || 'Failed to load universities');
      } finally {
        setLoading(false);
      }
    }

    fetchUniversities();
  }, []);

  return { universities, loading, error };
}
