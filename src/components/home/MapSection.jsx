import { CONTACTS, SITE_NAME } from '../../data/site.js';

export default function MapSection() {
  return (
    <div className="map-frame">
      <iframe
        title={`Мапа розташування ${SITE_NAME}`}
        src={CONTACTS.mapEmbedSrc}
        width="100%"
        height="360"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
