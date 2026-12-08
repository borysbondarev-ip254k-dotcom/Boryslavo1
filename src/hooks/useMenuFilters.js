import { useMemo } from 'react';
import { useSearchParams } from 'react-router';

export default function useMenuFilters(items) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const availableOnly = searchParams.get('available') === '1';

  const normalizedQuery = query.trim().toLowerCase();

  // useMemo: список перераховується лише при зміні вихідних даних або фільтрів
  const visibleItems = useMemo(
    () =>
      items.filter((item) => {
        const matchesQuery = item.name.toLowerCase().includes(normalizedQuery);
        const matchesAvailable = !availableOnly || item.available;
        return matchesQuery && matchesAvailable;
      }),
    [items, normalizedQuery, availableOnly]
  );

  function setQuery(value) {
    const next = new URLSearchParams(searchParams);
    if (value === '') next.delete('q');
    else next.set('q', value);
    setSearchParams(next, { replace: true });
  }

  function setAvailableOnly(value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('available', '1');
    else next.delete('available');
    setSearchParams(next);
  }

  function resetFilters() {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    next.delete('available');
    setSearchParams(next);
  }

  return {
    query, setQuery,
    availableOnly, setAvailableOnly,
    visibleItems, resetFilters,
  };
}
