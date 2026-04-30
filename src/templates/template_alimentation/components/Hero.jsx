export default function Hero({ data }) {
    return (
        <>
            {/* HERO */}
            <section id="accueil" style={{
                position: 'relative',
                height: 460,
                overflow: 'hidden',
                background: '#1a2e0a',
                fontFamily: "'Nunito', sans-serif",
            }}>

                {data.heroImage ? (
                    <img
                        src={data.heroImage}
                        alt="hero"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            opacity: 0.6,
                            display: 'block'
                        }}
                    />
                ) : (
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(135deg,#1a3a08 0%,#2d5a12 40%,#4a3000 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 120
                    }}>
                        🌾
                    </div>
                )}

                {/* CONTAINER PRO */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '100%',
                    maxWidth: 1200,
                    padding: '0 20px',
                    zIndex: 2,
                }}>

                    <div style={{ maxWidth: 520 }}>

                        <p style={{
                            color: '#f5c518',
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: 2,
                            textTransform: 'uppercase',
                            marginBottom: 10
                        }}>
                            🌱 Bienvenue sur {data.nomSite}
                        </p>

                        <h1 style={{
                            fontFamily: "'Merriweather', serif",
                            fontSize: 46,
                            color: 'white',
                            lineHeight: 1.15,
                            marginBottom: 14,
                            whiteSpace: 'pre-line'
                        }}>
                            {data.heroTitre || 'Agriculture &\nÉco Farming'}
                        </h1>

                        <p style={{
                            color: 'rgba(255,255,255,0.75)',
                            fontSize: 14,
                            lineHeight: 1.7,
                            marginBottom: 28
                        }}>
                            {data.heroDesc}
                        </p>

                        <div style={{ display: 'flex', gap: 12 }}>
                            <button style={{
                                background: 'white',
                                color: '#3d7010',
                                padding: '12px 26px',
                                borderRadius: 6,
                                fontWeight: 700,
                                fontSize: 14,
                                border: 'none',
                                cursor: 'pointer'
                            }}>
                                Découvrir plus
                            </button>

                            <button style={{
                                background: 'transparent',
                                color: 'white',
                                padding: '12px 26px',
                                borderRadius: 6,
                                fontWeight: 700,
                                fontSize: 14,
                                border: '2px solid rgba(255,255,255,0.5)',
                                cursor: 'pointer'
                            }}>
                                Notre boutique
                            </button>
                        </div>

                    </div>
                </div>

                {/* FLÈCHES */}
                <div style={{
                    position: 'absolute',
                    right: 40,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    zIndex: 2,
                }}>
                    {['←', '→'].map(a => (
                        <div key={a} style={{
                            width: 38,
                            height: 38,
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.2)',
                            border: '1px solid rgba(255,255,255,0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            cursor: 'pointer'
                        }}>
                            {a}
                        </div>
                    ))}
                </div>
            </section>

            {/* FEATURES */}
            <div style={{
                background: '#5a9e1a',
                display: 'grid',
                gridTemplateColumns: 'repeat(3,1fr)',
            }}>
                {[
                    { icon: '🚚', titre: 'Livraison gratuite', sub: 'Dès 25 000 FCFA' },
                    { icon: '🌿', titre: '100% Biologique', sub: 'Certifié durable' },
                    { icon: '🔄', titre: 'Retour facile', sub: 'Sous 7 jours' },
                ].map((f, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '18px 28px',
                        borderRight: i < 2 ? '1px solid rgba(255,255,255,0.2)' : 'none'
                    }}>
                        <div style={{
                            width: 42,
                            height: 42,
                            background: 'rgba(255,255,255,0.15)',
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {f.icon}
                        </div>

                        <div>
                            <p style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>{f.titre}</p>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>{f.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* CATEGORIES PRO */}
            <section style={{
                padding: '70px 0',
                background: 'white',
                fontFamily: "'Nunito', sans-serif"
            }}>
                <div style={{
                    maxWidth: 1200,
                    margin: '0 auto',
                    padding: '0 20px'
                }}>

                    <div style={{ textAlign: 'center', marginBottom: 40 }}>
                        <p style={{
                            color: '#5a9e1a',
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: 2,
                            textTransform: 'uppercase'
                        }}>
                            Nos catégories
                        </p>

                        <h2 style={{
                            fontFamily: "'Merriweather', serif",
                            fontSize: 34,
                            color: '#4a2c0a'
                        }}>
                            Parcourez notre sélection
                        </h2>
                    </div>

                    {/* GRID PRO */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                        gap: 18
                    }}>
                        {data.categories.map((cat, i) => (
                            <div key={cat.nom} style={{
                                background: i === 0 ? '#5a9e1a' : '#eef4e6',
                                borderRadius: 14,
                                padding: '22px 10px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: '.2s',
                                border: '1px solid rgba(0,0,0,0.05)'
                            }}>

                                <div style={{ fontSize: 30, marginBottom: 8 }}>
                                    {cat.icone}
                                </div>

                                <div style={{
                                    fontSize: 12,
                                    fontWeight: 700,
                                    color: i === 0 ? 'white' : '#4a2c0a'
                                }}>
                                    {cat.nom}
                                </div>

                                <div style={{
                                    fontSize: 11,
                                    color: i === 0 ? 'rgba(255,255,255,0.7)' : '#6b7280'
                                }}>
                                    {cat.count} produits
                                </div>

                                {/* 🔥 petite barre style pro */}
                                <div style={{
                                    marginTop: 10,
                                    height: 3,
                                    width: 28,
                                    borderRadius: 10,
                                    background: i === 0 ? 'white' : '#5a9e1a',
                                    marginLeft: 'auto',
                                    marginRight: 'auto',
                                    opacity: 0.7
                                }} />
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}