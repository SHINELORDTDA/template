export default function Footer({ data }) {
    return (
        <footer style={{
            background: '#4a2c0a',
            fontFamily: "'Nunito', sans-serif",
            padding: '48px 0 0' // 🔥 réduit et propre
        }}>

            {/* CONTAINER CENTRÉ (IMPORTANT) */}
            <div style={{
                maxWidth: 1200,
                margin: '0 auto',
                padding: '0 32px', // 🔥 même marge que le reste du site
            }}>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
                    gap: 40,
                    paddingBottom: 40,
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                }}>

                    {/* Marque */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                            {data.logo ? (
                                <img src={data.logo} alt="logo" style={{ height: 36, objectFit: 'contain' }} />
                            ) : (
                                <div style={{
                                    width: 36, height: 36, background: '#5a9e1a',
                                    borderRadius: 8, display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                    fontSize: 18
                                }}>🌿</div>
                            )}
                            <span style={{
                                fontFamily: "'Merriweather', serif",
                                fontSize: 16,
                                color: '#7cc42a'
                            }}>{data.nomSite}</span>
                        </div>

                        <p style={{
                            color: 'rgba(255,255,255,0.5)',
                            fontSize: 13,
                            lineHeight: 1.7,
                            maxWidth: 240
                        }}>
                            {data.slogan}. Agriculture durable, produits frais livrés à votre porte.
                        </p>

                        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                            {['f', 'in', 'tw', 'ig'].map(s => (
                                <div key={s} style={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: 8,
                                    background: 'rgba(255,255,255,0.08)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'rgba(255,255,255,0.6)',
                                    fontSize: 12,
                                    cursor: 'pointer',
                                    fontWeight: 700,
                                    transition: 'background .2s',
                                }}
                                     onMouseEnter={e => e.currentTarget.style.background = '#5a9e1a'}
                                     onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                                >
                                    {s}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Liens */}
                    <div>
                        <h4 style={{ color: 'white', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
                            Liens rapides
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {['Accueil', 'Notre boutique', 'À propos', 'Projets', 'Blog', 'Contact'].map(link => (
                                <li key={link} style={{ marginBottom: 10 }}>
                                    <a href="#" style={{
                                        color: 'rgba(255,255,255,0.5)',
                                        fontSize: 13
                                    }}
                                       onMouseEnter={e => e.target.style.color = '#7cc42a'}
                                       onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Catégories */}
                    <div>
                        <h4 style={{ color: 'white', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
                            Catégories
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {data.categories.map(cat => (
                                <li key={cat.nom} style={{ marginBottom: 10 }}>
                                    <a href="#boutique" style={{
                                        color: 'rgba(255,255,255,0.5)',
                                        fontSize: 13,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                    }}>
                                        <span style={{ fontSize: 14 }}>{cat.icone}</span>
                                        {cat.nom}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ color: 'white', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
                            Contact
                        </h4>

                        {[
                            { icon: '📍', text: data.adresse },
                            { icon: '📞', text: data.telephone },
                            { icon: '✉️', text: data.email },
                            { icon: '🕐', text: data.horaires || 'Lun–Sam : 8h–18h' },
                        ].map(({ icon, text }) => (
                            <div key={text} style={{
                                display: 'flex',
                                gap: 10,
                                marginBottom: 12,
                                alignItems: 'flex-start'
                            }}>
                                <div style={{
                                    width: 28,
                                    height: 28,
                                    background: 'rgba(90,158,26,.2)',
                                    borderRadius: 6,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 13,
                                    flexShrink: 0,
                                    marginTop: 1,
                                }}>
                                    {icon}
                                </div>
                                <span style={{
                                    fontSize: 12,
                                    color: 'rgba(255,255,255,0.55)',
                                    lineHeight: 1.6
                                }}>
                                    {text}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BAS FOOTER */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 0'
                }}>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
                        © 2025 {data.nomSite} — Tous droits réservés
                    </span>

                    <div style={{ display: 'flex', gap: 20 }}>
                        {['Mentions légales', 'Confidentialité', 'CGV'].map(l => (
                            <a key={l} href="#" style={{
                                fontSize: 12,
                                color: 'rgba(255,255,255,0.3)'
                            }}>
                                {l}
                            </a>
                        ))}
                    </div>
                </div>

            </div>
        </footer>
    )
}