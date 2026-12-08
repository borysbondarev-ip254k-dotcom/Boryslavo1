import { useEffect } from 'react';
import { SITE_NAME } from '../../data/site.js';

export default function PageHeading({ title, className }) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | ${SITE_NAME}`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  return <h1 className={className}>{title}</h1>;
}
