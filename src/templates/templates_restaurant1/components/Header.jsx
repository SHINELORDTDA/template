import { useState } from 'react'

export default function Header({ data }) {
    const [cartCount] = useState(3)

    return (
        <header style={{
            background: '#111',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 40px',
            height: 64,
            position: 'sticky',
            top: 0,
            zIndex: 100,
            fontFamily: "'Barlow Condensed', sans-serif",
            borderBottom: '3px solid #FF3B00',
        }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                    width: 40, height: 40,
                    background: 'linear-gradient(135deg, #FF3B00, #FFB800)',
                    borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, fontWeight: 900, color: 'white',
                    transform: 'rotate(-5deg)',
                    boxShadow: '0 4px 12px rgba(255,59,0,0.5)',
                }}>
                    {data.nomRestaurant?.charAt(0) || 'F'}
                </div>
                <span style={{
                    color: 'white',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 22, fontWeight: 800,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                }}>
                    {data.nomRestaurant || 'FastBurger'}
                    <span style={{ color: '#FFB800' }}>.</span>
                </span>
            </div>

            {/* Nav */}
            <nav style={{ display: 'flex', gap: 28 }}>
                {['Menu', 'Offres', 'Livraison', 'Contact'].map(link => (
                    <a key={link} href={`#${link.toLowerCase()}`} style={{
                        color: 'rgba(255,255,255,0.7)',
                        textDecoration: 'none',
                        fontSize: 15, fontWeight: 600,
                        letterSpacing: 1,
                        textTransform: 'uppercase',
                        transition: 'color 0.2s',
                    }}
                       onMouseEnter={e => e.target.style.color = '#FFB800'}
                       onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
                    >
                        {link}
                    </a>
                ))}
            </nav>

            {/* Cart */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                    position: 'relative',
                    width: 40, height: 40,
                    background: '#FF3B00',
                    borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', fontSize: 18,
                }}>
                    🛒
                    <div style={{
                        position: 'absolute', top: -6, right: -6,
                        background: '#FFB800', color: '#111',
                        width: 18, height: 18, borderRadius: '50%',
                        fontSize: 10, fontWeight: 900,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{cartCount}</div>
                </div>
                <button style={{
                    background: 'linear-gradient(135deg, #FF3B00, #FFB800)',
                    color: 'white', border: 'none',
                    padding: '8px 20px', borderRadius: 8,
                    fontWeight: 800, fontSize: 13,
                    cursor: 'pointer', letterSpacing: 1,
                    textTransform: 'uppercase',
                    fontFamily: "'Barlow Condensed', sans-serif",
                }}>
                    Commander
                </button>
            </div>
        </header>
    )
}