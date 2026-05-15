import { useState } from "react"
import {
    FiSearch,
    FiHeart,
    FiShoppingCart,
    FiMenu,
    FiX
} from "react-icons/fi"

const MAX_WIDTH = '1160px'

export default function Header({ data = {} }) {

    const [menuOpen, setMenuOpen] = useState(false)

    const primary = data.couleurPrincipale || '#A81F1F'

    const actions = [
        { icon: <FiSearch />, label: "Recherche" },
        { icon: <FiHeart />, label: "Favoris" },
        { icon: <FiShoppingCart />, label: "Panier" },
    ]

    const links = [
        { label: 'Accueil', href: '#accueil' },
        { label: 'Menu', href: '#produits' },
        { label: 'À propos', href: '#apropos' },
        { label: 'Contact', href: '#contact' },
    ]

    return (
        <>
            <header style={{
                backgroundColor: primary,
                position: 'sticky',
                top: 0,
                zIndex: 999,
                width: '100%',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
            }}>

                <div style={{
                    maxWidth: MAX_WIDTH,
                    margin: '0 auto',
                    padding: '0 18px',
                    height: 72,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: "'DM Sans', sans-serif",
                }}>

                    {/* LEFT */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        minWidth: 0,
                        flex: 1,
                    }}>

                        {data.logo ? (
                            <img
                                src={data.logo}
                                alt="logo"
                                style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    flexShrink: 0,
                                }}
                            />
                        ) : (
                            <div style={{
                                width: 44,
                                height: 44,
                                borderRadius: '50%',
                                background: '#FFD166',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#1A0A00',
                                fontWeight: 700,
                                fontSize: 18,
                                fontFamily: "'Playfair Display', serif",
                                flexShrink: 0,
                            }}>
                                {data.nomRestaurant?.charAt(0) || 'F'}
                            </div>
                        )}

                        <span className="restaurantName">
                            {data.nomRestaurant || 'FoodStore'}
                        </span>

                    </div>

                    {/* DESKTOP NAV */}
                    <nav className="desktopNav">

                        {links.map((link) => (

                            <a
                                key={link.label}
                                href={link.href}
                                style={{
                                    color: 'rgba(255,255,255,0.88)',
                                    textDecoration: 'none',
                                    fontSize: 15,
                                    fontWeight: 500,
                                    transition: '0.2s',
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = '#FFD166'
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = 'rgba(255,255,255,0.88)'
                                }}
                            >
                                {link.label}
                            </a>

                        ))}

                    </nav>

                    {/* RIGHT */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                    }}>

                        {/* ICONS */}
                        <div className="desktopActions">

                            {actions.map((a, i) => (

                                <div
                                    key={i}
                                    title={a.label}
                                    style={{
                                        width: 38,
                                        height: 38,
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.12)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff',
                                        cursor: 'pointer',
                                        fontSize: 18,
                                        transition: '0.2s',
                                        flexShrink: 0,
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background =
                                            'rgba(255,255,255,0.24)'
                                        e.currentTarget.style.transform =
                                            'scale(1.06)'
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background =
                                            'rgba(255,255,255,0.12)'
                                        e.currentTarget.style.transform =
                                            'scale(1)'
                                    }}
                                >
                                    {a.icon}
                                </div>

                            ))}

                        </div>

                        {/* BURGER */}
                        <button
                            className="burgerBtn"
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 12,
                                border: 'none',
                                background: 'rgba(255,255,255,0.12)',
                                color: '#fff',
                                display: 'none',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                fontSize: 22,
                                transition: '0.2s',
                                flexShrink: 0,
                            }}
                        >
                            {menuOpen ? <FiX /> : <FiMenu />}
                        </button>

                    </div>

                </div>

                {/* MOBILE MENU */}
                <div className={`mobileMenu ${menuOpen ? 'showMenu' : ''}`}>

                    <div className="mobileLinks">

                        {links.map((link) => (

                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </a>

                        ))}

                    </div>

                </div>

            </header>

            {/* CSS */}
            <style>{`

                *{
                    box-sizing:border-box;
                }

                html{
                    scroll-behavior:smooth;
                }

                .restaurantName{
                    color:#fff;
                    font-size:20px;
                    font-weight:700;
                    font-family:'Playfair Display', serif;
                    white-space:nowrap;
                    overflow:hidden;
                    text-overflow:ellipsis;
                    max-width:180px;
                }

                .desktopNav{
                    display:flex;
                    align-items:center;
                    gap:34px;
                }

                .desktopActions{
                    display:flex;
                    align-items:center;
                    gap:10px;
                }

                .mobileMenu{
                    max-height:0;
                    overflow:hidden;
                    background:${primary};
                    transition:0.35s ease;
                }

                .showMenu{
                    max-height:400px;
                    padding-bottom:18px;
                }

                .mobileLinks{
                    display:flex;
                    flex-direction:column;
                    padding:10px 20px;
                }

                .mobileLinks a{
                    color:white;
                    text-decoration:none;
                    padding:16px 0;
                    border-bottom:1px solid rgba(255,255,255,0.08);
                    font-size:15px;
                    font-weight:500;
                }

                .mobileLinks a:last-child{
                    border-bottom:none;
                }

                /* TABLET */
                @media (max-width: 900px){

                    .desktopNav{
                        display:none;
                    }

                    .burgerBtn{
                        display:flex !important;
                    }

                    .desktopActions{
                        display:flex;
                        align-items:center;
                        gap:8px;
                    }

                    .desktopActions div{
                        width:34px !important;
                        height:34px !important;
                        font-size:16px !important;
                    }

                }

                /* MOBILE */
                @media (max-width: 520px){

                    header{
                        width:100%;
                    }

                    .restaurantName{
                        font-size:15px !important;
                        max-width:90px !important;
                    }

                    .desktopActions{
                        gap:6px;
                    }

                    .desktopActions div{
                        width:30px !important;
                        height:30px !important;
                        font-size:14px !important;
                    }

                    .burgerBtn{
                        width:36px !important;
                        height:36px !important;
                        font-size:18px !important;
                        border-radius:10px !important;
                    }

                }

                /* VERY SMALL */
                @media (max-width: 390px){

                    .restaurantName{
                        max-width:70px !important;
                    }

                    .desktopActions{
                        gap:4px;
                    }

                    .desktopActions div{
                        width:28px !important;
                        height:28px !important;
                    }

                }

                /* DESKTOP */
                @media (min-width: 901px){

                    .mobileMenu{
                        display:none;
                    }

                }

            `}</style>
        </>
    )
}