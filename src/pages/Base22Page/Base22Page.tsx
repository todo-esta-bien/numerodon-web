import { DiamondProfile } from '@todo-esta-bien/numerodon'

import NumberExplorer from 'src/components/NumberExplorer/NumberExplorer'
import SectionTabs from 'src/components/SectionTabs/SectionTabs'
import { toDiagramItems, toDiamondItems } from 'src/content/base22'
import type { UrlParams } from 'src/hooks/useUrlParams'

import Diagram from './Diagram'
import Diamond from './Diamond'

const SECTIONS = [
  { slug: 'diagrama', name: 'Diagrama' },
  { slug: 'diamante', name: 'Diamante' },
]

interface IBase22Page {
  person: UrlParams
  // The part to show. Anything unknown shows the diagram.
  section?: string
  hrefFor: (section: string) => string
  onSectionChange: (section: string) => void
}

const Base22Page = ({ person, section: wanted, hrefFor, onSectionChange }: IBase22Page) => {
  const section = wanted === 'diamante' ? 'diamante' : 'diagrama'
  const birthday = new Date(person.birthday)

  // The diamond's profile also has every number of the diagram
  const profile = new DiamondProfile({
    day: birthday.getUTCDate(),
    month: birthday.getUTCMonth() + 1,
    year: birthday.getUTCFullYear(),
  })
  const diagramItems = toDiagramItems(profile)
  const diamondItems = toDiamondItems(profile)

  const Numbers = section === 'diamante' ? Diamond : Diagram
  const items = section === 'diamante' ? diamondItems : diagramItems

  return (
    <>
      <title>{`${person.firstNames} ${person.fatherLastNames} ${person.motherLastNames} - Base 22 | Numerodón`}</title>

      <SectionTabs label="Partes de la numerología base 22" sections={SECTIONS} current={section} hrefFor={hrefFor} />

      <NumberExplorer
        items={items}
        allItems={[...diagramItems, ...diamondItems]}
        onPick={(item) => {
          const itemSection = diamondItems.includes(item) ? 'diamante' : 'diagrama'
          if (itemSection !== section) onSectionChange(itemSection)
        }}
      >
        {(selected, pick) => <Numbers items={items} selected={selected} onPick={pick} />}
      </NumberExplorer>
    </>
  )
}

export default Base22Page
