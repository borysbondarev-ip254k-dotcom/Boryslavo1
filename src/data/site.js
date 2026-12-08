// Єдине джерело даних про заклад: використовується у Hero, футері та на сторінці «Контакти».
export const SITE_NAME = 'BORYSLAVO';

const ADDRESS = 'Вулиця Довга 96, Івано-Франківськ';

export const CONTACTS = {
  address: ADDRESS,
  phone: '+380673434444',
  phoneDisplay: '+380673434444',
  mapEmbedSrc: `https://maps.google.com/maps?q=${encodeURIComponent(
    ADDRESS
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  mapSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`,
};

export const SCHEDULE = [
  { day: 'Понеділок', hours: '10:00 – 19:00' },
  { day: 'Вівторок', hours: '10:00 – 19:00' },
  { day: 'Середа', hours: '10:00 – 19:00' },
  { day: 'Четвер', hours: '10:00 – 19:00' },
  { day: 'П’ятниця', hours: '10:00 – 19:00' },
  { day: 'Субота', hours: '11:00 – 20:00' },
  { day: 'Неділя', hours: '11:00 – 20:00' },
];
