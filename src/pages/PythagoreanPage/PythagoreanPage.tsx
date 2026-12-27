import { PythagoreanPinnacle, PythagoreanProfile } from '@todo-esta-bien/numerodon'

import AppLink from 'src/components/AppLink/AppLink'
import NumberExplorer from 'src/components/NumberExplorer/NumberExplorer'
import { toItems } from 'src/content/attributes'
import { PINNACLE_ATTRIBUTES, PROFILE_ATTRIBUTES } from 'src/content/pythagorean'
import type { UrlParams } from 'src/hooks/useUrlParams'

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

interface IPythagoreanPage {
  person: UrlParams
  // The part to show. Anything unknown shows the profile.
  section?: string
  hrefFor: (section: string) => string
  onSectionChange: (section: string) => void
}

const PythagoreanPage = ({ person, section: wanted, hrefFor, onSectionChange }: IPythagoreanPage) => {
  const section = SECTIONS.find(({ slug }) => slug === wanted)?.slug ?? 'perfil'

  const { firstNames, fatherLastNames, motherLastNames } = person
  const birthday = new Date(person.birthday)
  const date = { day: birthday.getUTCDate(), month: birthday.getUTCMonth() + 1, year: birthday.getUTCFullYear() }

  const pinnacle = new PythagoreanPinnacle(date)
  const profile = new PythagoreanProfile({ ...date, names: firstNames, fatherLastNames, motherLastNames })

  const profileItems = toItems('profile', profile, PROFILE_ATTRIBUTES)
  const pinnacleItems = toItems('pinnacle', pinnacle, PINNACLE_ATTRIBUTES)

  const Numbers = section === 'pinaculo' ? PinnacleNumbers : ProfileNumbers
  const items = section === 'pinaculo' ? pinnacleItems : profileItems

  return (
    <>
      <title>{`${firstNames} ${fatherLastNames} ${motherLastNames} - Pitagórica | Numerodón`}</title>

      <nav aria-label="Partes de la numerología pitagórica" className="grid grid-cols-4 sm:flex sm:gap-2">
        {SECTIONS.map(({ slug: target, name, longName }) => (
          <AppLink
            key={target}
            href={hrefFor(target)}
            aria-current={target === section ? 'page' : undefined}
            className={`flex min-h-[46px] items-center justify-center border-b-[3px] font-semibold sm:px-4 sm:text-lg ${
              target === section ? 'border-brand-accent text-brand-accent' : 'border-transparent text-brand-muted'
            }`}
          >
            <span className={longName ? 'sm:hidden' : ''}>{name}</span>
            {longName && <span className="hidden sm:inline">{longName}</span>}
          </AppLink>
        ))}
      </nav>

      {(section === 'perfil' || section === 'pinaculo') && (
        <NumberExplorer
          items={items}
          allItems={[...profileItems, ...pinnacleItems]}
          onPick={(item) => {
            const itemSection = profileItems.includes(item) ? 'perfil' : 'pinaculo'
            if (itemSection !== section) onSectionChange(itemSection)
          }}
        >
          {(selected, pick) => <Numbers items={items} selected={selected} onPick={pick} />}
        </NumberExplorer>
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
    </>
  )
}

export default PythagoreanPage
