import { useState } from "react"

// ─── ICONES ─────────────────────────────
const IconSearch = ({ size = 22, color = "currentColor" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} style={{ width: size, height: size }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
)

const IconCart = ({ size = 22, color = "currentColor" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} style={{ width: size, height: size }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
)

const IconUser = ({ size = 22 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: size, height: size }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0" />
    </svg>
)

// ─── BURGER SVG PROPRE ─────────────────────────────
const IconBurger = ({ size = 22, color = "#222" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" style={{ width: size, height: size }}>
        <line x1="3" y1="6"  x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
)

// ─── HEADER ─────────────────────────────
export default function Header({ data = {} }) {

    const [open, setOpen] = useState(false)

    const {
        nomSite = "E-Market",
        couleurPrincipale = "#5a9e1a",
        logo
    } = data

    const scrollToSection = (id) => {
        const section = document.getElementById(id)
        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" })
            setOpen(false)
        }
    }

    const links = [
        { label: "Accueil", id: "accueil" },
        { label: "Produits", id: "produits" },
        { label: "À propos", id: "apropos" },
        { label: "Contact", id: "contact" }
    ]

    return (
        <header style={styles.header}>

            <div style={styles.mainBar}>

                <div style={styles.containerMain}>

                    {/* LOGO */}
                    <div style={styles.logo} onClick={() => scrollToSection("accueil")}>
                        {logo ? (
                            <img src={logo} alt={nomSite} style={styles.logoImg} />
                        ) : (
                            <span style={styles.logoText}>{nomSite}</span>
                        )}
                    </div>

                    {/* NAV DESKTOP */}
                    <nav className="desktopNav" style={styles.nav}>
                        {links.map((l, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToSection(l.id)}
                                style={{
                                    ...styles.link,
                                    color: i === 0 ? couleurPrincipale : "#222",
                                    borderBottom: i === 0 ? `2px solid ${couleurPrincipale}` : "2px solid transparent"
                                }}
                            >
                                {l.label}
                            </button>
                        ))}
                    </nav>

                    {/* RIGHT */}
                    <div style={styles.right}>

                        {/* SEARCH */}
                        <div className="searchBar" style={styles.search}>
                            <IconSearch size={16} />
                            <input placeholder="Rechercher..." style={styles.input} />
                        </div>

                        {/* CART */}
                        <div style={styles.cart}>
                            <IconCart />
                            <span style={styles.badge}>3</span>
                        </div>

                        {/* USER */}
                        <div style={styles.user}>
                            <IconUser />
                        </div>

                        {/* BURGER */}
                        <button
                            className="burger"
                            style={styles.burger}
                            onClick={() => setOpen(!open)}
                            aria-label="Menu"
                        >
                            <IconBurger size={24} />
                        </button>

                    </div>

                </div>

                {/* MOBILE MENU */}
                {open && (
                    <div style={styles.mobileMenu}>
                        {links.map((l, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToSection(l.id)}
                                style={styles.mobileItem}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>
                )}

            </div>

            {/* RESPONSIVE */}
            <style>{`
                html { scroll-behavior: smooth; }

                @media (max-width: 900px) {
                    .desktopNav { display: none !important; }
                    .searchBar  { display: none !important; }
                    .burger     { display: flex !important; }
                }
            `}</style>

        </header>
    )
}

// ─── STYLES ─────────────────────────────
const styles = {

    header: {
        fontFamily: "'Nunito', sans-serif",
        width: "100%",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "white"
    },

    mainBar: {
        background: "white",
        borderBottom: "1px solid #eee"
    },

    containerMain: {
        maxWidth: 1250,
        margin: "0 auto",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20
    },

    logo: {
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        cursor: "pointer"
    },

    logoImg: {
        height: 42,
        objectFit: "contain"
    },

    logoText: {
        fontWeight: 800,
        fontSize: 22,
        whiteSpace: "nowrap",
        color: "#1f2937"
    },

    nav: {
        display: "flex",
        alignItems: "center",
        gap: 24,
        flex: 1,
        justifyContent: "center"
    },

    link: {
        fontSize: 15,
        fontWeight: 700,
        cursor: "pointer",
        paddingBottom: 6,
        background: "transparent",
        border: "none",
        transition: "0.2s",
        fontFamily: "'Nunito', sans-serif"
    },

    right: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        flexShrink: 0
    },

    search: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "#f3f4f6",
        padding: "8px 12px",
        borderRadius: 12
    },

    input: {
        border: "none",
        outline: "none",
        background: "transparent",
        width: 140,
        fontSize: 14
    },

    cart: {
        position: "relative",
        cursor: "pointer"
    },

    badge: {
        position: "absolute",
        top: -6,
        right: -6,
        background: "#5a9e1a",
        color: "white",
        width: 17,
        height: 17,
        fontSize: 10,
        fontWeight: 700,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    user: {
        cursor: "pointer"
    },

    burger: {
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: 4,
        borderRadius: 6
    },

    mobileMenu: {
        display: "flex",
        flexDirection: "column",
        borderTop: "1px solid #eee",
        background: "white"
    },

    mobileItem: {
        padding: 16,
        borderBottom: "1px solid #f1f1f1",
        fontSize: 15,
        fontWeight: 600,
        color: "#222",
        background: "white",
        border: "none",
        textAlign: "left",
        cursor: "pointer",
        fontFamily: "'Nunito', sans-serif"
    }
}