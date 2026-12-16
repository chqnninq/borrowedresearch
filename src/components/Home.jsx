import { useEffect, useState } from 'react';
import { site, rotatingWords, quote, sections } from '../content.js';

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
}

export default function Home() {
  const [time, setTime] = useState(formatTime);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (rotatingWords.length < 2) return undefined;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2500);
    return () => clearInterval(id);
  }, []);

  const word = rotatingWords[wordIndex];

  return (
    <div className="home">
      <div className="meta-bar">
        <span>{site.location}</span>
        <span>{time}</span>
      </div>

      <div className="hero">
        <div className="hero__name">
          <h1 className="title">{site.name}</h1>
          {word && (
            <span key={word} className="rotating-word">
              {word}
            </span>
          )}
        </div>

        <blockquote className="quote">
          <p>{quote.text}</p>
          {quote.attribution && <footer>{quote.attribution}</footer>}
        </blockquote>
      </div>

      <p className="big-title">Borrowed Research</p>

      <div className="sections">
        {sections.map((section, i) => (
          <section key={i} className={`section ${section.wide ? 'section--wide' : ''}`}>
            <h2 className="section__heading">{section.heading || ' '}</h2>
            {section.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </section>
        ))}
      </div>

      <div className="footer-bar">
        <span>{site.lastUpdated}</span>
      </div>
    </div>
  );
}
