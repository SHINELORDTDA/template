import { useState } from "react"

export default function Menu({ data }) {
    const [favorites, setFavorites] = useState([])

    const toggleFav = (id) => {
        setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
    }

    return (
        <section id="menu" style={{
            padding: '60px 48px',
            background: '#FFF8F0',
            fontFamily: "'DM Sans', sans-serif",
        }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <p style={{
                    color: data.couleurPrincipale || '#D42B2B',
                    fontSize: 13, fontWeight: 600, letterSpacing: 1.5,
                    textTransform: 'uppercase', marginBottom: 8
                }}>Popular Food</p>
                <h2 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 38, color: '#1A0A00', margin: 0
                }}>Our Most Popular Fast Food</h2>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: 20
            }}>
                {data.menu.map(plat => (
                    <div key={plat.id} style={{
                        background: 'white',
                        borderRadius: 16,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    }}
                         onMouseEnter={e => {
                             e.currentTarget.style.transform = 'translateY(-6px)'
                             e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12)'
                         }}
                         onMouseLeave={e => {
                             e.currentTarget.style.transform = 'translateY(0)'
                             e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'
                         }}
                    >
                        {/* Image */}
                        <div style={{ height: 180, position: 'relative', background: '#ffe8d6', overflow: 'hidden' }}>
                            {plat.image ? (
                                <img src={plat.image} alt={plat.nom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{
                                    width: '100%', height: '100%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64
                                }}>🍽️</div>
                            )}
                            {/* Favori */}
                            <button onClick={() => toggleFav(plat.id)} style={{
                                position: 'absolute', top: 12, right: 12,
                                width: 32, height: 32, borderRadius: '50%',
                                background: 'white', border: 'none', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 15, boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                                color: favorites.includes(plat.id) ? '#D42B2B' : '#999'
                            }}>
                                {favorites.includes(plat.id) ? '❤' : '♡'}
                            </button>
                            {/* Panier */}
                            <div style={{
                                position: 'absolute', bottom: 12, right: 12,
                                width: 32, height: 32, borderRadius: '50%',
                                background: data.couleurPrincipale || '#D42B2B',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 16, color: 'white', cursor: 'pointer',
                                boxShadow: '0 2px 8px rgba(212,43,43,0.4)'
                            }}>+</div>
                        </div>

                        {/* Infos */}
                        <div style={{ padding: '14px 16px 16px' }}>
                            <h3 style={{ fontSize: 14, fontWeight: 500, color: '#1A0A00', margin: '0 0 8px' }}>
                                {plat.nom}
                            </h3>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div>
                  <span style={{ fontSize: 16, fontWeight: 600, color: data.couleurPrincipale || '#D42B2B' }}>
                    {plat.prix}
                  </span>
                                    {plat.prixAncien && (
                                        <span style={{ fontSize: 12, color: '#999', textDecoration: 'line-through', marginLeft: 6 }}>
                      {plat.prixAncien}
                    </span>
                                    )}
                                </div>
                                <span style={{ color: '#F5A623', fontSize: 12, fontWeight: 500 }}>
                  ★ {plat.note || '4.8'}
                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}