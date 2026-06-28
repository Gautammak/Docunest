import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import {
  createDocumentAPI,
  deleteDocumentAPI,
  listDocumentsAPI,
  updateDocumentAPI,
} from '../../actions/document/document.action';

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 5,
  total: 0,
  totalPages: 1,
};

export function useDocumentsHook() {
  const hasAuthToken = Boolean(localStorage.getItem('authToken'));
  const [documents, setDocuments] = useState([]);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [query, setQuery] = useState({
    search: '',
    category: '',
    status: '',
    sortBy: 'updatedAt',
    sortOrder: 'desc',
    page: 1,
    limit: 5,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const requestParams = useMemo(
    () => ({
      page: query.page,
      limit: query.limit,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
      ...(query.search ? { search: query.search } : {}),
      ...(query.category ? { category: query.category } : {}),
      ...(query.status ? { status: query.status } : {}),
    }),
    [query]
  );

  const fetchDocuments = useCallback(async () => {
    if (!hasAuthToken) {
      setDocuments([]);
      setPagination(DEFAULT_PAGINATION);
      setError('');
      return;
    }

    setIsLoading(true);
    setError('');
    const response = await listDocumentsAPI(requestParams);

    if (response.success) {
      setDocuments(response.data || []);
      setPagination(response.pagination || DEFAULT_PAGINATION);
    } else {
      setError(response.message || 'Failed to load documents');
      toast.error(response.message || 'Failed to load documents');
    }

    setIsLoading(false);
  }, [hasAuthToken, requestParams]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const setSearch = useCallback((search) => {
    setQuery((prev) => ({ ...prev, search, page: 1 }));
  }, []);

  const setCategoryFilter = useCallback((category) => {
    setQuery((prev) => ({ ...prev, category, page: 1 }));
  }, []);

  const setStatusFilter = useCallback((status) => {
    setQuery((prev) => ({ ...prev, status, page: 1 }));
  }, []);

  const setPage = useCallback((page) => {
    setQuery((prev) => ({
      ...prev,
      page: typeof page === 'function' ? page(prev.page) : page,
    }));
  }, []);

  const setSort = useCallback((sortBy) => {
    setQuery((prev) => {
      const sortOrder =
        prev.sortBy === sortBy && prev.sortOrder === 'asc' ? 'desc' : 'asc';
      return { ...prev, sortBy, sortOrder, page: 1 };
    });
  }, []);

  const clearFilters = useCallback(() => {
    setQuery((prev) => ({
      ...prev,
      search: '',
      category: '',
      status: '',
      page: 1,
    }));
  }, []);

  const addDocument = useCallback(
    async (payload) => {
      setIsSaving(true);
      const response = await createDocumentAPI(payload);
      setIsSaving(false);

      if (!response.success) {
        toast.error(response.message || 'Failed to create document');
        return response;
      }

      toast.success(response.message || 'Document created successfully');
      await fetchDocuments();
      return response;
    },
    [fetchDocuments]
  );

  const updateDocument = useCallback(
    async (id, payload) => {
      setIsSaving(true);
      const response = await updateDocumentAPI(id, payload);
      setIsSaving(false);

      if (!response.success) {
        toast.error(response.message || 'Failed to update document');
        return response;
      }

      toast.success(response.message || 'Document updated successfully');
      await fetchDocuments();
      return response;
    },
    [fetchDocuments]
  );

  const deleteDocument = useCallback(
    async (id) => {
      setIsSaving(true);
      const response = await deleteDocumentAPI(id);
      setIsSaving(false);

      if (!response.success) {
        toast.error(response.message || 'Failed to delete document');
        return response;
      }

      toast.success(response.message || 'Document deleted successfully');
      await fetchDocuments();
      return response;
    },
    [fetchDocuments]
  );

  return {
    documents,
    pagination,
    query,
    isLoading,
    isSaving,
    error,
    fetchDocuments,
    setSearch,
    setCategoryFilter,
    setStatusFilter,
    setPage,
    setSort,
    clearFilters,
    addDocument,
    updateDocument,
    deleteDocument,
  };
}

export default useDocumentsHook;
