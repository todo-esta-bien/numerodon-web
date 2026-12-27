import Meaning from './Meaning'

export type NumberItem = {
  id: string
  name: string
  letter?: string
  // Most attributes are one number, but absences and triplicities can be several or none
  values: number[]
  calculation: string
  meanings: { value: number; text?: string }[]
}

export const formatValues = (values: number[]): string => (values.length > 0 ? values.join(', ') : 'Ninguna')

interface INumberReading {
  item: NumberItem
  // Other attributes where the same number shows up
  related: NumberItem[]
  onPick: (item: NumberItem) => void
}

const NumberReading = ({ item, related, onPick }: INumberReading) => (
  <div className="flex flex-col gap-6">
    <header className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <span
        className={`font-title font-light leading-none text-brand-pythagorean ${
          item.values.length === 1 ? 'text-7xl lg:text-8xl' : 'text-5xl'
        }`}
      >
        {formatValues(item.values)}
      </span>
      <div className="min-w-0 flex-1 basis-40">
        <h2 className="font-title text-2xl font-medium leading-tight lg:text-3xl">{item.name}</h2>
        {item.letter && <p className="text-brand-muted">Letra {item.letter} del pináculo</p>}
      </div>
    </header>

    {item.meanings.length > 0 && (
      <section className="flex flex-col gap-2">
        <h3 className="font-semibold">Significado</h3>
        {item.meanings.map(({ value, text }) => (
          <div key={value}>
            {item.meanings.length > 1 && <h4 className="font-title text-xl text-brand-pythagorean">{value}</h4>}
            <Meaning text={text} className="text-lg" />
          </div>
        ))}
      </section>
    )}

    <section className="border-t border-brand-line pt-4">
      <h3 className="font-semibold">Cómo se calcula</h3>
      <p className="text-brand-muted">{item.calculation}</p>
    </section>

    {related.length > 0 && (
      <section className="flex flex-col gap-2">
        <h3 className="font-semibold">El {item.values[0]} también aparece en</h3>
        <div className="flex flex-wrap gap-2">
          {related.map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => onPick(other)}
              className="min-h-[44px] rounded-lg border border-brand-line px-3 text-left hover:bg-brand-tint"
            >
              {other.name}
              {other.letter && ` (${other.letter})`}
            </button>
          ))}
        </div>
      </section>
    )}
  </div>
)

export default NumberReading
