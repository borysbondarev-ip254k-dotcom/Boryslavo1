import useTheme from '../../hooks/useTheme.js';

const OPTIONS = [
  { value: 'light', label: '☀️ Світла' },
  { value: 'dark', label: '🌙 Темна' },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="setting-group">
      <div className="setting-group__label">Тема оформлення:</div>
      <div className="setting-group__buttons">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`setting-btn${theme === option.value ? ' setting-btn--active' : ''}`}
            aria-pressed={theme === option.value}
            onClick={() => setTheme(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
