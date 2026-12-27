import { type ReactNode, useRef, useState } from 'react'

import NumberReading from 'src/components/NumberReading/NumberReading'
import type { NumberItem } from 'src/content/attributes'

interface INumberExplorer {
  // The numbers on screen
  items: NumberItem[]
  // Every number of this numerology, to find where else the same one shows up
  allItems: NumberItem[]
  onPick?: (item: NumberItem) => void
  children: (selected: NumberItem, pick: (item: NumberItem) => void) => ReactNode
}

// A group of numbers and the reading of the picked one. Wide screens show the reading next to the numbers.
// Smaller ones bring it up from the bottom.
const NumberExplorer = ({ items, allItems, onPick, children }: INumberExplorer) => {
  const sheet = useRef<HTMLDialogElement>(null)
  const [selectedId, setSelectedId] = useState('')

  const selected = items.find((item) => item.id === selectedId) ?? items[0]
  const related = allItems.filter(
    (item) =>
      item !== selected &&
      item.values.length === 1 &&
      selected.values.length === 1 &&
      item.values[0] === selected.values[0]
  )

  const pick = (item: NumberItem) => {
    setSelectedId(item.id)
    onPick?.(item)

    if (!window.matchMedia('(min-width: 1024px)').matches && !sheet.current?.open) sheet.current?.showModal()
    sheet.current?.scrollTo?.(0, 0)
  }

  const reading = <NumberReading item={selected} related={related} onPick={pick} />

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
      {children(selected, pick)}
      <aside aria-live="polite" className="sticky top-4 hidden rounded-2xl bg-brand-panel p-8 lg:block">
        {reading}
      </aside>

      <dialog
        ref={sheet}
        aria-label="Lectura del número"
        // A click on the dialog itself, and not on what it holds, is a click outside the sheet
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="mx-auto mb-0 mt-auto max-h-[85dvh] w-full max-w-2xl rounded-t-3xl bg-brand-panel p-0 text-brand-ink backdrop:bg-brand-ink/60"
      >
        <div className="flex flex-col p-5 pb-8">
          <button
            type="button"
            onClick={() => sheet.current?.close()}
            className="min-h-[44px] self-end px-2 font-semibold text-brand-accent"
          >
            Cerrar
          </button>
          {reading}
        </div>
      </dialog>
    </div>
  )
}

export default NumberExplorer
