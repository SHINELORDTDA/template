export default function Hero({ data }) {
    return (
        <>
            {/* HERO */}
            <section style={{
                background: '#111',
                minHeight: 500,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                alignItems: 'center',
                padding: '0 48px',
                position: 'relative',
                overflow: 'hidden',
                fontFamily: "'Barlow Condensed', sans-serif",
            }}>
                {/* Fond décoratif */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,59,0,0.03) 0px, rgba(255,59,0,0.03) 1px, transparent 1px, transparent 40px)',
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', right: -100, top: -100,
                    width: 600, height: 600,
                    background: 'radial-gradient(circle, rgba(255,184,0,0.12) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                {/* Gauche */}
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: '#FF3B00', color: 'white',
                        padding: '4px 14px', borderRadius: 4,
                        fontSize: 12, fontWeight: 800,
                        letterSpacing: 2, textTransform: 'uppercase',
                        marginBottom: 20,
                    }}>
                        🔥 Offre du jour — -30%
                    </div>
                    <h1 style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: 72, lineHeight: 0.95,
                        color: 'white', margin: '0 0 8px',
                        fontWeight: 900, textTransform: 'uppercase',
                        letterSpacing: -1,
                    }}>
                        {data.heroTitre || <>VITE.<br /><span style={{ color: '#FFB800' }}>BON.</span><br />CHAUD.</>}
                    </h1>
                    <p style={{
                        color: 'rgba(255,255,255,0.55)',
                        fontSize: 15, lineHeight: 1.6,
                        maxWidth: 360, marginBottom: 32, marginTop: 16,
                    }}>
                        {data.heroDesc || 'Burgers, tacos, kebabs — livrés en 20 min chrono. Frais, copieux, explosifs de goût.'}
                    </p>

                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <button style={{
                            background: 'linear-gradient(135deg, #FF3B00, #FF6B00)',
                            color: 'white', border: 'none',
                            padding: '14px 32px', borderRadius: 8,
                            fontWeight: 800, fontSize: 16,
                            cursor: 'pointer', letterSpacing: 1,
                            textTransform: 'uppercase',
                            fontFamily: "'Barlow Condensed', sans-serif",
                            boxShadow: '0 8px 24px rgba(255,59,0,0.4)',
                        }}>
                            🍔 Commander maintenant
                        </button>
                        <button style={{
                            background: 'transparent',
                            color: '#FFB800', border: '2px solid #FFB800',
                            padding: '14px 28px', borderRadius: 8,
                            fontWeight: 800, fontSize: 16,
                            cursor: 'pointer', letterSpacing: 1,
                            textTransform: 'uppercase',
                            fontFamily: "'Barlow Condensed', sans-serif",
                        }}>
                            Voir le menu
                        </button>
                    </div>

                    {/* Stats */}
                    <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
                        {[
                            { val: '20min', label: 'Livraison' },
                            { val: '4.9★', label: 'Note moyenne' },
                            { val: '50+', label: 'Articles menu' },
                        ].map(s => (
                            <div key={s.label}>
                                <div style={{ fontSize: 24, fontWeight: 900, color: '#FFB800' }}>{s.val}</div>
                                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Droite — image */}
                <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{
                        width: 340, height: 340,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #FF3B00 0%, #FFB800 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 80px rgba(255,59,0,0.3), 0 0 0 20px rgba(255,59,0,0.06)',
                        overflow: 'hidden',
                    }}>
                        {data.heroImage ? (
                            <img src={data.heroImage} alt="plat" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <span style={{ fontSize: 120 }}>🍔</span>
                        )}
                    </div>

                    {/* Badge promo */}
                    <div style={{
                        position: 'absolute', top: 20, right: 0,
                        background: '#FFB800', borderRadius: 12,
                        padding: '10px 16px',
                        display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                        <span style={{ fontSize: 18 }}>⚡</span>
                        <div>
                            <p style={{ fontSize: 12, fontWeight: 900, color: '#111', margin: 0, textTransform: 'uppercase' }}>Livraison express</p>
                            <p style={{ fontSize: 11, color: '#333', margin: 0 }}>Gratuite dès 5 000 FCFA</p>
                        </div>
                    </div>

                    {/* Badge note */}
                    <div style={{
                        position: 'absolute', bottom: 30, left: -10,
                        background: '#1a1a1a', border: '1px solid #333',
                        borderRadius: 12, padding: '10px 16px',
                        display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                        <span style={{ fontSize: 22 }}>🏆</span>
                        <div>
                            <p style={{ fontSize: 12, fontWeight: 900, color: 'white', margin: 0 }}>Meilleur fast-food</p>
                            <p style={{ fontSize: 11, color: '#FFB800', margin: 0 }}>Yaoundé 2025</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* BANDE DÉFILANTE */}
            <div style={{
                background: '#FF3B00',
                overflow: 'hidden',
                padding: '10px 0',
                display: 'flex',
                gap: 40,
                whiteSpace: 'nowrap',
                fontFamily: "'Barlow Condensed', sans-serif",
            }}>
                {Array(8).fill(['🍔 Burgers', '🌮 Tacos', '🍟 Frites', '🥤 Boissons', '🌯 Wraps', '🍗 Poulet']).flat().map((item, i) => (
                    <span key={i} style={{
                        fontSize: 14, fontWeight: 800,
                        color: 'white', letterSpacing: 2,
                        textTransform: 'uppercase', flexShrink: 0,
                    }}>{item} •</span>
                ))}
            </div>
        </>
    )
}