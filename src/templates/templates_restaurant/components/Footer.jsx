export default function Footer({ data }) {
    return (
        <footer id="footer" style={{
            background: '#1A0A00',
            fontFamily: "'DM Sans', sans-serif",
            padding: '48px 48px 0'
        }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
                gap: 40,
                paddingBottom: 40,
                borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
                {/* Marque */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                        {data.logo ? (
                            <img src={data.logo} alt="logo" style={{ height: 40, borderRadius: '50%' }} />
                        ) : (
                            <div style={{
                                width: 40, height: 40, background: '#F5A623', borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: '#1A0A00'
                            }}>
                                {data.nomRestaurant?.charAt(0) || 'F'}
                            </div>
                        )}
                        <span style={{
                            color: 'white', fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700
                        }}>{data.nomRestaurant}</span>
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.7, maxWidth: 240 }}>
                        Des saveurs authentiques préparées avec passion. Votre bonheur gustatif, notre mission.
                    </p>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        {['f', 'in', 'tw', 'ig'].map(s => (
                            <div key={s} style={{
                                width: 34, height: 34, borderRadius: 8,
                                background: 'rgba(255,255,255,0.08)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'rgba(255,255,255,0.6)', fontSize: 13, cursor: 'pointer',
                                transition: 'background 0.2s', fontWeight: 600
                            }}
                                 onMouseEnter={e => e.currentTarget.style.background = data.couleurPrincipale || '#D42B2B'}
                                 onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                            >{s}</div>
                        ))}
                    </div>
                </div>

                {/* Liens rapides */}
                <div>
                    <h4 style={{ color: 'white', fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Liens rapides</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Accueil', 'Menu complet', 'À propos', 'Blog', 'Contact'].map(link => (
                            <li key={link} style={{ marginBottom: 10 }}>
                                <a href="#" style={{
                                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                                    fontSize: 13, transition: 'color 0.2s'
                                }}
                                   onMouseEnter={e => e.target.style.color = '#FFD166'}
                                   onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                                >{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h4 style={{ color: 'white', fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Services</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Livraison à domicile', 'À emporter', 'Réservation', 'Traiteur', 'Programme fidélité'].map(s => (
                            <li key={s} style={{ marginBottom: 10 }}>
                                <a href="#" style={{
                                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                                    fontSize: 13, transition: 'color 0.2s'
                                }}
                                   onMouseEnter={e => e.target.style.color = '#FFD166'}
                                   onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                                >{s}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 style={{ color: 'white', fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Contact</h4>
                    {[
                        { icon: '📍', text: data.adresse || '23 Rue de la Paix, Paris' },
                        { icon: '📞', text: data.telephone || '+33 1 23 45 67 89' },
                        { icon: '✉️', text: data.email || 'contact@restaurant.fr' },
                        { icon: '🕐', text: 'Lun–Dim : 11h–23h' },
                    ].map(({ icon, text }) => (
                        <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
                            <div style={{
                                width: 28, height: 28, background: 'rgba(245,166,35,0.15)',
                                borderRadius: 6, display: 'flex', alignItems: 'center',
                                justifyContent: 'center', fontSize: 13, flexShrink: 0, marginTop: 1
                            }}>{icon}</div>
                            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bas footer */}
            <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '20px 0'
            }}>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
          © 2025 {data.nomRestaurant} — Tous droits réservés
        </span>
                <div style={{ display: 'flex', gap: 20 }}>
                    {['Mentions légales', 'Confidentialité', 'CGV'].map(l => (
                        <a key={l} href="#" style={{
                            fontSize: 12, color: 'rgba(255,255,255,0.3)',
                            textDecoration: 'none', transition: 'color 0.2s'
                        }}
                           onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
                           onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}
                        >{l}</a>
                    ))}
                </div>
            </div>
        </footer>
    )
}