import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Footer from './components/Footer'

import { mockAlimentation } from '../../data/mockData'

function Index({ data }) {
    const d = data || mockAlimentation

    return (
        <div>

            {/* IMPORTANT : ces ids doivent exister */}
            <section id="accueil">
                <Header data={d} />
                <Hero data={d} />
            </section>

            <section id="produits">
                <Menu data={d} />
            </section>

            <section id="apropos">
                {/* si tu as un composant À propos */}
            </section>

            <section id="contact">
                <Footer data={d} />
            </section>

        </div>
    )
}

export default Index