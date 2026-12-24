import { useEffect, useRef, useState } from 'react';
import {
  body,
  face,
  happyEyes,
  openEyes,
  type PixelRun,
} from '../data/avatar.ts';
import { prefersReducedMotion } from '../lib/motion.ts';

const Pixels = ({ runs }: { runs: PixelRun[] }) =>
  runs.map(([x, y, width, color]) => (
    <rect fill={color} height={1} key={`${x},${y}`} width={width} x={x} y={y} />
  ));

const toStep = (distance: number) =>
  Math.round(Math.max(-1, Math.min(1, distance / 260)) * 1.4);

/** Looks toward the cursor, blinks now and then, and hops when clicked. */
export default function Avatar() {
  const button = useRef<HTMLButtonElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  const [hops, setHops] = useState(0);
  const [happy, setHappy] = useState(false);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const box = button.current?.getBoundingClientRect();
      if (!box) {
        return;
      }
      const x = toStep(event.clientX - box.x - box.width / 2);
      const y = toStep(event.clientY - box.y - box.height / 2);
      setLook((old) => (old.x === x && old.y === y ? old : { x, y }));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }
    const timer = window.setTimeout(
      () => setBlinking(!blinking),
      blinking ? 140 : 2600 + Math.random() * 3200,
    );
    return () => window.clearTimeout(timer);
  }, [blinking]);

  useEffect(() => {
    if (!hops) {
      return;
    }
    setHappy(true);
    const timer = window.setTimeout(() => setHappy(false), 950);
    return () => window.clearTimeout(timer);
  }, [hops]);

  return (
    <button
      aria-label="Say hi to mini Edward"
      className={happy ? 'avatar happy' : 'avatar'}
      onClick={() => setHops(hops + 1)}
      ref={button}
      type="button"
    >
      {/* The key restarts the animations when clicked again mid-hop. */}
      <svg
        aria-hidden="true"
        className="avatar-art"
        key={`art${hops}`}
        shapeRendering="crispEdges"
        viewBox="-1 -1 34 33"
      >
        <Pixels runs={body} />
        <g transform={`translate(${look.x} ${look.y})`}>
          <Pixels runs={face} />
          <Pixels runs={happy || blinking ? happyEyes : openEyes} />
        </g>
      </svg>
      <svg
        aria-hidden="true"
        className="avatar-heart"
        key={`heart${hops}`}
        shapeRendering="crispEdges"
        viewBox="0 0 7 6"
      >
        <path
          d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z"
          fill="#e5484d"
        />
      </svg>
    </button>
  );
}
