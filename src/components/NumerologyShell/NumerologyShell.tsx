import { CakeIcon } from '@heroicons/react/24/outline'

import AppLink from 'src/components/AppLink/AppLink'
import PersonForms from 'src/components/PersonForms/PersonForms'
import type { UrlParams } from 'src/hooks/useUrlParams'

type Numerology = {
  name: string
  uses: string
  // Numerologies without a path don't have their page yet
  path?: string
  // Colors as RGB channels, for --brand-accent and --brand-tint
  accent?: string
  tint?: string
}

const NUMEROLOGIES: Numerology[] = [
  { name: 'Pitagórica', uses: 'Nombre y fecha', path: '/pitagorica', accent: '90 54 168', tint: '235 231 251' },
  { name: 'Tántrica', uses: 'Fecha', path: '/tantrica', accent: '138 70 0', tint: '251 235 218' },
  { name: 'Base 22', uses: 'Fecha', path: '/base-22', accent: '11 100 112', tint: '221 240 242' },
  { name: 'Evolutiva', uses: 'Nombre y fecha' },
]

const tabClasses =
  'flex min-h-[48px] flex-col items-center justify-center rounded-xl px-1 text-center sm:min-h-[68px] sm:items-start sm:px-5 sm:text-left'

const openModal = (id: string) => document.getElementById(id)?.click()

interface INumerologyShell {
  person: UrlParams
  setPerson: React.Dispatch<React.SetStateAction<UrlParams>>
  // The address on screen, without the person's data
  currentPath: string
  hrefFor: (path: string) => string
  children: React.ReactNode
}

// What every numerology page has around it: the person, and the way to the other numerologies
const NumerologyShell = ({ person, setPerson, currentPath, hrefFor, children }: INumerologyShell) => {
  const current = NUMEROLOGIES.find(({ path }) => path && currentPath.startsWith(path))

  const fullName = `${person.firstNames} ${person.fatherLastNames} ${person.motherLastNames}`.trim()
  const prettyDate = new Date(person.birthday).toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <div
      className="flex flex-col gap-4 sm:gap-5"
      style={{ '--brand-accent': current?.accent, '--brand-tint': current?.tint } as React.CSSProperties}
    >
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
        <div className="flex min-w-0 max-w-full flex-col items-start">
          <h1 className="max-w-full font-title text-2xl font-medium leading-tight sm:text-3xl">
            <button type="button" className="break-words text-left" onClick={() => openModal('name-modal')}>
              {fullName || 'Escribe el nombre'}
            </button>
          </h1>
          <button
            type="button"
            className="flex min-h-[44px] items-center gap-2 text-left text-brand-muted"
            onClick={() => openModal('date-modal')}
          >
            <CakeIcon aria-hidden="true" className="h-6 w-6 shrink-0 text-brand-accent" />
            <span className="sr-only">Fecha de nacimiento: </span>
            <span className="inline-block underline decoration-brand-accent/40 underline-offset-4 first-letter:uppercase">
              {prettyDate}
            </span>
          </button>
        </div>
      </header>

      <nav aria-label="Numerologías" className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
        {NUMEROLOGIES.map(({ name, uses, path }) =>
          path ? (
            <AppLink
              key={name}
              href={hrefFor(path)}
              aria-current={path === current?.path ? 'page' : undefined}
              className={`${tabClasses} ${path === current?.path ? 'bg-brand-accent text-white' : 'bg-brand-panel'}`}
            >
              <strong className="font-title text-sm font-medium leading-tight min-[360px]:text-[15px] sm:text-[22px]">
                {name}
              </strong>
              <span className="hidden text-[15px] sm:block">{uses}</span>
            </AppLink>
          ) : (
            <span key={name} className={`${tabClasses} border border-brand-panel text-brand-muted`}>
              <span className="font-title text-[15px] leading-tight sm:text-[22px]">{name}</span>
              <span className="text-xs sm:text-[15px]">Pronto</span>
            </span>
          )
        )}
      </nav>

      {children}

      <AppLink
        href={hrefFor('/')}
        className="flex min-h-[44px] items-center self-start text-brand-accent underline underline-offset-4"
      >
        Tablero completo
      </AppLink>
      <PersonForms urlParams={person} setUrlParams={setPerson} />
    </div>
  )
}

export default NumerologyShell
