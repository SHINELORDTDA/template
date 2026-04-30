export default function Footer({ data }) {
    return (
        <footer style={{
            background: '#0a0a0a',
            fontFamily: "'Barlow Condensed', sans-serif",
            borderTop: '3px solid #FF3B00',
        }}>
            {/* CTA Livraison */}
            <div style={{
                background: 'linear-gradient(135deg, #FF3B00 0%, #FFB800 100%)',
                padding: '40px 48px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
                <div>
                    <h3 style={{ fontSize: 36, fontWeight: 900, color: 'white', margin: 0, textTransform: 'uppercase' }}>
                        Prêt à commander ? 🍔
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, margin: '6px 0 0' }}>
                        Livraison en 20 min • Ouvert 7j/7 jusqu'à 23h
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button style={{
                        background: 'white', color: '#FF3B00',
                        border: 'none', padding: '13px 28px',
                        borderRadius: 8, fontWeight: 900, fontSize: 16,
                        cursor: 'pointer', textTransform: 'uppercase',
                        fontFamily: "'Barlow Condensed', sans-serif",
                        letterSpacing: 1,
                    }}>Commander maintenant</button>
                    <button style={{
                        background: 'transparent', color: 'white',
                        border: '2px solid rgba(255,255,255,0.5)',
                        padding: '13px 28px', borderRadius: 8,
                        fontWeight: 900, fontSize: 16,
                        cursor: 'pointer', textTransform: 'uppercase',
                        fontFamily: "'Barlow Condensed', sans-serif",
                        letterSpacing: 1,
                    }}>Nous appeler</button>
                </div>
            </div>

            {/* Contenu footer */}
            <div style={{ padding: '48px 48px 24px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
                {/* Marque */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                        <div style={{
                            width: 40, height: 40,
                            background: 'linear-gradient(135deg, #FF3B00, #FFB800)',
                            borderRadius: 8, display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontSize: 20,
                            fontWeight: 900, color: 'white', transform: 'rotate(-5deg)',
                        }}>
                            {data.nomRestaurant?.charAt(0) || 'F'}
                        </div>
                        <span style={{ color: 'white', fontSize: 22, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                            {data.nomRestaurant || 'FastBurger'}<span style={{ color: '#FFB800' }}>.</span>
                        </span>
                    </div>
                    <p style={{ color: '#444', fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
                        {data.slogan || 'Vite. Bon. Chaud. Le fast-food qui ne fait pas de compromis sur le goût.'}
                    </p>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                            <div key={i} style={{
                                width: 36, height: 36, borderRadius: 8,
                                background: '#1a1a1a', border: '1px solid #222',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 16, cursor: 'pointer',
                            }}>{icon}</div>
                        ))}
                    </div>
                </div>

                {/* Menu */}
                <div>
                    <h4 style={{ color: '#FF3B00', fontSize: 13, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Menu</h4>
                    {['Burgers', 'Tacos', 'Wraps', 'Boissons', 'Desserts'].map(item => (
                        <a key={item} href="#" style={{
                            display: 'block', color: '#555', fontSize: 15,
                            textDecoration: 'none', marginBottom: 10,
                            fontWeight: 600, letterSpacing: 0.5,
                            transition: 'color .15s',
                        }}
                           onMouseEnter={e => e.target.style.color = '#FFB800'}
                           onMouseLeave={e => e.target.style.color = '#555'}
                        >{item}</a>
                    ))}
                </div>

                {/* Infos */}
                <div>
                    <h4 style={{ color: '#FF3B00', fontSize: 13, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Infos</h4>
                    {['À propos', 'Livraison', 'CGU', 'FAQ', 'Contact'].map(item => (
                        <a key={item} href="#" style={{
                            display: 'block', color: '#555', fontSize: 15,
                            textDecoration: 'none', marginBottom: 10,
                            fontWeight: 600, letterSpacing: 0.5,
                            transition: 'color .15s',
                        }}
                           onMouseEnter={e => e.target.style.color = '#FFB800'}
                           onMouseLeave={e => e.target.style.color = '#555'}
                        >{item}</a>
                    ))}
                </div>

                {/* Contact */}
                <div>
                    <h4 style={{ color: '#FF3B00', fontSize: 13, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Contact</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {[
                            { icon: '📍', text: data.adresse || 'Yaoundé, Nlongkak' },
                            { icon: '📞', text: data.telephone || '+237 699 000 000' },
                            { icon: '🕐', text: 'Lun–Dim : 10h – 23h' },
                        ].map(info => (
                            <div key={info.text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                <span style={{ fontSize: 16, flexShrink: 0 }}>{info.icon}</span>
                                <span style={{ color: '#555', fontSize: 14, lineHeight: 1.5 }}>{info.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bas */}
            <div style={{
                borderTop: '1px solid #1a1a1a',
                padding: '16px 48px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
                <span style={{ color: '#333', fontSize: 13 }}>
                    © 2026 {data.nomRestaurant || 'FastBurger'} — Tous droits réservés
                </span>
                <span style={{ color: '#FF3B00', fontSize: 13, fontWeight: 700 }}>
                    Propulsé par <span style={{ color: '#FFB800' }}>Duka360</span>
                </span>
            </div>
        </footer>
    )
}