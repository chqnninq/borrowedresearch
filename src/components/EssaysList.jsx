import { formatDate } from '../formatDate.js';

export default function EssaysList({ essays }) {
  if (essays.length === 0) return null;

  const sorted = [...essays].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ul className="essay-list">
      {sorted.map((essay) => (
        <li key={essay.slug}>
          <a href={`#/essays/${essay.slug}`}>
            <span className="essay-list__title">{essay.title}</span>
            <time dateTime={essay.date} className="small-caps">
              {formatDate(essay.date)}
            </time>
            <span className="essay-list__desc">{essay.description}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
