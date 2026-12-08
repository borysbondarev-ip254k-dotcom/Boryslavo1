import { useState } from 'react';
import { Link } from 'react-router';
import AvailabilityBadge from './AvailabilityBadge.jsx';
import DishCartControls from './DishCartControls.jsx';
import AppButton from '../ui/AppButton.jsx';
import useMenuSelection from '../../hooks/useMenuSelection.js';

export default function DishCard({ dish }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { cart } = useMenuSelection();
  const descriptionId = `dish-${dish.id}-description`;
  const inCart = cart.some((item) => item.dishId === dish.id);

  return (
    <article className={`dish-card${inCart ? ' dish-card--selected' : ''}`}>
      {dish.image && (
        <img className="dish-card__image" src={dish.image} alt={dish.name} loading="lazy" />
      )}

      <h3 className="dish-card__title">
        <Link to={`/menu/${encodeURIComponent(dish.id)}`}>{dish.name}</Link>
      </h3>

      <p className="dish-card__category">{dish.category}</p>
      <p><AvailabilityBadge available={dish.available} /></p>

      <AppButton
        variant="secondary"
        aria-expanded={detailsOpen}
        aria-controls={descriptionId}
        onClick={() => setDetailsOpen((prev) => !prev)}
      >
        {detailsOpen ? 'Згорнути опис' : 'Показати опис'}
      </AppButton>

      <div id={descriptionId} hidden={!detailsOpen}>
        <p>{dish.description}</p>
        <p className="composition"><strong>Склад:</strong> {dish.composition}</p>
        <p className="weight"><strong>Вага:</strong> {dish.weight}</p>
      </div>

      <p className="dish-card__price"><strong>Ціна:</strong> {dish.price} грн</p>

      <DishCartControls dish={dish} />
    </article>
  );
}
