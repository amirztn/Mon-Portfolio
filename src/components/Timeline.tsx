import type { TimelineItem } from '../data/profile'
import Reveal from './Reveal'

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative ml-3 border-l-2 border-slate-200 dark:border-slate-800">
      {items.map((item, i) => (
        <li key={`${item.period}-${item.title}`} className="mb-8 ml-6 last:mb-0">
          <Reveal delay={i * 60}>
            <span
              className={`absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-4 border-white dark:border-slate-950 ${
                item.type === 'experience' ? 'bg-cyan-500' : 'bg-brand-500'
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-2">
              <time className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {item.period}
              </time>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  item.type === 'experience'
                    ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400'
                    : 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                }`}
              >
                {item.type === 'experience' ? 'Expérience' : 'Formation'}
              </span>
            </div>
            <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{item.place}</p>
            {item.description && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
