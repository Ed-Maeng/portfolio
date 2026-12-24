import Lenis from 'lenis';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { prefersReducedMotion } from '../lib/motion.ts';

const sections = [
  ['intro', 'Intro'],
  ['experience', 'Experience'],
  ['stack', 'Tech stack'],
  ['education', 'Education'],
  ['contact', 'Contact'],
] as const;

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

/** The dots on the right, plus smooth scrolling for the whole page. */
export default function SectionNav() {
  const [current, setCurrent] = useState(0);
  const lenis = useRef<Lenis | null>(null);

  // The browser looks for the #section before React has drawn it, so links
  // like /#experience need a scroll once the page is on screen.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }
    const instance = new Lenis({ autoRaf: true, lerp: 0.09 });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4;
      const passed = sections.filter(([id]) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < window.innerHeight * 0.35;
      }).length;
      setCurrent(atEnd ? sections.length - 1 : Math.max(0, passed - 1));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const glide = (event: MouseEvent, index: number) => {
    if (!lenis.current) {
      return;
    }
    event.preventDefault();
    lenis.current.scrollTo(index ? `#${sections[index][0]}` : 0, {
      duration: 1.2,
      easing: easeInOut,
      offset: index ? 40 : 0,
    });
  };

  return (
    <nav aria-label="Sections" className="dots">
      {sections.map(([id, label], i) => (
        <a
          aria-current={i === current ? 'true' : undefined}
          className={i < current ? 'past' : undefined}
          href={`#${id}`}
          key={id}
          onClick={(event) => glide(event, i)}
        >
          <i />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
