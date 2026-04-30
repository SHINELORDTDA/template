export default function Hero({ data }) {
    return (
        <section id="hero" style={{
            background: data.couleurPrincipale || '#D42B2B',
            minHeight: 480,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignItems: 'center',
            padding: '0 48px',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: "'DM Sans', sans-serif",
        }}>
            {/* cercles décoratifs */}
            <div style={{
                position: 'absolute', right: -80, top: -80,
                width: 520, height: 520, background: 'rgba(0,0,0,0.2)',
                borderRadius: '50%', pointerEvents: 'none'
            }} />
            <div style={{
                position: 'absolute', left: '30%', bottom: -120,
                width: 340, height: 340, background: 'rgba(255,255,255,0.06)',
                borderRadius: '50%', pointerEvents: 'none'
            }} />

            {/* Contenu gauche */}
            <div style={{ position: 'relative', zIndex: 2 }}>
                <p style={{ color: '#FFD166', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 }}>
                    🍕 Authentic Flavours Delicious Food
                </p>
                <h1 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 52, lineHeight: 1.1, color: 'white', margin: '0 0 18px'
                }}>
                    {data.slogan || 'Good Food For\nYour All Day\nGood Mood'}
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, lineHeight: 1.7, maxWidth: 380, marginBottom: 32 }}>
                    Lorem ipsum is simply dummy text of the printing and typesetting industry.
                </p>
                <div style={{ display: 'flex', gap: 14 }}>
                    <button style={{
                        background: 'white', color: data.couleurPrincipale || '#A81F1F',
                        padding: '13px 28px', borderRadius: 32, fontWeight: 600,
                        fontSize: 14, border: 'none', cursor: 'pointer',
                        fontFamily: "'DM Sans', sans-serif",
                    }}>
                        Explore More
                    </button>
                    <button style={{
                        background: '#F5A623', color: '#1A0A00',
                        padding: '13px 28px', borderRadius: 32, fontWeight: 600,
                        fontSize: 14, border: 'none', cursor: 'pointer',
                        fontFamily: "'DM Sans', sans-serif",
                    }}>
                        Book Now
                    </button>
                </div>

                {/* Avis clients */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 28 }}>
                    <div style={{ display: 'flex' }}>
                        {['AL', 'MR', 'JD', '+4'].map((av, i) => (
                            <div key={av} style={{
                                width: 32, height: 32, borderRadius: '50%',
                                border: `2px solid ${data.couleurPrincipale || '#D42B2B'}`,
                                background: '#F5A623',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 10, fontWeight: 600, color: '#1A0A00',
                                marginLeft: i === 0 ? 0 : -8
                            }}>{av}</div>
                        ))}
                    </div>
                    <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12 }}>
            <strong style={{ color: '#FFD166' }}>2 400+</strong> avis clients satisfaits
          </span>
                </div>
            </div>

            {/* Image droite */}
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{
                    width: 320, height: 320, borderRadius: '50%',
                    border: '12px solid rgba(255,255,255,0.15)',
                    overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.35)'
                }}>
                    {data.heroImage ? (
                        <img src={data.heroImage} alt="plat vedette" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <div style={{
                            width: '100%', height: '100%',
                            background: 'linear-gradient(135deg,#8B2E00,#CC4400)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80
                        }}>🍕</div>
                    )}
                </div>

                {/* Badge livraison */}
                <div style={{
                    position: 'absolute', top: 20, right: -10,
                    background: 'white', borderRadius: 12, padding: '10px 16px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    display: 'flex', alignItems: 'center', gap: 8
                }}>
                    <div style={{
                        width: 32, height: 32, background: data.couleurPrincipale || '#D42B2B',
                        borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16
                    }}>🚚</div>
                    <div>
                        <p style={{ fontSize: 12, fontWeight: 600, color: '#1A0A00', margin: 0 }}>Fast Delivery</p>
                        <p style={{ fontSize: 11, color: '#6B6B6B', margin: 0 }}>~30 min</p>
                    </div>
                </div>

                {/* Badge ingrédients */}
                <div style={{
                    position: 'absolute', bottom: 30, left: -10,
                    background: 'white', borderRadius: 12, padding: '10px 16px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    display: 'flex', alignItems: 'center', gap: 8
                }}>
                    <div style={{
                        width: 32, height: 32, background: data.couleurPrincipale || '#D42B2B',
                        borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16
                    }}>🌿</div>
                    <div>
                        <p style={{ fontSize: 12, fontWeight: 600, color: '#1A0A00', margin: 0 }}>Fresh Ingredients</p>
                        <p style={{ fontSize: 11, color: '#6B6B6B', margin: 0 }}>100% naturel</p>
                    </div>
                </div>
            </div>
        </section>
    )
}