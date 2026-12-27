import '@fontsource-variable/jost'
import '@fontsource-variable/source-sans-3'

import { useEffect, useState } from 'react'

import { Outlet, useLocation } from 'react-router'

import NumerologyShell from 'src/components/NumerologyShell/NumerologyShell'
import PersonStart from 'src/components/PersonStart/PersonStart'
import usePersonParams, { isComplete, readPerson } from 'src/hooks/usePersonParams'
import { type UrlParams, toSearch } from 'src/hooks/useUrlParams'
import { LayoutContext } from 'src/layouts/HomeLayout/HomeLayout'

const PersonPages = () => {
  const [urlParams, setUrlParams] = usePersonParams()
  const { key: visit, pathname } = useLocation()
  const search = toSearch(urlParams)

  // Going back can bring an address saved before the person was edited. It must match who is on screen.
  useEffect(() => {
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${search}`)
  }, [visit, search])

  return (
    <LayoutContext.Provider value={{ urlParams, setUrlParams }}>
      <NumerologyShell
        person={urlParams}
        setPerson={setUrlParams}
        currentPath={pathname}
        hrefFor={(path) => `${path}${search}`}
      >
        <Outlet />
      </NumerologyShell>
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
