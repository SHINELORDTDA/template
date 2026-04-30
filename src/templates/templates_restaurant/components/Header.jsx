import { useState } from "react"

export default function Header({ data }) {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header style={{
            backgroundColor: data.couleurPrincipale || '#A81F1F',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 48px',
            height: 68,
            position: 'sticky',
            top: 0,
            zIndex: 100,
            fontFamily: "'DM Sans', sans-serif",
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {data.logo ? (
                    <img src={data.logo} alt="logo" style={{ height: 44, borderRadius: '50%' }} />
                ) : (
                    <div style={{
                        width: 44, height: 44, background: '#F5A623', borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#1A0A00'
                    }}>
                        {data.nomRestaurant?.charAt(0) || 'F'}
                    </div>
                )}
                <span style={{
                    color: 'white', fontFamily: "'Playfair Display', serif",
                    fontSize: 18, fontWeight: 700, letterSpacing: 0.5
                }}>
          {data.nomRestaurant}
        </span>
            </div>

            <nav style={{ display: 'flex', gap: 32 }}>
                {['Accueil', 'Menu', 'À propos', 'Blog', 'Contact'].map(link => (
                    <a key={link} href={`#${link.toLowerCase()}`} style={{
                        color: 'rgba(255,255,255,0.85)', textDecoration: 'none',
                        fontSize: 14, fontWeight: 400, letterSpacing: 0.3, transition: 'color 0.2s'
                    }}
                       onMouseEnter={e => e.target.style.color = '#FFD166'}
                       onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.85)'}
                    >
                        {link}
                    </a>
                ))}
            </nav>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {['🔍', '♡', '🛒'].map((icon, i) => (
                    <div key={i} style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: 'rgba(255,255,255,0.12)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', fontSize: 15, transition: 'background 0.2s'
                    }}
                         onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                         onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                    >
                        {icon}
                    </div>
                ))}
            </div>
        </header>
    )
}