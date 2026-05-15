import { useState } from "react"
import { FiMenu, FiX } from "react-icons/fi"

const NAV_LINKS = [
    { label: 'Home',         target: 'home' },
    { label: 'Shop By',      target: 'shop' },
    { label: 'Best Sellers', target: 'shop' },
    { label: 'About Us',     target: 'contact' },
    { label: 'FAQ',          target: 'contact' },
]

function scrollTo(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Header({ data }) {
    const d = data || {}
    const [open, setOpen] = useState(false)

    const handleClick = (target) => {
        setOpen(false)
        scrollTo(target)
    }

    const menu = NAV_LINKS.map(({ label, target }) => (
        <a
            key={label}
            href={`#${target}`}
            style={styles.link}
            onClick={e => { e.preventDefault(); handleClick(target) }}
        >
            {label}
        </a>
    ))

    return (
        <>
            <header style={styles.header}>
                <div style={styles.nav}>

                    {/* LOGO */}
                    <div style={styles.logo} onClick={() => scrollTo('home')}>
                        {d.nomBoutique || d.nomSite || 'LUXELLE'}
                    </div>

                    {/* MENU DESKTOP */}
                    <nav className="desktopMenu" style={styles.menu}>
                        {menu}
                    </nav>

                    {/* ICONS */}
                    <div style={styles.icons}>
                        <span style={styles.icon}>🔍</span>
                        <span style={styles.icon}>♡</span>
                        <span style={styles.icon}>👤</span>
                        <span style={styles.icon}>🛒</span>
                        <span className="burger" onClick={() => setOpen(true)} style={styles.burger}>
                            <FiMenu />
                        </span>
                    </div>

                </div>
            </header>

            {/* MOBILE DRAWER */}
            {open && (
                <div style={styles.overlay} onClick={() => setOpen(false)}>
                    <div style={styles.drawer} onClick={e => e.stopPropagation()}>
                        <div style={styles.drawerTop}>
                            <div style={styles.logo}>{d.nomBoutique || d.nomSite || 'LUXELLE'}</div>
                            <FiX onClick={() => setOpen(false)} style={{ cursor: "pointer", fontSize: 22 }} />
                        </div>
                        <nav style={styles.mobileMenu}>{menu}</nav>
                    </div>
                </div>
            )}

            <style>{`
                @media (max-width: 900px) {
                    .desktopMenu { display: none !important; }
                    .burger { display: block !important; }
                }
                @media (min-width: 901px) {
                    .burger { display: none !important; }
                }
            `}</style>
        </>
    )
}

const styles = {
    header: {
        background: 'white',
        borderBottom: '1px solid #eee',
        position: 'sticky',
        top: 0,
        zIndex: 100
    },
    nav: {
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12
    },
    logo: {
        fontSize: '26px',
        fontWeight: '900',
        letterSpacing: '2px',
        color: '#1a2e0d',
        cursor: 'pointer'
    },
    menu: { display: 'flex', gap: '26px', fontSize: '15px', fontWeight: '500' },
    link: { textDecoration: 'none', color: '#333' },
    icons: { display: 'flex', gap: '16px', fontSize: '20px', alignItems: 'center' },
    icon: { cursor: 'pointer' },
    burger: { fontSize: 22, cursor: 'pointer', display: 'none' },
    overlay: {
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 999,
        display: "flex",
        justifyContent: "flex-end"
    },
    drawer: {
        width: 260, background: "white",
        height: "100%", padding: 16,
        display: "flex", flexDirection: "column", gap: 20
    },
    drawerTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
    mobileMenu: { display: "flex", flexDirection: "column", gap: 18, fontSize: 16 }
}