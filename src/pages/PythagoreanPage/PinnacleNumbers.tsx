import { formatValues } from 'src/components/NumberReading/NumberReading'

import type { INumbers } from './ProfileNumbers'

// Where each letter sits in the diagram, in percentages. The rest of the letters go in a list next to it.
const POSITIONS: Record<string, { x: number; y: number }> = {
  H: { x: 50, y: 4 },
  G: { x: 50, y: 18.7 },
  E: { x: 33.3, y: 33.4 },
  F: { x: 66.7, y: 33.4 },
  A: { x: 16.7, y: 48.1 },
  B: { x: 50, y: 48.1 },
  C: { x: 83.3, y: 48.1 },
  K: { x: 33.3, y: 62.8 },
  L: { x: 66.7, y: 62.8 },
  M: { x: 50, y: 77.5 },
  N: { x: 50, y: 92.2 },
}

const BASE = ['A', 'B', 'C']
const REALIZATIONS = ['E', 'F', 'G', 'H']

const circleColor = (letter: string): string => {
  if (BASE.includes(letter)) return 'border-brand-pythagorean bg-brand-panel'
  if (REALIZATIONS.includes(letter)) return 'border-brand-tint bg-brand-ground'
  return 'border-brand-muted border-dashed bg-brand-panel'
}

const PinnacleNumbers = ({ items, selected, onPick }: INumbers) => {
  const inDiagram = items.filter((item) => POSITIONS[item.letter])
  const inList = items.filter((item) => !POSITIONS[item.letter])

  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-brand-panel px-2 py-6 sm:p-6 md:flex-row md:items-start">
      <div className="relative mx-auto h-[700px] w-full max-w-md md:h-[760px] md:flex-1">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M16.7 48.1L33.3 33.4L50 48.1L66.7 33.4L83.3 48.1M33.3 33.4L50 18.7L66.7 33.4M16.7 48.1Q12 8 50 4M83.3 48.1Q88 8 50 4"
            className="stroke-brand-pythagorean"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M16.7 48.1L33.3 62.8L50 48.1L66.7 62.8L83.3 48.1M33.3 62.8L50 77.5L66.7 62.8M16.7 48.1Q12 89 50 92.2M83.3 48.1Q88 89 50 92.2"
            className="stroke-brand-muted/60"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {inDiagram.map((item) => {
          const { x, y } = POSITIONS[item.letter]

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onPick(item)}
              aria-current={item === selected}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute -mt-[26px] flex w-[88px] -translate-x-1/2 flex-col items-center gap-0.5 min-[360px]:w-[104px] sm:w-[124px]"
            >
              <span
                className={`flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 font-title text-2xl ${circleColor(
                  item.letter
                )} ${
                  item === selected
                    ? 'lg:border-solid lg:border-brand-pythagorean lg:bg-brand-pythagorean lg:text-white'
                    : ''
                }`}
              >
                {formatValues(item.values)}
              </span>
              <span className="rounded bg-brand-panel px-0.5 text-[13px] leading-tight sm:text-sm">
                {item.name} ({item.letter})
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 px-2 md:w-56 md:grid-cols-1 md:px-0">
        {inList.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onPick(item)}
            aria-current={item === selected}
            className={`flex min-h-[60px] flex-col gap-1 rounded-xl bg-brand-tint px-3 py-2 text-left leading-tight ${
              item === selected ? 'lg:bg-brand-pythagorean lg:text-white' : ''
            } ${item.values.length === 1 ? 'md:flex-row md:items-center md:gap-3' : ''}`}
          >
            <span className={`font-title ${item.values.length === 1 ? 'text-3xl md:w-9 md:shrink-0' : 'text-2xl'}`}>
              {formatValues(item.values)}
            </span>
            <span className="min-w-0 text-[15px]">
              {item.name} ({item.letter})
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default PinnacleNumbers
