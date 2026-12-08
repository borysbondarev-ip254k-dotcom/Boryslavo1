import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';

export default function MenuFilters({
  query,
  availableOnly,
  onQueryChange,
  onAvailableOnlyChange,
  onReset,
}) {
  return (
    <div className="menu-filters">
      <FormField id="menu-query" label="Пошук за назвою">
        <input
          id="menu-query"
          type="search"
          name="query"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </FormField>

      <label className="checkbox-field">
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={(event) => onAvailableOnlyChange(event.target.checked)}
        />
        Лише доступні сьогодні
      </label>

      <AppButton variant="secondary" onClick={onReset}>
        Скинути фільтри
      </AppButton>
    </div>
  );
}