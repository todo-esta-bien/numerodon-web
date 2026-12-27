import useUrlParams, { type UrlParams } from 'src/hooks/useUrlParams'

const isDate = (value: string): boolean => !Number.isNaN(new Date(value).getTime())

// The person in the address bar. What is missing there comes back empty.
export const readPerson = (): UrlParams => {
  const params = new URLSearchParams(window.location.search)
  const birthday = params.get('birthday') || ''

  return {
    birthday: isDate(birthday) ? new Date(birthday).toISOString().split('T')[0] : '',
    firstNames: decodeURIComponent(params.get('firstNames') || ''),
    fatherLastNames: decodeURIComponent(params.get('fatherLastNames') || ''),
    motherLastNames: decodeURIComponent(params.get('motherLastNames') || ''),
  }
}

export const isComplete = (person: UrlParams): boolean => Object.values(person).every((value) => value?.trim())

// The person being consulted. Their data lives in the URL, so a link always opens the same person.
const usePersonParams = () => {
  const person = readPerson()

  return useUrlParams({ ...person, birthday: person.birthday || new Date().toISOString().split('T')[0] })
}

export default usePersonParams
