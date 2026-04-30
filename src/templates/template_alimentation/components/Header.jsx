import {
    FaSearch,
    FaShoppingCart,
    FaUser,
    FaGlobe
} from "react-icons/fa"

export default function Header({ data }) {
    return (
        <header style={{ fontFamily: "'Nunito', sans-serif" }}>

            {/* TOP BAR */}
            <div style={{ background: '#f8f8f8', borderBottom: '1px solid #eee' }}>
                <div className="container flex space-between" style={{ padding: '8px 0' }}>
                    <div className="flex" style={{ gap: 6, fontSize: 12, color: '#6b7280' }}>
                        🌍 Français
                    </div>

                    <div className="flex" style={{ gap: 20, fontSize: 12 }}>
                        <span>Connexion</span>
                        <span>Inscription</span>
                    </div>
                </div>
            </div>

            {/* MAIN HEADER */}
            <div style={{ background: 'white', borderBottom: '1px solid #eee' }}>
                <div className="container flex space-between" style={{ padding: '16px 0' }}>

                    {/* LOGO */}
                    <div style={{ fontWeight: 800, fontSize: 20 }}>
                        🛒 {data.nomSite || "E-Market"}
                    </div>

                    {/* MENU */}
                    <nav>
                        <ul>
                            {['Accueil', 'Produits', 'Catégories', 'À propos', 'Contact'].map(link => (
                                <li key={link}
                                    style={{
                                        cursor: 'pointer',
                                        fontSize: 14,
                                        fontWeight: 600,
                                        whiteSpace: 'nowrap' // 🔥 empêche retour ligne
                                    }}
                                >
                                    {link}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* ACTIONS */}
                    <div className="flex" style={{ gap: 14 }}>

                        {/* SEARCH */}
                        <div className="flex" style={{
                            background: '#f3f4f6',
                            borderRadius: 10,
                            padding: '8px 12px',
                            width: 220
                        }}>
                            <input
                                placeholder="Rechercher..."
                                style={{
                                    border: 'none',
                                    outline: 'none',
                                    flex: 1,
                                    background: 'transparent'
                                }}
                            />
                            🔍
                        </div>

                        🛒 👤

                    </div>

                </div>
            </div>
        </header>
    )
}