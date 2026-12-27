import { useState } from 'react'

import { DestinyTable as DestinyTableProfile } from '@todo-esta-bien/numerodon'

import DestinyTable from 'src/components/DestinyTable/DestinyTable'
import Meaning from 'src/components/NumberReading/Meaning'
import { getMeaning } from 'src/content/pythagorean'

const BLOCK_SIZE = 23
const BLOCKS = 5
const LAST_AGE = BLOCK_SIZE * BLOCKS - 1

interface IDestinyYears {
  birthday: Date
  firstNames: string
  fatherLastNames: string
  motherLastNames: string
}

const DestinyYears = ({ birthday, firstNames, fatherLastNames, motherLastNames }: IDestinyYears) => {
  const birthYear = birthday.getUTCFullYear()
  const ageThisYear = Math.min(Math.max(new Date().getFullYear() - birthYear, 0), LAST_AGE)

  // Opens on the current year until another one is picked
  const [pickedAge, setPickedAge] = useState<number | null>(null)
  const [pickedBlock, setPickedBlock] = useState<number | null>(null)
  const age = pickedAge ?? ageThisYear
  const block = pickedBlock ?? Math.floor(age / BLOCK_SIZE)

  if (!firstNames.trim() || !fatherLastNames.trim() || !motherLastNames.trim()) {
    return <p className="rounded-2xl bg-brand-panel p-5">Escribe el nombre completo para ver la tabla del destino.</p>
  }

  const table = new DestinyTableProfile({
    day: birthday.getUTCDate(),
    month: birthday.getUTCMonth() + 1,
    year: birthYear,
    names: firstNames,
    fatherLastNames,
    motherLastNames,
    yearExpansionLimit: LAST_AGE + 1,
  })

  const isCrisis = (index: number) => table.expandedCrisisPeriods.includes(index)

  const numbers = [
    { id: 'destiny.personalYear', name: 'Año personal', value: table.expandedPersonalYears[age] },
    { id: 'destiny.transit', name: 'Tránsito (plano espiritual)', value: table.expandedSpiritualPlane[age] },
    { id: 'destiny.number', name: 'Número destino', value: table.expandedDestinyNumber[age] },
    { id: 'destiny.realization', name: 'Realización', value: table.expandedRealizationNumbers[age] },
  ]

  const letters = [
    {
      name: 'Plano mental',
      letter: table.expandedMentalPlane[age],
      value: table.expandedMentalPlaneLetterValues[age],
      count: table.expandedMentalPlaneLetterCount[age],
    },
    {
      name: 'Plano físico',
      letter: table.expandedPhysicalPlane[age],
      value: table.expandedPhysicalPlaneLetterValues[age],
      count: table.expandedPhysicalPlaneLetterCount[age],
    },
    {
      name: 'Plano emocional',
      letter: table.expandedEmotionalPlane[age],
      value: table.expandedEmotionalPlaneLetterValues[age],
      count: table.expandedEmotionalPlaneLetterCount[age],
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-col gap-5 rounded-2xl bg-brand-panel p-4 sm:p-6 lg:p-8">
        <div role="group" aria-label="Edades" className="grid grid-cols-5 gap-1.5 sm:max-w-lg">
          {Array.from({ length: BLOCKS }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={index === block}
              onClick={() => setPickedBlock(index)}
              className={`min-h-[44px] rounded-lg text-[15px] ${
                index === block ? 'bg-brand-ink text-white' : 'bg-brand-tint'
              }`}
            >
              {index * BLOCK_SIZE} a {(index + 1) * BLOCK_SIZE - 1}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(50px,1fr))] gap-1 lg:grid-cols-[repeat(auto-fill,minmax(44px,1fr))]">
          {Array.from({ length: BLOCK_SIZE }, (_, index) => block * BLOCK_SIZE + index).map((cellAge) => (
            <button
              key={cellAge}
              type="button"
              aria-pressed={cellAge === age}
              aria-label={`${table.expandedYears[cellAge]}, ${cellAge} años${
                isCrisis(cellAge) ? ', periodo de crisis' : ''
              }`}
              onClick={() => {
                setPickedAge(cellAge)
                setPickedBlock(block)
              }}
              className={`flex min-h-[52px] flex-col items-center justify-center rounded-lg leading-tight ${
                cellAge === age
                  ? isCrisis(cellAge)
                    ? 'bg-brand-crisis text-white'
                    : 'bg-brand-pythagorean text-white'
                  : isCrisis(cellAge)
                    ? 'bg-brand-crisis-soft'
                    : 'bg-brand-tint'
              }`}
            >
              <span className="font-title text-xl">{cellAge}</span>
              <span className="text-sm">{table.expandedYears[cellAge]}</span>
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 text-[15px] text-brand-muted">
          <span aria-hidden="true" className="h-4 w-4 rounded bg-brand-crisis-soft" />
          Periodo de crisis
        </p>

        <div
          aria-live="polite"
          className="grid gap-6 border-t border-brand-line pt-5 lg:grid-cols-[1fr_2fr_1.3fr] lg:gap-10"
        >
          <header>
            <h2 className="font-title text-6xl font-light leading-none text-brand-pythagorean lg:text-7xl">
              {table.expandedYears[age]}
            </h2>
            <p className="mt-1 text-xl font-semibold">{age} años</p>
            {isCrisis(age) && (
              <p className="mt-2 inline-block rounded-md bg-brand-crisis px-3 py-0.5 text-[15px] text-white">
                Periodo de crisis
              </p>
            )}
          </header>

          <section className="flex flex-col gap-4">
            <h3 className="font-semibold">Números del año</h3>
            {numbers.map(({ id, name, value }) => (
              <div key={id} className="flex gap-4 border-t border-brand-line pt-3">
                <span className="w-14 shrink-0 font-title text-3xl leading-tight text-brand-pythagorean">{value}</span>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <h4 className="font-semibold">{name}</h4>
                  <Meaning text={getMeaning(id, value)} />
                </div>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-4">
            <h3 className="font-semibold">Letras que rigen el año</h3>
            {letters.map(({ name, letter, value, count }) => (
              <div key={name} className="flex items-center gap-4 border-t border-brand-line pt-3">
                <span className="w-14 shrink-0 font-title text-3xl uppercase leading-none lg:w-8">{letter}</span>
                <div className="leading-snug">
                  <h4 className="font-semibold">{name}</h4>
                  <p className="text-[15px] text-brand-muted">
                    Valor {value}, periodicidad {count}
                  </p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </section>

      <details className="min-w-0">
        <summary className="flex min-h-[48px] cursor-pointer items-center font-semibold text-brand-pythagorean">
          Ver la tabla completa
        </summary>
        <DestinyTable
          birthday={birthday}
          firstNames={firstNames}
          fatherLastNames={fatherLastNames}
          motherLastNames={motherLastNames}
        />
      </details>
    </div>
  )
}

export default DestinyYears
