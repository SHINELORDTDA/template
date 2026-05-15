import { useEffect, useState } from "react"
import { FaTruck } from "react-icons/fa"
import { GiPlantSeed } from "react-icons/gi"
import { MdOutlineLoop } from "react-icons/md"

export default function Hero({ data = {} }) {

    const [isTablet, setIsTablet] = useState(false)

    useEffect(() => {
        const check = () => setIsTablet(window.innerWidth <= 768)
        check()
        window.addEventListener("resize", check)
        return () => window.removeEventListener("resize", check)
    }, [])

    const CONTAINER = {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 16px",
        width: "100%",
        boxSizing: "border-box",
    }

    return (
        <div>

            {/* ── HERO ── */}
            <div style={s.hero}>
                <img
                    src={data.heroImage || "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=1400&q=80"}
                    alt="hero"
                    style={s.img}
                />
                <div style={s.overlay} />

                <div style={s.contentWrap}>
                    <div style={{ ...CONTAINER, position: "relative" }}>
                        <div style={s.content}>
                            <div style={s.badge}>
                                🌿 Bienvenue sur Gren Market
                            </div>
                            <h1 style={s.title}>
                                Produits Frais &amp;<br />Éco Farming
                            </h1>
                            <p style={s.desc}>
                                Des produits locaux, frais et biologiques livrés directement chez vous.
                            </p>
                            <div style={s.btns}>
                                <button style={s.btnW}>Découvrir plus</button>
                                <button style={s.btnO}>Notre boutique</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Flèches */}
                <div style={s.arrows}>
                    <button style={s.arrow}>‹</button>
                    <button style={s.arrow}>›</button>
                </div>
            </div>

            {/* ── BARRE VERTE ── */}
            <div style={s.bar}>
                <div style={{ ...CONTAINER, display: "flex" }}>
                    {[
                        { icon: <FaTruck size={20} color="#fff" />,       titre: "Livraison gratuite", sub: "Dès 25 000 FCFA" },
                        { icon: <GiPlantSeed size={20} color="#fff" />,   titre: "100% Biologique",    sub: "Certifié durable" },
                        { icon: <MdOutlineLoop size={20} color="#fff" />, titre: "Retour facile",      sub: "Sous 7 jours"     },
                    ].map((item, i, arr) => (
                        <div
                            key={i}
                            style={{
                                ...s.barItem,
                                borderRight: i < arr.length - 1
                                    ? "1px solid rgba(255,255,255,0.3)"
                                    : "none",
                            }}
                        >
                            {!isTablet && (
                                <div style={s.barIcon}>{item.icon}</div>
                            )}
                            <div>
                                <p style={s.barLabel}>{item.titre}</p>
                                <p style={s.barSub}>{item.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

const s = {

    hero: {
        position: "relative",
        width: "100%",
        height: "clamp(300px, 45vw, 500px)",
        overflow: "hidden",
    },
    img: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center",
        display: "block",
    },
    overlay: {
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to right, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.30) 45%, rgba(0,0,0,0.0) 75%)",
    },

    contentWrap: {
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
    },

    content: {
        color: "#fff",
        maxWidth: 460,
    },

    badge: {
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "2.5px",
        textTransform: "uppercase",
        color: "#c8e05a",
        marginBottom: 12,
    },
    title: {
        fontSize: "clamp(26px, 3.2vw, 48px)",
        fontWeight: 700,
        lineHeight: 1.1,
        margin: "0 0 12px",
        fontFamily: "Georgia, serif",
    },
    desc: {
        fontSize: "clamp(12px, 1.1vw, 14px)",
        lineHeight: 1.6,
        color: "rgba(255,255,255,0.88)",
        margin: "0 0 24px",
    },
    btns: {
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
    },
    btnW: {
        background: "#fff",
        color: "#1a1a1a",
        border: "none",
        borderRadius: 4,
        padding: "11px 24px",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
    },
    btnO: {
        background: "transparent",
        color: "#fff",
        border: "2px solid #fff",
        borderRadius: 4,
        padding: "11px 24px",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
    },

    arrows: {
        position: "absolute",
        right: 16,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
    },
    arrow: {
        width: 36,
        height: 36,
        background: "rgba(255,255,255,0.18)",
        border: "1px solid rgba(255,255,255,0.4)",
        borderRadius: "50%",
        color: "#fff",
        fontSize: 20,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    bar: {
        background: "#6ab023",
    },
    barItem: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        flex: 1,
        padding: "18px 0",
        paddingRight: 32,
    },
    barIcon: {
        flexShrink: 0,
        width: 42,
        height: 42,
        background: "rgba(255,255,255,0.18)",
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 20,
    },
    barLabel: {
        fontSize: 14,
        fontWeight: 700,
        color: "#fff",
        margin: "0 0 2px",
    },
    barSub: {
        fontSize: 12,
        color: "rgba(255,255,255,0.85)",
        margin: 0,
    },
}