import { CONTACTS, SITE_NAME } from '../../data/site.js';

const heroImage = 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80';

export default function HeroSection() {
  return (
    <div className="hero">
      <div className="hero__image">
        <img src={heroImage} alt={`Страви ${SITE_NAME}`} />
      </div>

      <div className="hero__info">
        <div className="hero__info-inner">
          <div className="hero__col">
            <p className="hero__label">Адреса:</p>
            <p className="hero__value">{CONTACTS.address}</p>
            <a
              className="hero__action"
              href={CONTACTS.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
              Подивитись на карті
            </a>
          </div>

          <div className="hero__col">
            <p className="hero__label">Телефон</p>
            <p className="hero__value hero__value--phone">{CONTACTS.phoneDisplay}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
