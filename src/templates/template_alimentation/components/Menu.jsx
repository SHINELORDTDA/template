import { useState } from "react"
import {
    FaStar,
    FaRegStar,
    FaHeart,
    FaRegHeart
} from "react-icons/fa"

import {
    FiShoppingCart,
    FiX,
    FiMenu
} from "react-icons/fi"

import { GiPlantSeed } from "react-icons/gi"

export default function Menu({ data }) {

    const [favorites, setFavorites] = useState([])
    const [activeFilter, setActiveFilter] = useState('Tous')
    const [cart, setCart] = useState([])
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const toggleFav = (id) => {
        setFavorites(prev =>
            prev.includes(id)
                ? prev.filter(f => f !== id)
                : [...prev, id]
        )
    }

    const addToCart = (prod) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === prod.id)
            if (existing) {
                return prev.map(i =>
                    i.id === prod.id
                        ? { ...i, qty: i.qty + 1 }
                        : i
                )
            }
            return [...prev, { ...prod, qty: 1 }]
        })
    }

    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0)

    const totalPrice = cart.reduce((sum, i) => {
        const price = parseInt((i.prix || "0").replace(/\D/g, "")) || 0
        return sum + price * i.qty
    }, 0)

    const produits = data?.produits ?? []
    const categories = data?.categories ?? []

    const cats = categories.length > 0
        ? categories
        : [
            { nom: "Fruits" },
            { nom: "Légumes" },
            { nom: "Céréales" },
            { nom: "Bio" },
            { nom: "Élevage" },
            { nom: "Semences" }
        ]

    const renderStars = (note) => (
        <>
            {[...Array(5)].map((_, i) =>
                i < note
                    ? <FaStar key={i} />
                    : <FaRegStar key={i} />
            )}
        </>
    )

    const CatList = () => (
        <>
            <div
                style={{
                    ...styles.catItem,
                    color: "#5a9e1a",
                    fontWeight: 900,
                    fontSize: 16,
                    marginBottom: 8
                }}
                onClick={() => {
                    setActiveFilter('Tous')
                    setSidebarOpen(false)
                }}
            >
                ≡ Tous les produits
            </div>

            {cats.map((cat, i) => (
                <div
                    key={i}
                    onClick={() => {
                        setActiveFilter(cat.nom)
                        setSidebarOpen(false)
                    }}
                    style={{
                        ...styles.catItem,
                        background: activeFilter === cat.nom ? "#5a9e1a" : "transparent",
                        color: activeFilter === cat.nom ? "white" : "#333",
                    }}
                >
                    {cat.nom}
                </div>
            ))}
        </>
    )

    return (
        <div id="produits" style={styles.wrapper}>

            {/* MOBILE TOPBAR */}
            <div className="mobileTopbar">

                <button
                    style={styles.menuBtn}
                    onClick={() => setSidebarOpen(true)}
                >
                    <FiMenu size={20} />
                    <span>Catégories</span>
                </button>

                <button style={styles.cartWidget}>
                    <div style={styles.cartIcon}>
                        <FiShoppingCart size={20} />
                        {totalItems > 0 && (
                            <span style={styles.cartBadge}>{totalItems}</span>
                        )}
                    </div>
                    <div style={styles.cartInfo}>
                        <span style={styles.cartLabel}>Mon panier</span>
                        <span style={styles.cartTotal}>
                            {totalItems === 0 ? "Vide" : `${totalPrice.toLocaleString()} FCFA`}
                        </span>
                    </div>
                </button>

            </div>

            {/* DRAWER MOBILE */}
            {sidebarOpen && (
                <div style={styles.overlay} onClick={() => setSidebarOpen(false)}>
                    <aside style={styles.drawerSidebar} onClick={e => e.stopPropagation()}>
                        <button style={styles.closeBtn} onClick={() => setSidebarOpen(false)}>
                            <FiX size={20} />
                        </button>
                        <CatList />
                    </aside>
                </div>
            )}

            <div style={styles.container}>
                <div className="layout">

                    {/* SIDEBAR DESKTOP */}
                    <aside className="desktopSidebar" style={styles.sidebar}>
                        <CatList />
                    </aside>

                    {/* MAIN */}
                    <div className="main" style={styles.main}>

                        {/* HEADER */}
                        <div style={styles.header}>
                            <div style={styles.headerLeft}>
                                <h2 style={styles.headerTitle}>Nos produits</h2>
                                <div style={styles.headerUnderline} />
                            </div>

                            {/* PANIER DESKTOP */}
                            <button className="desktopCart" style={styles.cartWidget}>
                                <div style={styles.cartIcon}>
                                    <FiShoppingCart size={22} />
                                    {totalItems > 0 && (
                                        <span style={styles.cartBadge}>{totalItems}</span>
                                    )}
                                </div>
                                <div style={styles.cartInfo}>
                                    <span style={styles.cartLabel}>Mon panier</span>
                                    <span style={styles.cartTotal}>
                                        {totalItems === 0 ? "Vide" : `${totalPrice.toLocaleString()} FCFA`}
                                    </span>
                                </div>
                            </button>
                        </div>

                        {/* GRID */}
                        <div className="productsGrid">
                            {produits.map(prod => (
                                <div key={prod.id} style={styles.card}>

                                    {/* IMAGE */}
                                    <div style={styles.imageBox}>
                                        {prod.image ? (
                                            <img src={prod.image} style={styles.image} alt={prod.nom} />
                                        ) : (
                                            <div style={styles.noImage}>
                                                <GiPlantSeed />
                                            </div>
                                        )}
                                        <button onClick={() => toggleFav(prod.id)} style={styles.favBtn}>
                                            {favorites.includes(prod.id)
                                                ? <FaHeart color="red" />
                                                : <FaRegHeart />
                                            }
                                        </button>
                                    </div>

                                    {/* CONTENT */}
                                    <div style={styles.content}>
                                        <p style={styles.productName}>{prod.nom}</p>
                                        <div style={styles.stars}>{renderStars(prod.note)}</div>
                                        <div style={styles.bottom}>
                                            <span style={styles.price}>{prod.prix}</span>
                                            <button style={styles.addBtn} onClick={() => addToCart(prod)}>
                                                <FiShoppingCart size={13} />
                                                <span>Ajouter</span>
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </div>

            <style>{`

                html, body {
                    margin: 0;
                    padding: 0;
                    width: 100%;
                    overflow-x: hidden;
                    box-sizing: border-box;
                }

                *, *::before, *::after {
                    box-sizing: border-box;
                }

                .layout {
                    display: flex;
                    gap: 0;
                    align-items: flex-start;
                    width: 100%;
                }

                .desktopSidebar {
                    display: flex !important;
                    position: sticky;
                    top: 20px;
                    height: fit-content;
                }

                .mobileTopbar {
                    display: none;
                }

                .desktopCart {
                    display: flex !important;
                }

                .productsGrid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 16px;
                }

                /* TABLET */
                @media (max-width: 900px) {
                    .productsGrid {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 10px;
                    }
                }

                /* MOBILE */
                @media (max-width: 640px) {

                    #produits {
                        padding: 0 !important;
                    }

                    .layout {
                        padding: 0;
                        margin: 0;
                    }

                    .desktopSidebar {
                        display: none !important;
                    }

                    .desktopCart {
                        display: none !important;
                    }

                    .mobileTopbar {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        width: 100%;
                        padding: 8px 8px;
                        background: white;
                        border-bottom: 1px solid #eee;
                        position: sticky;
                        top: 0;
                        z-index: 100;
                    }

                    .main {
                        padding: 8px 6px !important;
                        margin: 0 !important;
                        width: 100% !important;
                    }

                    .productsGrid {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 5px;
                        padding: 0;
                        margin: 0;
                        width: 100%;
                    }
                }

            `}</style>

        </div>
    )
}

const styles = {

    wrapper: {
        background: "#f7f9f2",
        padding: "40px 0"
    },

    container: {
        width: "100%",
        padding: 0,
        margin: 0
    },
    sidebar: {
        width: 180,          // 🔥 avant 220
        minWidth: 180,
        background: "white",
        borderRight: "1px solid #eee",
        padding: "10px 0",   // 🔥 réduit
        position: "sticky",
        top: 0,
        overflowY: "auto",
        height: "30vh",
        display: "flex",
        flexDirection: "column"
    },

    overlay: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 200,
        display: "flex"
    },

    drawerSidebar: {
        width: 260,
        background: "white",
        padding: "20px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        overflowY: "auto"
    },

    closeBtn: {
        alignSelf: "flex-end",
        background: "none",
        border: "none",
        cursor: "pointer",
        marginBottom: 12,
        color: "#333"
    },

    catItem: {
        padding: "10px 16px",
        fontSize: 13,
        cursor: "pointer",
        borderRadius: 8,
        transition: "0.2s"
    },

    main: {
        flex: 1,
        minWidth: 0,
        padding: "0 20px"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginBottom: 28,
        paddingBottom: 16,
        borderBottom: "1px solid #e8ede0"
    },

    headerLeft: {
        display: "flex",
        flexDirection: "column",
        gap: 4
    },

    headerTitle: {
        fontSize: 30,
        fontWeight: 800,
        color: "#1a2e0d",
        margin: 0,
        lineHeight: 1.1
    },

    headerUnderline: {
        width: 48,
        height: 3,
        background: "#5a9e1a",
        borderRadius: 2,
        marginTop: 4
    },

    menuBtn: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "#f0f7e8",
        border: "1px solid #c8e6a0",
        borderRadius: 8,
        padding: "8px 14px",
        fontSize: 13,
        fontWeight: 600,
        color: "#3d7a0a",
        cursor: "pointer"
    },

    cartWidget: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "#5a9e1a",
        border: "none",
        borderRadius: 12,
        padding: "10px 18px",
        cursor: "pointer",
        boxShadow: "0 4px 14px rgba(90,158,26,0.35)"
    },

    cartIcon: {
        position: "relative",
        color: "white"
    },

    cartBadge: {
        position: "absolute",
        top: -8,
        right: -10,
        background: "#ff4444",
        color: "white",
        fontSize: 10,
        fontWeight: 700,
        borderRadius: "50%",
        width: 18,
        height: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "2px solid #5a9e1a"
    },

    cartInfo: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 1
    },

    cartLabel: {
        fontSize: 11,
        color: "rgba(255,255,255,0.8)",
        fontWeight: 500
    },

    cartTotal: {
        fontSize: 14,
        color: "white",
        fontWeight: 700
    },

    card: {
        background: "white",
        borderRadius: 10,
        border: "1px solid #eee",
        overflow: "hidden",
        transition: "0.3s",
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    },

    imageBox: {
        height: 140,
        position: "relative",
        overflow: "hidden"
    },

    image: {
        width: "100%",
        height: "100%",
        objectFit: "cover"
    },

    noImage: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        fontSize: 30,
        color: "#5a9e1a"
    },

    favBtn: {
        position: "absolute",
        top: 6,
        right: 6,
        background: "white",
        border: "none",
        borderRadius: "50%",
        width: 30,
        height: 30,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },

    content: {
        padding: 8,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        flex: 1,
        minWidth: 0
    },

    productName: {
        fontWeight: 600,
        fontSize: 12,
        color: "#222",
        lineHeight: 1.4,
        margin: 0,
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        textOverflow: "ellipsis",
        wordBreak: "break-word",
        minHeight: 34
    },

    stars: {
        fontSize: 10,
        color: "#f5a623",
        display: "flex",
        gap: 1
    },

    bottom: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 6,
        marginTop: "auto"
    },

    price: {
        fontWeight: 700,
        fontSize: 12,
        color: "#1a2e0d"
    },

    addBtn: {
        display: "flex",
        alignItems: "center",
        gap: 4,
        background: "#5a9e1a",
        border: "none",
        color: "white",
        borderRadius: 6,
        padding: "4px 7px",
        fontSize: 10,
        fontWeight: 600,
        cursor: "pointer",
        flexShrink: 0,
        whiteSpace: "nowrap"
    }
}