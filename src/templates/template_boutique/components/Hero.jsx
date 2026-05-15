export default function Hero({ data = {} }) {
    const {
        couleurPrincipale = '#FF3B00',
        heroImage,
        heroTitre = 'New Season\nCollection',
        slogan = 'Des vêtements tendance livrés directement chez vous.',
    } = data

    return (
        <section id="home" style={styles.section}>

            <div style={styles.container} className="hero">

                {/* TEXT */}
                <div style={styles.text}>
                    <h1 style={styles.title}>{heroTitre}</h1>
                    <p style={styles.desc}>{slogan}</p>

                    <button style={{ ...styles.btn, background: couleurPrincipale }}>
                        Shop Now
                    </button>
                </div>

                {/* IMAGE */}
                {heroImage && (
                    <div style={styles.imageBox}>
                        <img src={heroImage} style={styles.image} alt="hero" />
                    </div>
                )}

            </div>

            <style>{`
                @media (max-width: 768px) {
                    .hero {
                        flex-direction: column !important;
                        padding: 40px 16px !important;
                    }
                    h1 { font-size: 34px !important; }
                    img { height: 300px !important; }
                }
            `}</style>

        </section>
    )
}

const styles = {
    section: {
        background: "#faf6f2"
    },
    container: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "70px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 40
    },
    text: { flex: 1 },
    title: {
        fontSize: 52,
        fontWeight: 900,
        color: "#1a0a00",
        lineHeight: 1.1,
        marginBottom: 16
    },
    desc: {
        fontSize: 15,
        color: "#6b5a50",
        marginBottom: 24
    },
    btn: {
        border: "none",
        color: "white",
        padding: "12px 24px",
        borderRadius: 8,
        cursor: "pointer",
        fontWeight: 700
    },
    imageBox: {
        flex: 1,
        borderRadius: 24,
        overflow: "hidden"
    },
    image: {
        width: "100%",
        height: 480,
        objectFit: "cover"
    }
}