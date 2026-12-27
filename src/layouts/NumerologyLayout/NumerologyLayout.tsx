import '@fontsource-variable/jost'
import '@fontsource-variable/source-sans-3'

import { useEffect, useState } from 'react'

import { CakeIcon } from '@heroicons/react/24/outline'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

import PersonForms from 'src/components/PersonForms/PersonForms'
import PersonStart from 'src/components/PersonStart/PersonStart'
import usePersonParams, { isComplete, readPerson } from 'src/hooks/usePersonParams'
import { type UrlParams, toSearch } from 'src/hooks/useUrlParams'
import { LayoutContext } from 'src/layouts/HomeLayout/HomeLayout'

type Numerology = {
  name: string
  uses: string
  // Numerologies without a path don't have their page yet
  path?: string
}

const NUMEROLOGIES: Numerology[] = [
  { name: 'Pitagórica', uses: 'Nombre y fecha', path: '/pitagorica' },
  { name: 'Tántrica', uses: 'Fecha' },
  { name: 'Base 22', uses: 'Fecha' },
  { name: 'Evolutiva', uses: 'Nombre y fecha' },
]

const tabClasses =
  'flex min-h-[48px] flex-col items-center justify-center rounded-xl px-1 text-center sm:min-h-[68px] sm:items-start sm:px-5 sm:text-left'

const openModal = (id: string) => document.getElementById(id)?.click()

const PersonPages = () => {
  const [urlParams, setUrlParams] = usePersonParams()
  const { key: visit } = useLocation()
  const search = toSearch(urlParams)

  // Going back can bring an address saved before the person was edited. It must match who is on screen.
  useEffect(() => {
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${search}`)
  }, [visit, search])

  const fullName = `${urlParams.firstNames} ${urlParams.fatherLastNames} ${urlParams.motherLastNames}`.trim()
  const prettyDate = new Date(urlParams.birthday).toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <LayoutContext.Provider value={{ urlParams, setUrlParams }}>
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
            <CakeIcon aria-hidden="true" className="h-6 w-6 shrink-0 text-brand-pythagorean" />
            <span className="sr-only">Fecha de nacimiento: </span>
            <span className="inline-block underline decoration-brand-pythagorean/40 underline-offset-4 first-letter:uppercase">
              {prettyDate}
            </span>
          </button>
        </div>
      </header>

      <nav aria-label="Numerologías" className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
        {NUMEROLOGIES.map(({ name, uses, path }) =>
          path ? (
            <NavLink
              key={name}
              to={{ pathname: path, search }}
              className={({ isActive }) =>
                `${tabClasses} ${isActive ? 'bg-brand-pythagorean text-white' : 'bg-brand-panel'}`
              }
            >
              <strong className="font-title text-sm font-medium leading-tight min-[360px]:text-[15px] sm:text-[22px]">
                {name}
              </strong>
              <span className="hidden text-[15px] sm:block">{uses}</span>
            </NavLink>
          ) : (
            <span key={name} className={`${tabClasses} border border-brand-panel text-brand-muted`}>
              <span className="font-title text-[15px] leading-tight sm:text-[22px]">{name}</span>
              <span className="text-xs sm:text-[15px]">Pronto</span>
            </span>
          )
        )}
      </nav>

      <Outlet />

      <Link
        to={{ pathname: '/', search }}
        className="flex min-h-[44px] items-center self-start text-brand-pythagorean underline underline-offset-4"
      >
        Tablero completo
      </Link>
      <PersonForms urlParams={urlParams} setUrlParams={setUrlParams} />
    </LayoutContext.Provider>
  )
}

const NumerologyLayout = () => {
  const [hasPerson, setHasPerson] = useState(() => isComplete(readPerson()))

  const start = (person: UrlParams) => {
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${toSearch(person)}`)
    setHasPerson(true)
  }

  return (
    <div className="min-h-screen bg-brand-ground font-body text-[17px] leading-normal text-brand-ink">
      <main className="mx-auto flex max-w-7xl flex-col gap-4 p-4 sm:gap-5 sm:p-6 lg:p-10">
        {hasPerson ? <PersonPages /> : <PersonStart initialPerson={readPerson()} onStart={start} />}
      </main>
    </div>
  )
}

export default NumerologyLayout
