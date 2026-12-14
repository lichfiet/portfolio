import { useEffect, useRef, useState } from 'react';
import { GITHUB_URL, GITHUB_USER } from '../links';

// Same levels GitHub uses (0 = none … 4 = most), in light and dark
const LEVEL = [
  'bg-neutral-200 dark:bg-neutral-800',
  'bg-emerald-200 dark:bg-emerald-900',
  'bg-emerald-400 dark:bg-emerald-700',
  'bg-emerald-600 dark:bg-emerald-500',
  'bg-emerald-800 dark:bg-emerald-300',
];

/** Last year of GitHub contributions as a heatmap. Hides itself if the data can't load. */
export default function GithubGraph() {
  const [data, setData] = useState(null);
  const scroller = useRef(null);

  useEffect(() => {
    let live = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && d && setData(d))
      .catch(() => {});
    return () => { live = false; };
  }, []);

  // On narrow screens start scrolled to the most recent weeks
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  if (!data) return null;

  const days = data.contributions;
  // Pad the first week so each column runs Sunday → Saturday
  const pad = new Date(days[0].date + 'T00:00:00').getDay();
  const cells = [...Array(pad).fill(null), ...days];
  const total = Object.values(data.total)[0];

  return (
    <div>
      <div ref={scroller} className="overflow-x-auto pb-1">
        <div className="grid grid-rows-7 grid-flow-col gap-[3px] w-max" role="img" aria-label={`${total} GitHub contributions in the last year`}>
          {cells.map((d, i) =>
            d ? (
              <span key={d.date} title={`${d.count} on ${d.date}`} className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL[d.level]}`} />
            ) : (
              <span key={`pad-${i}`} className="w-[11px] h-[11px]" />
            )
          )}
        </div>
      </div>
      <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
        {total.toLocaleString()} contributions in the last year on{' '}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-black dark:text-white underline underline-offset-2 hover:no-underline">GitHub</a>.
      </p>
    </div>
  );
}
