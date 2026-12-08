import { Link } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import OrderFilters from '../components/orders/OrderFilters.jsx';
import OrderCard from '../components/orders/OrderCard.jsx';
import useOrders from '../hooks/useOrders.js';
import useOrderFilters from '../hooks/useOrderFilters.js';
import useDeleteOrder from '../hooks/useDeleteOrder.js';
import { menu } from '../data/menu.js';

// Стани завантаження та помилки обробляє OrdersGate (див. OrdersLayout).
export default function OrdersPage() {
  const { orders, reload, isMutating } = useOrders();
  const filters = useOrderFilters(orders, menu);
  const deleteWithConfirmation = useDeleteOrder();

  async function handleDelete(order) {
    if (isMutating) return;
    await deleteWithConfirmation(order);
  }

  return (
    <div className="orders-list-page">
      <PageHeading title="Мої замовлення" className="page-title-center" />

      <div className="orders-toolbar">
        <Link to="/menu" className="app-button app-button-secondary">До меню</Link>

        <div className="orders-toolbar__group">
          <button
            type="button"
            className="app-button app-button-secondary"
            disabled={isMutating}
            onClick={() => void reload()}
          >
            Оновити дані
          </button>
          <Link to="/orders/new" className="app-button app-button-primary">+ Нове замовлення</Link>
        </div>
      </div>

      {orders.length === 0 ? (
        <EmptyState title="Замовлень ще немає.">
          <p>Створіть перше замовлення з меню.</p>
          <p>
            <Link to="/menu" className="home-cta">Перейти до меню →</Link>
          </p>
        </EmptyState>
      ) : (
        <>
          <div className="orders-filters-wrapper">
            <OrderFilters
              query={filters.query}
              type={filters.type}
              help={filters.help}
              sort={filters.sort}
              onQueryChange={filters.setQuery}
              onTypeChange={filters.setType}
              onHelpChange={filters.setHelp}
              onSortChange={filters.setSort}
              onReset={filters.resetFilters}
            />
          </div>

          <p className="orders-count-text">
            Показано замовлень: <strong>{filters.visibleOrders.length}</strong> із {orders.length}
          </p>

          {filters.visibleOrders.length === 0 ? (
            <EmptyState title="За цими умовами нічого не знайдено.">
              <button
                type="button"
                className="app-button app-button-primary"
                onClick={filters.resetFilters}
              >
                Скинути фільтри
              </button>
            </EmptyState>
          ) : (
            <div className="orders-list">
              {filters.visibleOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onDelete={handleDelete}
                  isMutating={isMutating}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}