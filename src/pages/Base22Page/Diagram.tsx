import { type NumbersProps, formatItem } from 'src/components/NumberReading/NumberReading'

// The size of the drawing that the positions below refer to
const WIDTH = 764
const HEIGHT = 1090

const PINK = '#F6A9CE'
const BLUE = '#C4E6F6'
const YELLOW = '#FAE97A'
const GREEN = '#DFE8A9'
const TEAL = '#B4DBDC'
const ORANGE = '#FAD08A'

const NODES: Record<string, { x: number; y: number; color?: string }> = {
  'base22.thirdSpiritualBaseA': { x: 323, y: 55 },
  'base22.secondSpiritualBaseA': { x: 70, y: 165 },
  'base22.secondSpiritualBaseB': { x: 323, y: 165 },
  'base22.secondSpiritualBaseC': { x: 573, y: 165 },
  'base22.firstSpiritualBaseA': { x: 70, y: 275 },
  'base22.firstSpiritualBaseB': { x: 323, y: 275 },
  'base22.firstSpiritualBaseC': { x: 573, y: 275 },
  'base22.emerge': { x: 70, y: 385, color: PINK },
  'base22.externalSocialPersonality': { x: 323, y: 385, color: BLUE },
  'base22.harmonySearch': { x: 573, y: 385, color: YELLOW },
  'base22.internalSocialBehavior': { x: 180, y: 502, color: GREEN },
  'base22.externalSocialBehavior': { x: 449, y: 502, color: TEAL },
  'base22.emotionalSearch': { x: 698, y: 502 },
  'base22.emotionalKnot': { x: 323, y: 565, color: ORANGE },
  'base22.spiritualSearch': { x: 698, y: 609 },
  'base22.resistanceNumber': { x: 70, y: 683 },
  'base22.reducedDay': { x: 180, y: 683 },
  'base22.reducedMonth': { x: 323, y: 683 },
  'base22.reducedYear': { x: 449, y: 683 },
  'base22.deepPersonality': { x: 573, y: 683 },
  'base22.painKnot': { x: 323, y: 805, color: ORANGE },
  'base22.internalDefenseBehavior': { x: 180, y: 884, color: GREEN },
  'base22.externalDefenseBehavior': { x: 449, y: 884, color: TEAL },
  'base22.escapeNumber': { x: 70, y: 998, color: PINK },
  'base22.externalDefensePersonality': { x: 323, y: 998, color: BLUE },
  'base22.externalExitSearch': { x: 573, y: 998, color: YELLOW },
}

const LINES = [
  // The spiritual bases, on top
  'M70 165L323 55L573 165M70 275L323 165L573 275M70 385L323 275L573 385M70 275L323 385L573 275M70 165L323 275L573 165',
  'M70 385H573M70 165H573',
  // The sides
  'M70 165V998M573 165V998M70 998H573',
  // The center, with the social part above it and the defense below
  'M180 683H573M180 502L323 385L449 502M180 884L323 998L449 884M180 502V884M449 502V884',
  'M180 502L323 683L449 502M180 884L323 683L449 884M180 683L323 565L449 683M180 683L323 805L449 683',
  // The searches, on the right
  'M323 683L698 609L573 683M323 565L698 502L573 683',
].join('')

// Phones have room for the drawing but not for its labels, so the names go in a list below it
const Diagram = ({ items, selected, onPick }: NumbersProps) => (
  <div className="flex flex-col gap-6 rounded-2xl bg-brand-panel px-2 py-4 sm:p-5">
    <div className="relative h-[680px] w-full md:h-[1060px]">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <path d={LINES} className="stroke-brand-muted/50" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>
      {items.map((item) => {
        const { x, y, color } = NODES[item.id]
        const isSelected = item === selected

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onPick(item)}
            aria-current={isSelected}
            aria-label={`${formatItem(item)} ${item.name}`}
            style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
            className="absolute -mt-[30px] flex w-10 -translate-x-1/2 flex-col items-center min-[360px]:w-12 md:-mt-[38px] md:w-[88px] xl:w-[108px]"
          >
            <span className="flex w-full justify-between text-xs leading-[14px] text-brand-muted md:w-[76px] md:text-sm md:leading-4">
              {item.sides.map((side, index) => (
                <span key={index} className="min-w-[14px] rounded bg-brand-panel text-center md:min-w-[22px]">
                  {side}
                </span>
              ))}
            </span>
            <span
              style={{ backgroundColor: color }}
              className={`-mt-0.5 flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-brand-ink bg-brand-panel font-title leading-none md:-mt-1 md:h-[52px] md:w-[52px] ${
                formatItem(item).length > 2 ? 'text-sm md:text-lg' : 'text-lg md:text-2xl'
              } ${isSelected ? 'lg:!bg-brand-accent lg:text-white' : ''}`}
            >
              {formatItem(item)}
            </span>
            <span className="mt-0.5 hidden rounded bg-brand-panel px-0.5 text-[13px] leading-[1.1] md:block xl:text-sm xl:leading-[1.1]">
              {item.name}
            </span>
          </button>
        )
      })}
    </div>

    <ul className="grid gap-1.5 min-[375px]:grid-cols-2 md:hidden">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onPick(item)}
            className="flex h-full min-h-[56px] w-full items-center gap-2 rounded-xl bg-brand-tint px-2.5 py-2 text-left"
          >
            <span className={`w-8 shrink-0 font-title ${formatItem(item).length > 2 ? 'text-sm' : 'text-2xl'}`}>
              {formatItem(item)}
            </span>
            <span className="min-w-0 text-sm leading-tight">{item.name}</span>
          </button>
        </li>
      ))}
    </ul>
  </div>
)

export default Diagram
