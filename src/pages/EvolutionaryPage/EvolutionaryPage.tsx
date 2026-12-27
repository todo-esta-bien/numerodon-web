import { EvolutiveProfile } from '@todo-esta-bien/numerodon'

import type { UrlParams } from 'src/hooks/useUrlParams'

import Inhabitants from './Inhabitants'
import LifeCycles from './LifeCycles'

const EvolutionaryPage = ({ person }: { person: UrlParams }) => {
  const birthday = new Date(person.birthday)
  const profile = new EvolutiveProfile({
    day: birthday.getUTCDate(),
    month: birthday.getUTCMonth() + 1,
    year: birthday.getUTCFullYear(),
    names: person.firstNames,
    fatherLastNames: person.fatherLastNames,
    motherLastNames: person.motherLastNames,
  })

  return (
    <>
      <title>{`${person.firstNames} ${person.fatherLastNames} ${person.motherLastNames} - Evolutiva | Numerodón`}</title>

      <Inhabitants profile={profile} />
      {/* Another birthday starts again on the current year */}
      <LifeCycles key={person.birthday} profile={profile} />
    </>
  )
}

export default EvolutionaryPage
