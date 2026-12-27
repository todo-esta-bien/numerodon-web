import { getMeaning } from './meanings'

export type Attribute<Key> = {
  key: Key
  name: string
  // The letter that identifies the number in the pinnacle
  letter?: string
  calculation: string
}

export type NumberItem = {
  id: string
  name: string
  letter?: string
  // Most attributes are one number, but absences and triplicities can be several or none
  values: number[]
  // How to write it when it isn't just its values, as in 26/8
  display?: string
  // The small numbers next to it in the Base 22 diagram: left and right
  sides?: string[]
  calculation: string
  meanings: { value: number; text?: string }[]
}

// Joins the numbers that the library calculated with their names and meanings
export const toItems = <Source>(
  group: string,
  source: Source,
  attributes: Attribute<keyof Source>[],
  // Turns a number into the one that its meaning is saved under
  toMeaningNumber = (value: number) => value
): NumberItem[] =>
  attributes.map(({ key, name, letter, calculation }) => {
    const id = `${group}.${String(key)}`
    const values = [source[key]].flat() as number[]

    return {
      id,
      name,
      letter,
      calculation,
      values,
      meanings: values.map(toMeaningNumber).map((value) => ({ value, text: getMeaning(id, value) })),
    }
  })
