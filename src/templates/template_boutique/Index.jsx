import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Footer from './components/Footer'

import { mockBoutique } from '../../data/mockData'

function Index({ data }) {
    const d = data || mockBoutique

    return (
        <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', background: '#fafaf8' }}>
            <Header data={d} />
            <Hero data={d} />
            <Menu data={d} />
            <Footer data={d} />
        </div>
    )
}

export default Index