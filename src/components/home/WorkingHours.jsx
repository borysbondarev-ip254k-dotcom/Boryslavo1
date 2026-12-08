import { SCHEDULE } from '../../data/site.js';

export default function WorkingHours() {
  return (
    <ul className="schedule-list">
      {SCHEDULE.map((item) => (
        <li key={item.day}>
          <span>{item.day}</span>
          <span>{item.hours}</span>
        </li>
      ))}
    </ul>
  );
}
