import { useRef, useState } from 'react'

import { PythagoreanPinnacle, PythagoreanProfile } from '@todo-esta-bien/numerodon'
import { Link, useNavigate, useParams } from 'react-router'

import NumberReading, { type NumberItem } from 'src/components/NumberReading/NumberReading'
import { type Attribute, getMeaning, PINNACLE_ATTRIBUTES, PROFILE_ATTRIBUTES } from 'src/content/pythagorean'
import { toSearch } from 'src/hooks/useUrlParams'
import { useLayoutContext } from 'src/layouts/HomeLayout/HomeLayout'

import DestinyYears from './DestinyYears'
import LifeStages from './LifeStages'
import PinnacleNumbers from './PinnacleNumbers'
import ProfileNumbers from './ProfileNumbers'

const SECTIONS = [
  { slug: 'perfil', name: 'Perfil' },
  { slug: 'pinaculo', name: 'Pináculo' },
  { slug: 'etapas', name: 'Etapas', longName: 'Etapas de vida' },
  { slug: 'destino', name: 'Destino' },
]

const toItems = <Source,>(group: string, source: Source, attributes: Attribute<keyof Source>[]): NumberItem[] =>
  attributes.map(({ key, name, letter, calculation }) => {
    const id = `${group}.${String(key)}`
    const values = [source[key]].flat() as number[]

    return {
      id,
      name,
      letter,
      calculation,
      values,
      meanings: values.map((value) => ({ value, text: getMeaning(id, value) })),
    }
  })

const PythagoreanPage = () => {
  const { urlParams } = useLayoutContext()
  const { section: slug } = useParams()
  const navigate = useNavigate()
  const sheet = useRef<HTMLDialogElement>(null)
  const [selectedId, setSelectedId] = useState('')

  const section = SECTIONS.find((candidate) => candidate.slug === slug)?.slug ?? 'perfil'
  const linkTo = (target: string) => ({ pathname: `/pitagorica/${target}`, search: toSearch(urlParams) })

  const { firstNames, fatherLastNames, motherLastNames } = urlParams
  const birthday = new Date(urlParams.birthday)
  const date = { day: birthday.getUTCDate(), month: birthday.getUTCMonth() + 1, year: birthday.getUTCFullYear() }

  const pinnacle = new PythagoreanPinnacle(date)
  const profile = new PythagoreanProfile({ ...date, names: firstNames, fatherLastNames, motherLastNames })

  const profileItems = toItems('profile', profile, PROFILE_ATTRIBUTES)
  const pinnacleItems = toItems('pinnacle', pinnacle, PINNACLE_ATTRIBUTES)

  const items = section === 'pinaculo' ? pinnacleItems : profileItems
  const selected = items.find((item) => item.id === selectedId) ?? items[0]
  const related = [...profileItems, ...pinnacleItems].filter(
    (item) =>
      item !== selected &&
      item.values.length === 1 &&
      selected.values.length === 1 &&
      item.values[0] === selected.values[0]
  )

  const pick = (item: NumberItem) => {
    const itemSection = profileItems.includes(item) ? 'perfil' : 'pinaculo'
    setSelectedId(item.id)
    if (itemSection !== section) navigate(linkTo(itemSection))

    // Wide screens show the reading next to the numbers. Smaller ones bring it up from the bottom.
    if (!window.matchMedia('(min-width: 1024px)').matches && !sheet.current?.open) sheet.current?.showModal()
    sheet.current?.scrollTo?.(0, 0)
  }

  const reading = <NumberReading item={selected} related={related} onPick={pick} />
  const Numbers = section === 'pinaculo' ? PinnacleNumbers : ProfileNumbers

  return (
    <>
      <title>{`${firstNames} ${fatherLastNames} ${motherLastNames} - Pitagórica | Numerodón`}</title>

      <nav aria-label="Partes de la numerología pitagórica" className="grid grid-cols-4 sm:flex sm:gap-2">
        {SECTIONS.map(({ slug: target, name, longName }) => (
          <Link
            key={target}
            to={linkTo(target)}
            aria-current={target === section ? 'page' : undefined}
            className={`flex min-h-[46px] items-center justify-center border-b-[3px] font-semibold sm:px-4 sm:text-lg ${
              target === section
                ? 'border-brand-pythagorean text-brand-pythagorean'
                : 'border-transparent text-brand-muted'
            }`}
          >
            <span className={longName ? 'sm:hidden' : ''}>{name}</span>
            {longName && <span className="hidden sm:inline">{longName}</span>}
          </Link>
        ))}
      </nav>

      {(section === 'perfil' || section === 'pinaculo') && (
        <div className="grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
          <Numbers items={items} selected={selected} onPick={pick} />
          <aside aria-live="polite" className="sticky top-4 hidden rounded-2xl bg-brand-panel p-8 lg:block">
            {reading}
          </aside>
        </div>
      )}
      {section === 'etapas' && <LifeStages pinnacle={pinnacle} />}
      {section === 'destino' && (
        <DestinyYears
          birthday={birthday}
          firstNames={firstNames}
          fatherLastNames={fatherLastNames}
          motherLastNames={motherLastNames}
        />
      )}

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
            className="min-h-[44px] self-end px-2 font-semibold text-brand-pythagorean"
          >
            Cerrar
          </button>
          {reading}
        </div>
      </dialog>
    </>
  )
}

export default PythagoreanPage
