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
  calculation: string
  meanings: { value: number; text?: string }[]
}

// Joins the numbers that the library calculated with their names and meanings
export const toItems = <Source>(group: string, source: Source, attributes: Attribute<keyof Source>[]): NumberItem[] =>
  attributes.map(({ key, name, letter, calculation }) => {
    const id = `${group}.${String(key)}`
    const values = [source[key]].flat() as number[]

    return {
      id,
      name,
      letter,
      calculation,
      values,
      meanings: values.map((value) => ({ value, text: getMeaning(id, value) })),
    }
  })
