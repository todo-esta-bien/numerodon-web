import { useLayoutContext } from 'src/layouts/HomeLayout/HomeLayout'
import TantricPage from 'src/pages/TantricPage/TantricPage'

const TantricRoute = () => <TantricPage person={useLayoutContext().urlParams} />

export default TantricRoute
