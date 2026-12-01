import { useInView } from '../hooks/useInView'

interface SkillBarProps {
  name: string
  level: number
}

export default function SkillBar({ name, level }: SkillBarProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-800 dark:text-slate-200">{name}</span>
        <span className="tabular-nums text-slate-500 dark:text-slate-400">{level}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 transition-[width] duration-1000 ease-out motion-reduce:transition-none"
          style={{ width: inView ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}
