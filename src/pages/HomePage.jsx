import MenuFacts from '../components/dishes/MenuFacts.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import { SITE_NAME } from '../data/site.js';

const facts = [
  'Свіжі інгредієнти: готуємо з продуктів щоденного постачання.',
  'Органічні продукти: обираємо перевірених постачальників.',
  'Понад 500 гостей: нам довіряють щодня.',
  'Об’єднуємо замовлення: з різних закладів в одне.',
  'Економія часу: замовляйте з кількох місць за кілька кліків.',
];

export default function HomePage() {
  return (
    <>
      <section className="home-block" aria-labelledby="about-title">
        <HeroSection />

        <div className="home-block__body">
          <h2 id="about-title" className="home-block__title">
            Про заклад
          </h2>
          <p>
            {SITE_NAME} — це місце, де гастрономія зустрічається з творчістю.
            Ми створюємо незабутній смак для кожного відвідувача.
          </p>
          <p>
            Наша спілка різних постачальників об’єдналася в спільний проєкт.
            Ми пропонуємо унікальну можливість замовити страви з різних
            закладів одночасно, але зручно отримати все разом, як ніби
            з одного місця.
          </p>
          <p>
            <strong>{SITE_NAME} — швидко, зручно, смачно!</strong>
          </p>
        </div>
      </section>

      <section className="facts-section" aria-labelledby="facts-title">
        <h2 id="facts-title">Цікаві факти</h2>
        <MenuFacts items={facts} />
      </section>
    </>
  );
}
