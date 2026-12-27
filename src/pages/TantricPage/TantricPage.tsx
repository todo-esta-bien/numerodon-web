import { TantricProfile } from '@todo-esta-bien/numerodon'

import NumberExplorer from 'src/components/NumberExplorer/NumberExplorer'
import { formatValues } from 'src/components/NumberReading/NumberReading'
import { toItems } from 'src/content/attributes'
import { TANTRIC_ATTRIBUTES } from 'src/content/tantric'
import type { UrlParams } from 'src/hooks/useUrlParams'

const TantricPage = ({ person }: { person: UrlParams }) => {
  const birthday = new Date(person.birthday)
  const profile = new TantricProfile({
    day: birthday.getUTCDate(),
    month: birthday.getUTCMonth() + 1,
    year: birthday.getUTCFullYear(),
  })
  const items = toItems('tantric', profile, TANTRIC_ATTRIBUTES)

  return (
    <>
      <title>{`${person.firstNames} ${person.fatherLastNames} ${person.motherLastNames} - Tántrica | Numerodón`}</title>

      <NumberExplorer items={items} allItems={items}>
        {(selected, pick) => (
          <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-brand-panel p-3 sm:grid-cols-3 sm:p-5">
            {items.map((item) => {
              const isPath = item.id === 'tantric.path'

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => pick(item)}
                  aria-current={item === selected}
                  className={`flex min-h-[116px] flex-col items-start justify-center gap-1.5 rounded-xl bg-brand-tint px-4 py-3 text-left sm:min-h-[150px] sm:px-6 ${
                    isPath ? 'col-span-2 sm:col-span-1 sm:col-start-3 sm:row-span-2 sm:row-start-1' : ''
                  } ${item === selected ? 'lg:bg-brand-accent lg:text-white' : ''}`}
                >
                  <span
                    className={`font-title font-light leading-none ${
                      isPath ? 'text-7xl sm:text-8xl' : 'text-5xl sm:text-6xl'
                    }`}
                  >
                    {formatValues(item.values)}
                  </span>
                  <span className="leading-tight sm:text-lg">{item.name}</span>
                </button>
              )
            })}
          </div>
        )}
      </NumberExplorer>
    </>
  )
}

export default TantricPage
