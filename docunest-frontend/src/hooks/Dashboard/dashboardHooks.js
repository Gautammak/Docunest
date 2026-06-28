import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getDocumentDashboardAPI } from '../../actions/document/document.action';

const emptyDashboard = {
  stats: {
    total: 0,
    published: 0,
    draft: 0,
    archived: 0,
  },
  recentDocuments: [],
  categories: [],
};

export function useDashboardHook() {
  const [dashboard, setDashboard] = useState(emptyDashboard);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = useCallback(async () => {
    setIsLoading(true);
    setError('');
    const response = await getDocumentDashboardAPI();

    if (response.success) {
      setDashboard(response.data || emptyDashboard);
    } else {
      setError(response.message || 'Failed to load dashboard');
      toast.error(response.message || 'Failed to load dashboard');
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      setIsLoading(true);
      setError('');
      const response = await getDocumentDashboardAPI();

      if (!isMounted) {
        return;
      }

      if (response.success) {
        setDashboard(response.data || emptyDashboard);
      } else {
        setError(response.message || 'Failed to load dashboard');
        toast.error(response.message || 'Failed to load dashboard');
      }

      setIsLoading(false);
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    dashboard,
    isLoading,
    error,
    fetchDashboard,
  };
}

export default useDashboardHook;
