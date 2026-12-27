import { useState } from 'react'

import { type UrlParams } from 'src/hooks/useUrlParams'

interface IPersonStart {
  // What a link already had, when it was missing something
  initialPerson: UrlParams
  onStart: (person: UrlParams) => void
}

const FIELDS: { key: keyof UrlParams; label: string; type: string; placeholder?: string }[] = [
  { key: 'firstNames', label: 'Nombre(s)', type: 'text', placeholder: 'Leticia Verónica' },
  { key: 'fatherLastNames', label: 'Apellidos paternos', type: 'text', placeholder: 'Neri' },
  { key: 'motherLastNames', label: 'Apellidos maternos', type: 'text', placeholder: 'Guzmán' },
  { key: 'birthday', label: 'Fecha de nacimiento', type: 'date' },
]

// The first thing to fill in: every number comes from the name and the birthday
const PersonStart = ({ initialPerson, onStart }: IPersonStart) => {
  const [person, setPerson] = useState<UrlParams>(initialPerson)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onStart({
      birthday: person.birthday,
      firstNames: person.firstNames.trim(),
      fatherLastNames: person.fatherLastNames.trim(),
      motherLastNames: person.motherLastNames.trim(),
    })
  }

  return (
    <form
      onSubmit={onSubmit}
      autoComplete="off"
      className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl bg-brand-panel p-5 sm:mt-10 sm:p-8"
    >
      <header className="flex flex-col gap-1">
        <h1 className="font-title text-3xl font-medium leading-tight">Hola 👋</h1>
        <p className="text-brand-muted">Escribe el nombre completo y la fecha de nacimiento como vienen en el acta.</p>
      </header>
      {FIELDS.map(({ key, label, type, placeholder }) => (
        <label key={key} className="flex flex-col gap-1.5 font-semibold">
          {label}
          <input
            required
            // Spaces alone are not a name
            pattern={type === 'text' ? '.*\\S.*' : undefined}
            title={type === 'text' ? 'Escribe al menos una letra' : undefined}
            type={type}
            name={key}
            value={person[key]}
            placeholder={placeholder}
            onChange={(e) => {
              const { value } = e.target
              setPerson((previous) => ({ ...previous, [key]: value }))
            }}
            className="h-12 w-full min-w-0 appearance-none rounded-lg border border-brand-muted/60 bg-white px-3 text-left text-[17px] font-normal focus:outline placeholder:text-brand-muted/70 focus:outline-2 focus:outline-brand-pythagorean"
          />
        </label>
      ))}
      <button type="submit" className="min-h-[52px] rounded-xl bg-brand-pythagorean text-lg font-semibold text-white">
        Ver sus números
      </button>
    </form>
  )
}

export default PersonStart
