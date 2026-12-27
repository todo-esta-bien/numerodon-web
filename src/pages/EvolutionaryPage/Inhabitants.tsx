import { cleanString, type EvolutiveProfile, getLetterValue } from '@todo-esta-bien/numerodon'

import { NUMBER_COLORS } from './colors'

export const formatInhabitants = (count: number): string => `${count} ${count === 1 ? 'habitante' : 'habitantes'}`

// How many letters of the name have each value
const Inhabitants = ({ profile }: { profile: EvolutiveProfile }) => {
  const letters = [...cleanString(profile.completeName.replace(/\s/g, ''))].sort()

  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-brand-panel p-3 sm:p-5">
      <header className="px-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
        <h2 className="font-title text-2xl font-medium leading-tight">Habitantes</h2>
        <p className="text-brand-muted">Cuántas letras del nombre tienen cada valor</p>
      </header>
      <ol className="grid grid-cols-3 gap-1.5 sm:gap-2 lg:grid-cols-9">
        {profile.residents.map((count, index) => (
          <li
            key={index}
            style={{ backgroundColor: NUMBER_COLORS[index] }}
            className="flex min-w-0 flex-col rounded-xl px-3 py-2 leading-tight"
          >
            <span className="font-title text-3xl leading-tight">{index + 1}</span>
            <span className="text-sm">{formatInhabitants(count)}</span>
            <span className="break-words text-sm uppercase">
              {letters.filter((letter) => getLetterValue(letter) === index + 1).join(' ')}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Inhabitants
