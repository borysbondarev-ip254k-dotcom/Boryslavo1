import { useMemo } from 'react';
import { useSearchParams } from 'react-router';

const itemsOf = (order) => (Array.isArray(order.items) ? order.items : []);

function createdAt(order) {
  const time = Date.parse(order.created_at ?? '');
  return Number.isNaN(time) ? null : time;
}

export default function useOrderFilters(orders, menu) {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const type = searchParams.get('type') ?? 'all';
  const help = searchParams.get('help') ?? 'all';
  const sort = searchParams.get('sort') ?? 'newest';

  const names = useMemo(() => new Map(menu.map((item) => [item.id, item.name])), [menu]);
  const normalizedQuery = query.trim().toLowerCase();

  const visibleOrders = useMemo(() => {
    const filtered = orders.filter((order) => {
      const dishName = itemsOf(order).map((item) => names.get(item.dishId) ?? '').join(' ');
      const text = `${dishName} ${order.comment ?? ''}`.toLowerCase();

      const matchesQuery = text.includes(normalizedQuery);
      const matchesType = type === 'all' || order.orderType === type;
      const matchesHelp = help === 'all' || (help === 'yes' ? order.needsHelp : !order.needsHelp);

      return matchesQuery && matchesType && matchesHelp;
    });

    // Копія масиву: стан orders з контексту не мутуємо
    return [...filtered].sort((a, b) => {
      if (sort === 'quantity-asc' || sort === 'quantity-desc') {
        const qtyA = itemsOf(a).reduce((sum, item) => sum + Number(item.quantity), 0);
        const qtyB = itemsOf(b).reduce((sum, item) => sum + Number(item.quantity), 0);
        return sort === 'quantity-asc' ? qtyA - qtyB : qtyB - qtyA;
      }

      if (sort === 'dish') {
        const nameA = names.get(itemsOf(a)[0]?.dishId) ?? '';
        const nameB = names.get(itemsOf(b)[0]?.dishId) ?? '';
        return nameA.localeCompare(nameB, 'uk');
      }

      // За замовчуванням — спочатку нові (за датою створення), інакше за ідентифікатором
      const timeA = createdAt(a);
      const timeB = createdAt(b);
      if (timeA !== null && timeB !== null && timeA !== timeB) return timeB - timeA;
      return String(a.id).localeCompare(String(b.id));
    });
  }, [orders, names, normalizedQuery, type, help, sort]);

  function setParam(name, value, defaultValue) {
    const next = new URLSearchParams(searchParams);
    if (value === defaultValue) next.delete(name);
    else next.set(name, value);
    setSearchParams(next);
  }

  function resetFilters() {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    next.delete('type');
    next.delete('help');
    next.delete('sort');
    setSearchParams(next);
  }

  return {
    query, type, help, sort, visibleOrders,
    setQuery: (v) => setParam('q', v, ''),
    setType: (v) => setParam('type', v, 'all'),
    setHelp: (v) => setParam('help', v, 'all'),
    setSort: (v) => setParam('sort', v, 'newest'),
    resetFilters,
  };
}
