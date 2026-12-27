import { type NumbersProps, formatItem } from 'src/components/NumberReading/NumberReading'

const ProfileNumbers = ({ items, selected, onPick }: NumbersProps) => (
  <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-brand-panel p-3 sm:p-5">
    {items.map((item) => (
      <button
        key={item.id}
        type="button"
        onClick={() => onPick(item)}
        aria-current={item === selected}
        className={`flex min-h-[104px] flex-col items-start justify-center gap-1 rounded-xl bg-brand-tint px-4 py-3 text-left sm:flex-row sm:items-center sm:justify-start sm:gap-4 ${
          item === selected ? 'lg:bg-brand-accent lg:text-white' : ''
        }`}
      >
        <span className="font-title text-5xl font-light leading-none sm:w-16 sm:shrink-0">{formatItem(item)}</span>
        <span className="leading-tight sm:text-lg">{item.name}</span>
      </button>
    ))}
  </div>
)

export default ProfileNumbers
