export default function AvailabilityBadge({ available }) {
  const label = available ? 'Є сьогодні' : 'Тимчасово немає';
  const className = available ? 'status available' : 'status';

  return <span className={className}>{label}</span>;
}
