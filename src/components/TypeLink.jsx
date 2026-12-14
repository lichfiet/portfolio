import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const STEP_MS = 70;
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * "./projects"-style link that retypes itself, with a block caret, on hover or focus.
 * The full word stays in the DOM (faint while typing) so the line never changes width.
 */
export default function TypeLink({ to, href, children }) {
  const text = String(children);
  const [shown, setShown] = useState(text.length);
  const [active, setActive] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const start = () => {
    setActive(true);
    if (reducedMotion()) return;
    clearInterval(timer.current);
    let n = 2; // keep the "./" prompt, type the rest
    setShown(n);
    timer.current = setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= text.length) clearInterval(timer.current);
    }, STEP_MS);
  };

  const stop = () => {
    clearInterval(timer.current);
    setShown(text.length);
    setActive(false);
  };

  const body = (
    <span className="relative inline-block">
      {/* faint full word behind, so it stays readable while it types */}
      <span className={active ? 'opacity-25' : 'invisible'}>{text}</span>
      <span className="absolute inset-0 whitespace-pre" aria-hidden="true">
        {text.slice(0, shown)}
        {active && <span className="inline-block w-[0.55em] h-[0.9em] -mb-[0.1em] ml-[0.05em] bg-current motion-safe:animate-pulse" />}
      </span>
    </span>
  );

  const props = { onMouseEnter: start, onMouseLeave: stop, onFocus: start, onBlur: stop, 'aria-label': text, className: 'outline-offset-4' };
  return to ? <Link to={to} {...props}>{body}</Link> : <a href={href} {...props}>{body}</a>;
}
