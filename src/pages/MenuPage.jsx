import { Link } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import MenuFilters from '../components/dishes/MenuFilters.jsx';
import DishGrid from '../components/dishes/DishGrid.jsx';
import useMenuFilters from '../hooks/useMenuFilters.js';
import useMenuSelection from '../hooks/useMenuSelection.js';
import { menu } from '../data/menu.js';

export default function MenuPage() {
  const {
    query, setQuery, availableOnly, setAvailableOnly,
    visibleItems, resetFilters,
  } = useMenuFilters(menu);

  const { cart } = useMenuSelection();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <PageHeading title="Меню" className="page-title-center" />

      <section className="menu-block" aria-labelledby="menu-title">
        <div className="menu-block__header">
          <h2 id="menu-title" className="menu-block__title">Страви</h2>
          <p className="menu-block__summary">Страв у меню: <strong>{menu.length}</strong></p>
        </div>

        <div className="menu-block__filters">
          <MenuFilters
            query={query} availableOnly={availableOnly}
            onQueryChange={setQuery} onAvailableOnlyChange={setAvailableOnly} onReset={resetFilters}
          />
        </div>
        <p className="menu-block__count">Показано страв: <strong>{visibleItems.length}</strong></p>
      </section>

      {totalItems > 0 && (
        <div className="cart-summary">
          <p className="cart-summary__text">
            У кошику страв: <strong>{totalItems}</strong>
          </p>
          <Link to="/orders/new" className="home-cta">Перейти до оформлення →</Link>
        </div>
      )}

      <section className="menu-list" aria-label="Список страв">
        <DishGrid
          items={visibleItems}
          emptyTitle={menu.length === 0 ? 'Меню ще не заповнено.' : 'За цими фільтрами нічого не знайдено.'}
        />
      </section>
    </>
  );
}