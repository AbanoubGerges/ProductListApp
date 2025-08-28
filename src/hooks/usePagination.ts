import { useCallback, useMemo, useState } from 'react';

export default function usePagination<T>(data: T[], pageSize = 10) {
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const displayed = useMemo(
    () => data.slice(0, page * pageSize),
    [data, page, pageSize],
  );

  const loadMore = useCallback(() => {
    if (page * pageSize >= data.length || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setPage(p => p + 1);
      setLoadingMore(false);
    }, 450);
  }, [data.length, page, pageSize, loadingMore]);

  const reset = useCallback(() => {
    setPage(1);
  }, []);

  return { displayed, loadMore, loadingMore, reset };
}
