import { nav } from '../content.js';

function isCurrent(href, view) {
  if (href === '#/') return view === 'home';
  if (href === '#/essays') return view === 'essays' || view === 'essay';
  return false;
}

export default function SideNav({ view }) {
  return (
    <nav className="side-nav">
      {nav.map((item, i) => {
        const current = isCurrent(item.href, view);
        return (
          <a
            key={item.href + i}
            href={item.href}
            aria-current={current ? 'page' : undefined}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className={current ? 'is-current' : undefined}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
