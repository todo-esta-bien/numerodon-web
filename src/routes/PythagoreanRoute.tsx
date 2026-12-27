import { useNavigate, useParams } from 'react-router'

import { toSearch } from 'src/hooks/useUrlParams'
import { useLayoutContext } from 'src/layouts/HomeLayout/HomeLayout'
import PythagoreanPage from 'src/pages/PythagoreanPage/PythagoreanPage'

const PythagoreanRoute = () => {
  const { urlParams } = useLayoutContext()
  const { section } = useParams()
  const navigate = useNavigate()
  const hrefFor = (target: string) => `/pitagorica/${target}${toSearch(urlParams)}`

  return (
    <PythagoreanPage
      person={urlParams}
      section={section}
      hrefFor={hrefFor}
      onSectionChange={(target) => navigate(hrefFor(target))}
    />
  )
}

export default PythagoreanRoute
