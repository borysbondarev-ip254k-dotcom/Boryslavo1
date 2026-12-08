// src/components/dishes/MenuFacts.jsx
export default function MenuFacts({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <ul className="facts-grid">
      {items.map((fact, index) => {
        const separator = fact.indexOf(': ');
        const title = separator === -1 ? fact : fact.slice(0, separator);
        const body = separator === -1 ? '' : fact.slice(separator + 2);

        return (
          <li key={index} className="fact-card">
            <span className="fact-card__number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="fact-card__content">
              <h3 className="fact-card__title">{title}</h3>
              {body && <p className="fact-card__body">{body}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}