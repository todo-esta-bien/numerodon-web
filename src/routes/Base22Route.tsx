import { useNavigate, useParams } from 'react-router'

import { toSearch } from 'src/hooks/useUrlParams'
import { useLayoutContext } from 'src/layouts/HomeLayout/HomeLayout'
import Base22Page from 'src/pages/Base22Page/Base22Page'

const Base22Route = () => {
  const { urlParams } = useLayoutContext()
  const { section } = useParams()
  const navigate = useNavigate()
  const hrefFor = (target: string) => `/base-22/${target}${toSearch(urlParams)}`

  return (
    <Base22Page
      person={urlParams}
      section={section}
      hrefFor={hrefFor}
      onSectionChange={(target) => navigate(hrefFor(target))}
    />
  )
}

export default Base22Route
