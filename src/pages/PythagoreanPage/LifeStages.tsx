import type { PythagoreanPinnacle } from '@todo-esta-bien/numerodon'

import Meaning from 'src/components/NumberReading/Meaning'
import { getMeaning } from 'src/content/pythagorean'

const LifeStages = ({ pinnacle }: { pinnacle: PythagoreanPinnacle }) => {
  const { firstLifeStage, secondLifeStage, thirdLifeStage } = pinnacle

  const stages = [
    { name: '1.ª etapa', ages: `0 a ${firstLifeStage} años`, realization: 'firstRealization', goal: 'firstGoal' },
    {
      name: '2.ª etapa',
      ages: `${firstLifeStage} a ${secondLifeStage} años`,
      realization: 'secondRealization',
      goal: 'secondGoal',
    },
    {
      name: '3.ª etapa',
      ages: `${secondLifeStage} a ${thirdLifeStage} años`,
      realization: 'thirdRealization',
      goal: 'thirdGoal',
    },
    {
      name: '4.ª etapa',
      ages: `${thirdLifeStage} años en adelante`,
      realization: 'fourthRealization',
      goal: 'fourthGoal',
    },
  ] as const

  return (
    <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stages.map((stage) => (
        <li key={stage.name} className="flex flex-col gap-5 rounded-2xl bg-brand-panel p-5">
          <header>
            <h2 className="font-title text-2xl font-medium leading-tight">{stage.ages}</h2>
            <p className="text-brand-muted">{stage.name}</p>
          </header>
          {(
            [
              ['Realización', stage.realization],
              ['Meta', stage.goal],
            ] as const
          ).map(([label, key]) => (
            <section key={key} className="flex flex-col gap-2 border-t border-brand-line pt-4">
              <h3 className="flex items-center gap-4">
                <span className="font-title text-5xl font-light leading-none text-brand-pythagorean">
                  {pinnacle[key]}
                </span>
                <span className="text-lg font-semibold">{label}</span>
              </h3>
              <Meaning text={getMeaning(`pinnacle.${key}`, pinnacle[key])} />
            </section>
          ))}
        </li>
      ))}
    </ol>
  )
}

export default LifeStages
