import { useState } from 'react'

import { type EvolutiveProfile, reduceNumberDigits } from '@todo-esta-bien/numerodon'

import Meaning from 'src/components/NumberReading/Meaning'
import { getMeaning } from 'src/content/meanings'

import { NUMBER_COLORS } from './colors'
import { formatInhabitants } from './Inhabitants'

const CYCLE_YEARS = 9
const DEFAULT_CYCLES = 9
const OLDEST_AGE = 120

const reduceToDigit = reduceNumberDigits({ sumRecursively: true })

const LifeCycles = ({ profile }: { profile: EvolutiveProfile }) => {
  const { year: birthYear, personalYears, residents } = profile
  const ageThisYear = Math.min(Math.max(new Date().getFullYear() - birthYear, 0), OLDEST_AGE)

  // Opens on the current year until another one is picked
  const [pickedAge, setPickedAge] = useState<number | null>(null)
  const [pickedCycle, setPickedCycle] = useState<number | null>(null)
  const [pickedCycles, setPickedCycles] = useState<number | null>(null)

  const cycles = pickedCycles ?? Math.max(DEFAULT_CYCLES, Math.floor(ageThisYear / CYCLE_YEARS) + 1)
  const age = Math.min(pickedAge ?? ageThisYear, cycles * CYCLE_YEARS - 1)
  // The cycle whose years are on screen, on phones
  const shownCycle = Math.min(pickedCycle ?? Math.floor(age / CYCLE_YEARS), cycles - 1)

  // Everything about one year of life. Cycles start over from 1 after the ninth one.
  const getYear = (yearAge: number) => {
    const personalYear = personalYears[yearAge % CYCLE_YEARS]
    // An 11 belongs with the 2, and a 22 with the 4
    const personalIndex = reduceToDigit(personalYear) - 1
    const cycleIndex = Math.floor(yearAge / CYCLE_YEARS) % 9

    return {
      year: birthYear + yearAge,
      personalYear: {
        value: personalYear,
        color: NUMBER_COLORS[personalIndex],
        inhabitants: residents[personalIndex],
      },
      cycle: { value: cycleIndex + 1, color: NUMBER_COLORS[cycleIndex], inhabitants: residents[cycleIndex] },
    }
  }

  const pickAge = (yearAge: number) => {
    setPickedAge(yearAge)
    setPickedCycle(Math.floor(yearAge / CYCLE_YEARS))
  }

  const yearButtonProps = (yearAge: number) => ({
    type: 'button' as const,
    'aria-pressed': yearAge === age,
    'aria-label': `${birthYear + yearAge}, ${yearAge} ${yearAge === 1 ? 'año' : 'años'}, año personal ${
      getYear(yearAge).personalYear.value
    }`,
    onClick: () => pickAge(yearAge),
  })

  const cycleIndexes = Array.from({ length: cycles }, (_, index) => index)
  const yearIndexes = personalYears.map((_, index) => index)
  const selected = getYear(age)

  return (
    <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_380px]">
      <section className="flex min-w-0 flex-col gap-3 rounded-2xl bg-brand-panel p-3 sm:p-5">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1">
          <h2 className="font-title text-2xl font-medium leading-tight">Ciclos de vida</h2>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={cycles === 1}
              onClick={() => setPickedCycles(cycles - 1)}
              className="min-h-[44px] rounded-lg border border-brand-accent px-3 text-brand-accent disabled:opacity-40"
            >
              Quitar ciclo
            </button>
            <button
              type="button"
              onClick={() => setPickedCycles(cycles + 1)}
              className="min-h-[44px] rounded-lg border border-brand-accent px-3 text-brand-accent"
            >
              Agregar ciclo
            </button>
          </div>
        </header>

        {/* Phones show one cycle at a time */}
        <div className="flex flex-col gap-3 md:hidden">
          <div role="group" aria-label="Ciclos" className="grid grid-cols-5 gap-1.5">
            {cycleIndexes.map((index) => {
              const { cycle } = getYear(index * CYCLE_YEARS)

              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Ciclo ${cycle.value}, ${index * CYCLE_YEARS} a ${(index + 1) * CYCLE_YEARS - 1} años`}
                  aria-pressed={index === shownCycle}
                  onClick={() => setPickedCycle(index)}
                  style={{ backgroundColor: cycle.color }}
                  className={`flex min-h-[48px] flex-col items-center justify-center rounded-lg leading-tight ${
                    index === shownCycle ? 'ring-[3px] ring-inset ring-brand-ink' : ''
                  }`}
                >
                  <span className="font-title text-xl leading-tight">{cycle.value}</span>
                  <span className="text-xs">
                    {index * CYCLE_YEARS} a {(index + 1) * CYCLE_YEARS - 1}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {yearIndexes.map((index) => {
              const yearAge = shownCycle * CYCLE_YEARS + index
              const { year, personalYear } = getYear(yearAge)

              return (
                <button
                  key={index}
                  {...yearButtonProps(yearAge)}
                  className={`flex min-h-[64px] items-center justify-between gap-1 rounded-lg px-1 text-left leading-tight min-[360px]:px-2.5 ${
                    yearAge === age ? 'bg-brand-accent text-white' : 'bg-brand-tint'
                  }`}
                >
                  <span>
                    <span className="block font-title text-lg leading-tight min-[360px]:text-xl">{year}</span>
                    <span className="text-sm">
                      {yearAge} {yearAge === 1 ? 'año' : 'años'}
                    </span>
                  </span>
                  <span
                    style={{ backgroundColor: personalYear.color }}
                    className="min-w-[22px] rounded-md px-1 text-center font-title text-lg text-brand-ink min-[360px]:min-w-[26px]"
                  >
                    {personalYear.value}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="px-1 text-[15px] text-brand-muted">El número en color es el año personal.</p>
        </div>

        {/* Wider screens have room for the whole table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-separate border-spacing-[3px] text-center leading-tight">
            <thead>
              <tr>
                <th scope="col" className="text-left text-sm font-normal text-brand-muted">
                  Año personal
                </th>
                {cycleIndexes.map((index) => {
                  const { cycle } = getYear(index * CYCLE_YEARS)

                  return (
                    <th
                      key={index}
                      scope="col"
                      style={{ backgroundColor: cycle.color }}
                      className="rounded-lg py-1.5 font-normal"
                    >
                      <span className="block text-sm">Ciclo</span>
                      <span className="font-title text-xl">{cycle.value}</span>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {yearIndexes.map((index) => {
                const { personalYear } = getYear(index)

                return (
                  <tr key={index}>
                    <th
                      scope="row"
                      style={{ backgroundColor: personalYear.color }}
                      className="rounded-lg font-title text-xl font-normal"
                    >
                      {personalYear.value}
                    </th>
                    {cycleIndexes.map((cycle) => {
                      const yearAge = cycle * CYCLE_YEARS + index

                      return (
                        <td key={cycle} className="p-0">
                          <button
                            {...yearButtonProps(yearAge)}
                            className={`flex min-h-[48px] w-full min-w-[46px] flex-col items-center justify-center rounded-lg ${
                              yearAge === age ? 'bg-brand-accent text-white' : 'bg-brand-tint'
                            }`}
                          >
                            <span className="font-semibold">{birthYear + yearAge}</span>
                            <span className="text-sm">{yearAge}</span>
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <aside
        aria-live="polite"
        aria-label="Lectura del año"
        className="flex flex-col gap-5 rounded-2xl bg-brand-panel p-5 lg:sticky lg:top-4 xl:p-8"
      >
        <header className="flex flex-wrap items-baseline gap-x-4">
          <h2 className="font-title text-6xl font-light leading-none text-brand-accent xl:text-7xl">{selected.year}</h2>
          <p className="text-xl font-semibold">
            {age} {age === 1 ? 'año' : 'años'}
          </p>
        </header>
        {(
          [
            ['Año personal', 'evolutive.personalYear', selected.personalYear],
            ['Ciclo', 'evolutive.cycle', selected.cycle],
          ] as const
        ).map(([name, id, { value, color, inhabitants }]) => (
          <section key={id} className="flex flex-col gap-3 border-t border-brand-line pt-4">
            <div className="flex items-center gap-4">
              <span
                style={{ backgroundColor: color }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-title text-3xl leading-none"
              >
                {value}
              </span>
              <div className="leading-snug">
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="text-brand-muted">{formatInhabitants(inhabitants)}</p>
              </div>
            </div>
            <Meaning text={getMeaning(id, value)} />
          </section>
        ))}
      </aside>
    </div>
  )
}

export default LifeCycles
