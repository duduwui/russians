import { useEffect, useState } from 'react';
import ShinyText from './ShinyText';

const STATEMENTS = [
  'Uncompromising craft across web, systems & brand.',
  'Engineered for rock-solid speed & reliability.',
  'Transparent pricing with zero hidden surprises.',
  'Direct developer & designer support from day one.',
];

export default function RotatingShinySub({ className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % STATEMENTS.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className={`hero-sub ${className}`.trim()}>
      <span key={index} className="rotating-phrase">
        <ShinyText as="span" className="rotating-phrase-shiny">
          {STATEMENTS[index]}
        </ShinyText>
      </span>
    </p>
  );
}
