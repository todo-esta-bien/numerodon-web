import { useLayoutContext } from 'src/layouts/HomeLayout/HomeLayout'
import EvolutionaryPage from 'src/pages/EvolutionaryPage/EvolutionaryPage'

const EvolutionaryRoute = () => <EvolutionaryPage person={useLayoutContext().urlParams} />

export default EvolutionaryRoute
