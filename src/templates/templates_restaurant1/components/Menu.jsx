import { useState } from 'react'

export default function Menu({ data }) {
    const [activeFilter, setActiveFilter] = useState('Tous')
    const [cart, setCart] = useState([])

    const filters = ['Tous', 'Burgers', 'Tacos', 'Boissons', 'Desserts']

    const produitsFiltres = activeFilter === 'Tous'
        ? (data.menu || [])
        : (data.menu || []).filter(p => p.categorie === activeFilter)

    const addToCart = (id) => setCart(prev =>
        prev.includes(id) ? prev : [...prev, id]
    )

    return (
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", background: '#111' }}>

            {/* ── CATÉGORIES VISUELLES ── */}
            <section style={{ padding: '60px 48px 20px', background: '#111' }}>
                <div style={{ marginBottom: 40 }}>
                    <p style={{ color: '#FF3B00', fontSize: 13, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6 }}>— Notre sélection</p>
                    <h2 style={{ fontSize: 52, fontWeight: 900, color: 'white', margin: 0, textTransform: 'uppercase', letterSpacing: -1 }}>
                        Le <span style={{ color: '#FFB800' }}>Menu</span>
                    </h2>
                </div>

                <div style={{ display: 'flex', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
                    {filters.map(f => (
                        <button key={f} onClick={() => setActiveFilter(f)} style={{
                            padding: '8px 22px',
                            borderRadius: 6,
                            fontSize: 14, fontWeight: 800,
                            border: '2px solid',
                            cursor: 'pointer',
                            letterSpacing: 1,
                            textTransform: 'uppercase',
                            fontFamily: "'Barlow Condensed', sans-serif",
                            background: activeFilter === f ? '#FF3B00' : 'transparent',
                            borderColor: activeFilter === f ? '#FF3B00' : '#333',
                            color: activeFilter === f ? 'white' : '#666',
                            transition: 'all .15s',
                        }}>{f}</button>
                    ))}
                </div>

                {/* Grille produits */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
                    {produitsFiltres.map(prod => (
                        <div key={prod.id} style={{
                            background: '#1a1a1a',
                            borderRadius: 14,
                            overflow: 'hidden',
                            border: '1px solid #222',
                            transition: 'all .2s',
                            cursor: 'pointer',
                        }}
                             onMouseEnter={e => {
                                 e.currentTarget.style.border = '1px solid #FF3B00'
                                 e.currentTarget.style.transform = 'translateY(-4px)'
                             }}
                             onMouseLeave={e => {
                                 e.currentTarget.style.border = '1px solid #222'
                                 e.currentTarget.style.transform = 'translateY(0)'
                             }}
                        >
                            {/* Image */}
                            <div style={{
                                height: 180,
                                background: '#222',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 70, position: 'relative', overflow: 'hidden',
                            }}>
                                {prod.image
                                    ? <img src={prod.image} alt={prod.nom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <span>{prod.emoji || '🍔'}</span>
                                }
                                {prod.badge && (
                                    <span style={{
                                        position: 'absolute', top: 10, left: 10,
                                        background: prod.badge === 'PROMO' ? '#FF3B00' : '#FFB800',
                                        color: prod.badge === 'PROMO' ? 'white' : '#111',
                                        fontSize: 10, fontWeight: 900,
                                        padding: '3px 10px', borderRadius: 4,
                                        letterSpacing: 1, textTransform: 'uppercase',
                                    }}>{prod.badge}</span>
                                )}
                            </div>

                            {/* Infos */}
                            <div style={{ padding: 16 }}>
                                <div style={{ fontSize: 11, color: '#FF3B00', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{prod.categorie}</div>
                                <div style={{ fontSize: 18, fontWeight: 900, color: 'white', textTransform: 'uppercase', marginBottom: 4 }}>{prod.nom}</div>
                                {prod.desc && <div style={{ fontSize: 12, color: '#555', marginBottom: 10, lineHeight: 1.5 }}>{prod.desc}</div>}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <span style={{ fontSize: 20, fontWeight: 900, color: '#FFB800' }}>{prod.prix}</span>
                                        {prod.prixAncien && <span style={{ fontSize: 12, color: '#444', textDecoration: 'line-through', marginLeft: 6 }}>{prod.prixAncien}</span>}
                                    </div>
                                    <button onClick={() => addToCart(prod.id)} style={{
                                        background: cart.includes(prod.id) ? '#FFB800' : '#FF3B00',
                                        color: cart.includes(prod.id) ? '#111' : 'white',
                                        border: 'none', borderRadius: 8,
                                        padding: '8px 16px',
                                        fontSize: 13, fontWeight: 900,
                                        cursor: 'pointer',
                                        fontFamily: "'Barlow Condensed', sans-serif",
                                        letterSpacing: 1,
                                        transition: 'all .15s',
                                    }}>
                                        {cart.includes(prod.id) ? '✓ Ajouté' : '+ Ajouter'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── OFFRES SPÉCIALES ── */}
            <section style={{ padding: '60px 48px', background: '#0d0d0d' }}>
                <div style={{ marginBottom: 36 }}>
                    <p style={{ color: '#FFB800', fontSize: 13, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6 }}>— Limité dans le temps</p>
                    <h2 style={{ fontSize: 44, fontWeight: 900, color: 'white', margin: 0, textTransform: 'uppercase' }}>
                        Offres <span style={{ color: '#FF3B00' }}>Flash</span>
                    </h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                    {(data.offres || [
                        { emoji: '🍔🍟🥤', titre: 'Combo Classique', desc: 'Burger + frites + boisson', prix: '4 500 FCFA', prixAncien: '6 500 FCFA', reduction: '-30%' },
                        { emoji: '🌮🌮🥤', titre: 'Duo Tacos', desc: '2 tacos + boisson au choix', prix: '3 800 FCFA', prixAncien: '5 000 FCFA', reduction: '-24%' },
                        { emoji: '🍗🍟🥤', titre: 'Box Poulet', desc: '4 pièces poulet + frites + sauce', prix: '5 200 FCFA', prixAncien: '7 000 FCFA', reduction: '-26%' },
                    ]).map((offre, i) => (
                        <div key={offre.titre} style={{
                            background: i === 0
                                ? 'linear-gradient(135deg, #FF3B00, #FF6B00)'
                                : '#1a1a1a',
                            borderRadius: 16, padding: 24,
                            border: i !== 0 ? '1px solid #222' : 'none',
                            position: 'relative', overflow: 'hidden',
                        }}>
                            <div style={{
                                position: 'absolute', top: -20, right: -20,
                                width: 100, height: 100,
                                background: 'rgba(255,255,255,0.06)',
                                borderRadius: '50%',
                            }} />
                            <div style={{ fontSize: 40, marginBottom: 12 }}>{offre.emoji}</div>
                            <div style={{
                                display: 'inline-block',
                                background: '#FFB800', color: '#111',
                                fontSize: 11, fontWeight: 900,
                                padding: '2px 8px', borderRadius: 4,
                                marginBottom: 10, letterSpacing: 1,
                            }}>{offre.reduction}</div>
                            <h3 style={{ fontSize: 22, fontWeight: 900, color: 'white', textTransform: 'uppercase', margin: '0 0 4px' }}>{offre.titre}</h3>
                            <p style={{ fontSize: 13, color: i === 0 ? 'rgba(255,255,255,0.7)' : '#555', margin: '0 0 16px' }}>{offre.desc}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <span style={{ fontSize: 22, fontWeight: 900, color: i === 0 ? 'white' : '#FFB800' }}>{offre.prix}</span>
                                    <span style={{ fontSize: 12, color: i === 0 ? 'rgba(255,255,255,0.5)' : '#444', textDecoration: 'line-through', marginLeft: 8 }}>{offre.prixAncien}</span>
                                </div>
                                <button style={{
                                    background: i === 0 ? 'white' : '#FF3B00',
                                    color: i === 0 ? '#FF3B00' : 'white',
                                    border: 'none', borderRadius: 8,
                                    padding: '8px 16px', fontSize: 13, fontWeight: 900,
                                    cursor: 'pointer',
                                    fontFamily: "'Barlow Condensed', sans-serif",
                                }}>Commander</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── AVIS ── */}
            <section style={{ padding: '60px 48px', background: '#111' }}>
                <div style={{ textAlign: 'center', marginBottom: 40 }}>
                    <p style={{ color: '#FF3B00', fontSize: 13, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6 }}>— Ils nous font confiance</p>
                    <h2 style={{ fontSize: 44, fontWeight: 900, color: 'white', margin: 0, textTransform: 'uppercase' }}>
                        Avis <span style={{ color: '#FFB800' }}>Clients</span>
                    </h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                    {(data.avis || [
                        { nom: 'Kevin M.', note: 5, texte: 'Le meilleur burger de Yaoundé ! Livraison ultra rapide et toujours chaud.', emoji: '🤩' },
                        { nom: 'Sandra T.', note: 5, texte: 'Les tacos sont incroyables, généreuses et délicieux. Je commande chaque semaine !', emoji: '😍' },
                        { nom: 'Patrick N.', note: 4, texte: 'Super qualité, bon rapport qualité-prix. La box poulet est mon préféré.', emoji: '🔥' },
                    ]).map((avis) => (
                        <div key={avis.nom} style={{
                            background: '#1a1a1a', borderRadius: 14,
                            padding: 24, border: '1px solid #222',
                        }}>
                            <div style={{ fontSize: 32, marginBottom: 12 }}>{avis.emoji}</div>
                            <div style={{ color: '#FFB800', fontSize: 16, marginBottom: 10 }}>
                                {'★'.repeat(avis.note)}{'☆'.repeat(5 - avis.note)}
                            </div>
                            <p style={{ fontSize: 14, color: '#aaa', lineHeight: 1.6, marginBottom: 16 }}>"{avis.texte}"</p>
                            <div style={{ fontSize: 14, fontWeight: 900, color: 'white', textTransform: 'uppercase', letterSpacing: 1 }}>— {avis.nom}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}