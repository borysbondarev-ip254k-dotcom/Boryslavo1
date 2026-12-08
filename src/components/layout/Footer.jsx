import { CONTACTS, SCHEDULE, SITE_NAME } from '../../data/site.js';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          {/* Колонка 1: контакти + графік */}
          <div className="site-footer__col">
            <h3 className="site-footer__heading">Контактні дані</h3>
            <address className="site-footer__address">
              <p>{CONTACTS.address}</p>
              <p>
                <a href={`tel:${CONTACTS.phone}`}>{CONTACTS.phoneDisplay}</a>
              </p>
            </address>

            <h3 className="site-footer__heading">Робочий час</h3>
            <ul className="site-footer__schedule">
              {SCHEDULE.map((item) => (
                <li key={item.day}>
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 2: карта */}
          <div className="site-footer__col">
            <h3 className="site-footer__heading">На карті</h3>
            <div className="site-footer__map">
              <iframe
                title={`Мапа розташування ${SITE_NAME}`}
                src={CONTACTS.mapEmbedSrc}
                width="100%"
                height="220"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={CONTACTS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__directions"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
              Отримати розташування
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {CURRENT_YEAR} {SITE_NAME}. Усі права захищено.
          </p>
        </div>
      </div>
    </footer>
  );
}
