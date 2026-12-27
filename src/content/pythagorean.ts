import type { PythagoreanPinnacle, PythagoreanProfile } from '@todo-esta-bien/numerodon'

export type Attribute<Key> = {
  key: Key
  name: string
  // The letter that identifies the number in the pinnacle
  letter?: string
  calculation: string
}

export const PROFILE_ATTRIBUTES: Attribute<keyof PythagoreanProfile>[] = [
  { key: 'soul', name: 'Alma', calculation: 'Suma de las vocales del nombre completo' },
  { key: 'personality', name: 'Personalidad', calculation: 'Suma de las consonantes del nombre completo' },
  { key: 'expression', name: 'Expresión', calculation: 'Suma de todas las letras del nombre completo' },
  { key: 'balance', name: 'Equilibrio', calculation: 'Suma de las iniciales del nombre completo' },
  { key: 'lifePath', name: 'Camino de Vida', calculation: 'Día + mes + año de nacimiento' },
  { key: 'strength', name: 'Fuerza', calculation: 'Día + mes de nacimiento' },
  { key: 'cosmicMission', name: 'Misión Cósmica', calculation: 'Expresión + día + mes + año de nacimiento' },
  {
    key: 'spiritualInitiation',
    name: 'Iniciación Espiritual',
    calculation: 'Alma + Expresión + día de nacimiento + Camino de Vida',
  },
]

// \u00a0 keeps "1.ª" on the same line as its name
export const PINNACLE_ATTRIBUTES: Attribute<keyof PythagoreanPinnacle>[] = [
  { key: 'karma', letter: 'A', name: 'Karma', calculation: 'Mes de nacimiento' },
  { key: 'personal', letter: 'B', name: 'Personal', calculation: 'Día de nacimiento' },
  { key: 'pastLife', letter: 'C', name: 'Vida Pasada', calculation: 'Año de nacimiento' },
  { key: 'personality', letter: 'D', name: 'Personalidad', calculation: 'Día + mes + año de nacimiento' },
  { key: 'firstRealization', letter: 'E', name: '1.ª\u00a0Realización', calculation: 'Mes + día de nacimiento' },
  { key: 'secondRealization', letter: 'F', name: '2.ª\u00a0Realización', calculation: 'Día + año de nacimiento' },
  {
    key: 'thirdRealization',
    letter: 'G',
    name: '3.ª\u00a0Realización',
    calculation: 'Mes + día + día + año de nacimiento (E + F)',
  },
  // The library also has this number as `destiny`: they are always the same
  {
    key: 'fourthRealization',
    letter: 'H',
    name: '4.ª\u00a0Realización y Destino',
    calculation: 'Mes + año de nacimiento',
  },
  { key: 'subconscious', letter: 'I', name: 'Subconsciente', calculation: 'E + F + G' },
  { key: 'unconscious', letter: 'J', name: 'Inconsciente', calculation: 'D + H' },
  { key: 'firstGoal', letter: 'K', name: '1.ª\u00a0Meta', calculation: 'Diferencia entre A y B' },
  { key: 'secondGoal', letter: 'L', name: '2.ª\u00a0Meta', calculation: 'Diferencia entre B y C' },
  { key: 'thirdGoal', letter: 'M', name: '3.ª\u00a0Meta', calculation: 'Diferencia entre K y L' },
  { key: 'fourthGoal', letter: 'N', name: '4.ª\u00a0Meta', calculation: 'Diferencia entre A y C' },
  { key: 'negativeUnconscious', letter: 'O', name: 'Inconsciente Negativo', calculation: 'K + L + M' },
  { key: 'shadow', letter: 'P', name: 'Sombra', calculation: 'D + O' },
  { key: 'familyInferiorBeing', letter: 'Q', name: 'Ser Inferior Familiar', calculation: 'K + M' },
  { key: 'consciousInferiorBeing', letter: 'R', name: 'Ser Inferior Consciente', calculation: 'L + M' },
  { key: 'latentInferiorBeing', letter: 'S', name: 'Ser Inferior Latente', calculation: 'Q + R' },
  {
    key: 'absences',
    letter: 'T',
    name: 'Ausencias',
    calculation: 'Números del 1 al 9 que no aparecen en el pináculo',
  },
  {
    key: 'triplicities',
    letter: 'W',
    name: 'Triplicidades',
    calculation: 'Números que aparecen tres veces o más de K a S, multiplicados por tres',
  },
]

// What each number means in each place: MEANINGS['profile.soul'][9] is the text for a 9 in Alma.
// The first part is `profile`, `pinnacle` or `destiny`, and the second one is the key of the attribute.
// The page shows "Por escribir" for every text that is missing here.
export const MEANINGS: Record<string, Record<string, string>> = {}

export const getMeaning = (id: string, value: number | string): string | undefined => MEANINGS[id]?.[value]
