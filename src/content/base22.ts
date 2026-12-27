import { type Base22Profile, type DiamondProfile, reduceNumberDigits } from '@todo-esta-bien/numerodon'

import { type Attribute, type NumberItem, toItems } from './attributes'

// In the order of the diagram, from top to bottom
export const DIAGRAM_ATTRIBUTES: Attribute<keyof Base22Profile>[] = [
  { key: 'thirdSpiritualBaseA', name: 'Base Espiritual 3A', calculation: '2A + 2C' },
  { key: 'secondSpiritualBaseA', name: 'Base Espiritual 2A', calculation: '1A + 1B' },
  { key: 'secondSpiritualBaseB', name: 'Base Espiritual 2B', calculation: '1A + 1C' },
  { key: 'secondSpiritualBaseC', name: 'Base Espiritual 2C', calculation: '1B + 1C' },
  { key: 'firstSpiritualBaseA', name: 'Base Espiritual 1A', calculation: 'Emerger + Personalidad Externa Social' },
  { key: 'firstSpiritualBaseB', name: 'Base Espiritual 1B', calculation: 'Emerger + Búsqueda Armonía' },
  {
    key: 'firstSpiritualBaseC',
    name: 'Base Espiritual 1C',
    calculation: 'Personalidad Externa Social + Búsqueda Armonía',
  },
  { key: 'emerge', name: 'Emerger', calculation: 'Número de Resistencia + Personalidad Externa Social' },
  {
    key: 'externalSocialPersonality',
    name: 'Personalidad Externa Social (Pilar Profesional)',
    calculation: 'Comportamiento Interno Social + Comportamiento Externo Social',
  },
  {
    key: 'harmonySearch',
    name: 'Búsqueda Armonía',
    calculation: 'Personalidad Profunda + Personalidad Externa Social',
  },
  { key: 'internalSocialBehavior', name: 'Comportamiento Interno Social', calculation: 'Día + mes de nacimiento' },
  { key: 'externalSocialBehavior', name: 'Comportamiento Externo Social', calculation: 'Mes + año de nacimiento' },
  { key: 'emotionalKnot', name: 'Nudo Emocional', calculation: 'Día + año de nacimiento' },
  { key: 'emotionalSearch', name: 'Búsqueda Emocional', calculation: 'Personalidad Profunda + Nudo Emocional' },
  { key: 'spiritualSearch', name: 'Búsqueda Espiritual', calculation: 'Mes de nacimiento + Personalidad Profunda' },
  {
    key: 'resistanceNumber',
    name: 'Número de Resistencia',
    calculation: 'Se restan los dos más grandes entre día, mes y año, y luego el resultado con el que queda',
  },
  { key: 'reducedDay', name: 'Mensaje Madre', calculation: 'Día de nacimiento' },
  { key: 'reducedMonth', name: 'Yo', calculation: 'Mes de nacimiento' },
  { key: 'reducedYear', name: 'Mensaje Padre', calculation: 'Año de nacimiento' },
  { key: 'deepPersonality', name: 'Personalidad Profunda', calculation: 'Día + mes + año de nacimiento' },
  { key: 'painKnot', name: 'Nudo de Dolor', calculation: 'Diferencia entre el año y el día de nacimiento' },
  {
    key: 'internalDefenseBehavior',
    name: 'Comportamiento Interior de Defensa',
    calculation: 'Diferencia entre el día y el mes de nacimiento',
  },
  {
    key: 'externalDefenseBehavior',
    name: 'Comportamiento Exterior de Defensa',
    calculation: 'Diferencia entre el año y el mes de nacimiento',
  },
  {
    key: 'escapeNumber',
    name: 'Número de Huida',
    calculation: 'Diferencia entre Número de Resistencia y Personalidad Exterior Defensa',
  },
  {
    key: 'externalDefensePersonality',
    name: 'Personalidad Exterior Defensa',
    calculation: 'Diferencia entre Comportamiento Interior de Defensa y Comportamiento Exterior de Defensa',
  },
  {
    key: 'externalExitSearch',
    name: 'Búsqueda de Salida Exterior (de Escape)',
    calculation: 'Diferencia entre Personalidad Profunda y Personalidad Exterior Defensa',
  },
]

// Only the letters, as in the dashboard: their full names are still to be confirmed
export const DIAMOND_ATTRIBUTES: Attribute<keyof DiamondProfile>[] = [
  { key: 'radiationSource', name: 'FR', calculation: 'FE + VP' },
  { key: 'starFacet', name: 'FE', calculation: 'Día + mes de nacimiento' },
  { key: 'reflect', name: 'R', calculation: 'Últimas dos cifras del año de nacimiento' },
  { key: 'deepPersonality', name: 'VP', calculation: 'Es el mismo número que Personalidad Profunda' },
  { key: 'keyResource', name: 'RC', calculation: 'FE + FR + VP + año de nacimiento' },
]

const upTo22 = reduceNumberDigits({
  sumRecursively: true,
  stopNumbers: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
})

// This numerology has no zero: it is a 22
const toBase22 = (value: number): number => upTo22(value) || 22

// The library leaves some numbers above 22, such as 26. They are shown with their reduction: 26/8.
const display = (value: number): string => (value > 22 ? `${value}/${toBase22(value)}` : `${value || 22}`)

const withBase22 = (item: NumberItem): NumberItem => {
  const [value] = item.values
  return { ...item, values: [toBase22(value)], display: display(value) }
}

export const toDiagramItems = (profile: Base22Profile): NumberItem[] =>
  toItems('base22', profile, DIAGRAM_ATTRIBUTES, toBase22)
    .map(withBase22)
    .map((item) => ({
      ...item,
      // The small numbers above each circle
      sides: [display(Math.abs(21 - item.values[0])), display(Math.abs(22 - item.values[0]))],
    }))

export const toDiamondItems = (profile: DiamondProfile): NumberItem[] =>
  toItems('diamond', profile, DIAMOND_ATTRIBUTES, toBase22).map(withBase22)
