import { Link, useParams } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import AvailabilityBadge from '../components/dishes/AvailabilityBadge.jsx';
import DishCartControls from '../components/dishes/DishCartControls.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { menu } from '../data/menu.js';

// Сторінка однієї страви: маршрут /menu/:dishId
export default function DishDetailsPage() {
  const { dishId } = useParams();
  const dish = menu.find((item) => item.id === dishId);

  if (!dish) {
    return <NotFoundPage title="Страву не знайдено" message="Такої страви немає в меню." />;
  }

  return (
    <article className="dish-details">
      <PageHeading title={dish.name} />

      <div className="dish-details__layout">
        {dish.image && (
          <img className="dish-details__image" src={dish.image} alt={dish.name} />
        )}

        <div className="dish-details__body">
          <p className="dish-card__category">{dish.category}</p>
          <p><AvailabilityBadge available={dish.available} /></p>
          <p>{dish.description}</p>
          <p><strong>Склад:</strong> {dish.composition}</p>
          <p><strong>Вага:</strong> {dish.weight}</p>
          {dish.vegetarian && <p className="diet">Вегетаріанська страва</p>}
          <p className="dish-card__price"><strong>Ціна:</strong> {dish.price} грн</p>

          <DishCartControls dish={dish} />
          <p><Link to="/menu">← Назад до меню</Link></p>
        </div>
      </div>
    </article>
  );
}
