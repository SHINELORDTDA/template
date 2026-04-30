import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Footer from './components/Footer'

import { mockRestaurant } from '../../data/mockData'

function Index({ data }) {
    const d = data || mockRestaurant

    return (
        <div>
            <Header data={d} />
            <Hero data={d} />
            <Menu data={d} />
            <Footer data={d} />
        </div>
    )
}

export default Index