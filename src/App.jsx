import { useEffect, useRef, useState } from 'react';
import SideNav from './components/SideNav.jsx';
import Cursor from './components/Cursor.jsx';
import Home from './components/Home.jsx';
import EssaysList from './components/EssaysList.jsx';
import EssayView from './components/EssayView.jsx';
import useHashRoute from './hooks/useHashRoute.js';
import useViewportFitScale from './hooks/useViewportFitScale.js';
import useMediaQuery from './hooks/useMediaQuery.js';
import { essays } from './content.js';

export default function App() {
  const cardRef = useRef(null);
  const { view, slug } = useHashRoute();
  const isHome = view === 'home';
  const isDesktop = useMediaQuery('(min-width: 640px)');
  const scale = useViewportFitScale(cardRef, isDesktop && isHome);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, slug]);

  const activeEssay = essays.find((e) => e.slug === slug) ?? null;

  let body;
  if (isHome) body = <Home />;
  else if (activeEssay) body = <EssayView essay={activeEssay} />;
  else body = <EssaysList essays={essays} />;

  return (
    <>
      <Cursor />
      <div className="stage">
        <div
          ref={cardRef}
          className="card page-load-blur"
          style={isDesktop && isHome ? { transform: `scale(${scale})` } : undefined}
        >
          <div className="card__row">
            <SideNav view={view} />
            <div className="card__main">{body}</div>
          </div>
        </div>
      </div>
    </>
  );
}
