import { type NumbersProps, formatItem } from 'src/components/NumberReading/NumberReading'

const WIDTH = 660
const HEIGHT = 580

const NODES: Record<string, { x: number; y: number }> = {
  'diamond.radiationSource': { x: 330, y: 152 },
  'diamond.starFacet': { x: 330, y: 258 },
  'diamond.reflect': { x: 330, y: 364 },
  'diamond.deepPersonality': { x: 146, y: 470 },
  'diamond.keyResource': { x: 514, y: 470 },
}

const Diamond = ({ items, selected, onPick }: NumbersProps) => (
  <div className="rounded-2xl bg-brand-panel px-2 py-6 sm:p-8">
    <div className="relative mx-auto h-[420px] w-full max-w-[660px] sm:h-[580px]">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full stroke-brand-accent"
      >
        <polygon points="330,4 658,546 2,546" fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <polygon
          points="132,244 200,192 266,160 394,160 460,192 526,244 330,542"
          className="fill-brand-tint"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {items.map((item) => {
        const { x, y } = NODES[item.id]

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onPick(item)}
            aria-current={item === selected}
            style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
            className="absolute -mt-6 flex w-16 -translate-x-1/2 flex-col items-center sm:-mt-8"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-brand-ink bg-brand-panel font-title leading-none sm:h-16 sm:w-16 ${
                formatItem(item).length > 2 ? 'text-base sm:text-2xl' : 'text-2xl sm:text-3xl'
              } ${item === selected ? 'lg:bg-brand-accent lg:text-white' : ''}`}
            >
              {formatItem(item)}
            </span>
            <span className="font-semibold leading-tight">{item.name}</span>
          </button>
        )
      })}
    </div>
  </div>
)

export default Diamond
