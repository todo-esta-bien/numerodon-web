import { createContext, useContext } from 'react'

import { Outlet } from 'react-router'

import usePersonParams from 'src/hooks/usePersonParams'
import MainNavbar from 'src/components/MainNavbar/MainNavbar'
import PersonForms from 'src/components/PersonForms/PersonForms'

type HomeLayoutProps = {
  children?: React.ReactNode
}

export const LayoutContext = createContext({ urlParams: null, setUrlParams: null })

export const useLayoutContext = () => useContext(LayoutContext)

const HomeLayout = ({ children }: HomeLayoutProps) => {
  const [urlParams, setUrlParams] = usePersonParams()

  const fullName: string = `${urlParams.firstNames} ${urlParams.fatherLastNames} ${urlParams.motherLastNames}`
  const birthday: Date = new Date(urlParams.birthday)

  return (
    <LayoutContext.Provider value={{ urlParams, setUrlParams }}>
      <main className="animated-bg flex w-screen justify-center bg-base-300">
        <section className="animated-bg-filter w-full max-w-7xl p-6">
          <header className="prose mb-4">
            <h1>Hola 👋!</h1>
          </header>
          <MainNavbar birthday={birthday} fullName={fullName} />

          {children ?? <Outlet />}

          <PersonForms urlParams={urlParams} setUrlParams={setUrlParams} />
        </section>
      </main>
    </LayoutContext.Provider>
  )
}

export default HomeLayout
