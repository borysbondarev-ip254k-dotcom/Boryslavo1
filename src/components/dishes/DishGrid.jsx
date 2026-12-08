import DishCard from './DishCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';

export default function DishGrid({ items, emptyTitle }) {
  if (items.length === 0) return <EmptyState title={emptyTitle} />;

  const categories = [...new Set(items.map((dish) => dish.category))];
  
  return (
    <>
      {categories.map((category) => {
        const group = items.filter((dish) => dish.category === category);
        return (
          <section key={category} className="dish-category">
            <h3 className="dish-category__title">{category}</h3>
            <ul className="dish-grid">
              {group.map((dish) => (
                <li key={dish.id}><DishCard dish={dish} /></li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}