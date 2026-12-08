import { CONTACTS } from '../../data/site.js';

export default function ContactInfo() {
  return (
    <address className="contact-info">
      <p>
        <strong>Адреса:</strong> {CONTACTS.address}
      </p>
      <p>
        <strong>Телефон:</strong>{' '}
        <a href={`tel:${CONTACTS.phone}`}>{CONTACTS.phoneDisplay}</a>
      </p>
      <p>
        <a href={CONTACTS.directionsUrl} target="_blank" rel="noopener noreferrer">
          Прокласти маршрут у Google Maps
        </a>
      </p>
    </address>
  );
}
