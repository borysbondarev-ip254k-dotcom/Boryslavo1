import useFontSize from '../../hooks/useFontSize.js';

const OPTIONS = [
  { value: 'normal', label: 'A', modifier: '' },
  { value: 'large', label: 'A+', modifier: ' setting-btn--lg' },
  { value: 'xlarge', label: 'A++', modifier: ' setting-btn--xl' },
];

export default function FontSizeSwitcher() {
  const { fontSize, setFontSize } = useFontSize();

  return (
    <div className="setting-group">
      <div className="setting-group__label">Розмір шрифту:</div>
      <div className="setting-group__buttons">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`setting-btn${option.modifier}${fontSize === option.value ? ' setting-btn--active' : ''}`}
            aria-pressed={fontSize === option.value}
            onClick={() => setFontSize(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
