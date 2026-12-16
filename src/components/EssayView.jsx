import { formatDate } from '../formatDate.js';

export default function EssayView({ essay }) {
  return (
    <article className="essay">
      <a href="#/essays" className="essay__back small-caps">
        ←
      </a>
      <h1 className="essay__title">{essay.title}</h1>
      <time dateTime={essay.date} className="small-caps">
        {formatDate(essay.date)}
      </time>
      <div className="essay__body">
        {essay.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}
