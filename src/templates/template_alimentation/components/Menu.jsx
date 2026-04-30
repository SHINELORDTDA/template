import { useState } from "react"
export default function Menu({ data }) {
    const [favorites, setFavorites] = useState([])
    const [activeFilter, setActiveFilter] = useState('Tous')

    const toggleFav = (id) =>
        setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])

    const filters = ['Tous', 'Bio', 'Légumes', 'Fruits', 'Céréales']

    const produitsFiltres = activeFilter === 'Tous'
        ? data.produits
        : data.produits.filter(p =>
            p.categorie === activeFilter ||
            (activeFilter === 'Bio' && p.badge === 'BIO')
        )

    return (
        <div style={{ fontFamily: "'Nunito', sans-serif" }}>

            {/* CONTAINER GLOBAL ALIGNÉ */}
            <div style={{
                maxWidth: 1200,
                margin: '0 auto'
            }}>

                {/* ── PRODUITS ── */}
                <section id="boutique" style={{ padding: '60px 0', background: '#f7f9f2' }}>

                    {/* HEADER SECTION */}
                    <div style={{ textAlign: 'center', marginBottom: 40 }}>
                        <p style={{ color: '#5a9e1a', fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
                            Boutique
                        </p>
                        <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 34, color: '#4a2c0a', margin: 0 }}>
                            Nos produits phares
                        </h2>
                        <p style={{ color: '#6b7280', fontSize: 14, marginTop: 8 }}>
                            Fraîcheur garantie — récoltés ce matin
                        </p>
                    </div>

                    {/* TOOLBAR */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 28
                    }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {filters.map(f => (
                                <button
                                    key={f}
                                    onClick={() => setActiveFilter(f)}
                                    style={{
                                        padding: '7px 16px',
                                        borderRadius: 20,
                                        fontSize: 12,
                                        fontWeight: 600,
                                        border: '1.5px solid',
                                        cursor: 'pointer',
                                        transition: 'all .2s',
                                        background: activeFilter === f ? '#5a9e1a' : 'white',
                                        borderColor: activeFilter === f ? '#5a9e1a' : '#d1d5db',
                                        color: activeFilter === f ? 'white' : '#374151',
                                    }}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>

                        <select style={{
                            padding: '8px 14px',
                            borderRadius: 8,
                            border: '1.5px solid #d1d5db',
                            fontSize: 13,
                            background: 'white',
                        }}>
                            <option>Trier par : Populaire</option>
                            <option>Prix croissant</option>
                            <option>Nouveautés</option>
                        </select>
                    </div>

                    {/* GRILLE PRODUITS */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4,1fr)',
                        gap: 20
                    }}>
                        {produitsFiltres.map(prod => (
                            <div key={prod.id} style={{
                                background: 'white',
                                borderRadius: 14,
                                overflow: 'hidden',
                                border: '1.5px solid #f0f0f0',
                                transition: 'all .2s',
                                cursor: 'pointer',
                            }}>
                                {/* IMAGE */}
                                <div style={{
                                    height: 170,
                                    background: prod.bgColor || '#e8f4dc',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 60,
                                    position: 'relative'
                                }}>
                                    {prod.image
                                        ? <img src={prod.image} alt={prod.nom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        : <span>{prod.emoji || '🥗'}</span>
                                    }
                                </div>

                                {/* INFOS */}
                                <div style={{ padding: 14 }}>
                                    <div style={{ fontSize: 14, fontWeight: 700 }}>{prod.nom}</div>
                                    <div style={{ fontSize: 16, fontWeight: 800, color: '#3d7010' }}>
                                        {prod.prix}
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>

                </section>

            </div>
        </div>
    )
}