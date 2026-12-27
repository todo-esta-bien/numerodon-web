import { PythagoreanPinnacle, PythagoreanProfile } from '@todo-esta-bien/numerodon'

import NumberExplorer from 'src/components/NumberExplorer/NumberExplorer'
import SectionTabs from 'src/components/SectionTabs/SectionTabs'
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

      <SectionTabs
        label="Partes de la numerología pitagórica"
        sections={SECTIONS}
        current={section}
        hrefFor={hrefFor}
      />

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
