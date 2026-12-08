import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';

export default function OrderFilters({
  query, type, help, sort,
  onQueryChange, onTypeChange, onHelpChange, onSortChange, onReset
}) {
  return (
    <div className="menu-filters order-filters">
      <FormField id="order-q" label="Пошук">
        <input
          id="order-q"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Страва або коментар..."
        />
      </FormField>

      <FormField id="order-type" label="Тип">
        <select id="order-type" value={type} onChange={(e) => onTypeChange(e.target.value)}>
          <option value="all">Усі</option>
          <option value="table">До столика</option>
          <option value="takeaway">З собою</option>
        </select>
      </FormField>

      <FormField id="order-help" label="Допомога">
        <select id="order-help" value={help} onChange={(e) => onHelpChange(e.target.value)}>
          <option value="all">Усі</option>
          <option value="yes">Потрібна</option>
          <option value="no">Не потрібна</option>
        </select>
      </FormField>

      <FormField id="order-sort" label="Сортування">
        <select id="order-sort" value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="newest">Спочатку нові</option>
          <option value="dish">За назвою страви</option>
          <option value="quantity-asc">Спочатку менші</option>
          <option value="quantity-desc">Спочатку більші</option>
        </select>
      </FormField>

      <AppButton variant="secondary" onClick={onReset}>Скинути</AppButton>
    </div>
  );
}