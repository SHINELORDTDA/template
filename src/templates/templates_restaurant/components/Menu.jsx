import { useState } from "react"
import {
    FaUtensils,
    FaHeart,
    FaStar,
    FaFire,
    FaLeaf
} from "react-icons/fa"

import {
    FiShoppingBag,
    FiClock
} from "react-icons/fi"

const MAX_WIDTH = '1160px'

export default function Menu({ data = {} }) {

    const [favorites, setFavorites] = useState([])
    const [activeTab, setActiveTab] = useState('tous')

    if (!data?.menu) return null

    const primary = data.couleurPrincipale || '#A81F1F'

    const toggleFav = (id) => {
        setFavorites(prev =>
            prev.includes(id)
                ? prev.filter(f => f !== id)
                : [...prev, id]
        )
    }

    const tabs = [
        { id: 'tous', label: 'Tout le menu' },
        { id: 'populaire', label: '🔥 Populaires' },
        { id: 'nouveau', label: '✨ Nouveautés' },
        { id: 'bio', label: '🌿 Bio' },
    ]

    return (
        <>
            <section
                id="produits"
                style={{
                    padding: '70px 0',
                    background: '#fff',
                    fontFamily: "'DM Sans', sans-serif",
                    overflow: 'hidden',
                }}
            >

                <div
                    style={{
                        maxWidth: MAX_WIDTH,
                        margin: '0 auto',
                        padding: '0 20px',
                    }}
                >

                    {/* HEADER */}
                    <div className="menuHeader">

                        <div>
                            <p className="menuSmallTitle">
                                Notre menu
                            </p>

                            <h2 className="menuTitle">
                                Nos plats du moment
                            </h2>

                            <p className="menuDesc">
                                Préparés avec des ingrédients frais chaque jour
                            </p>
                        </div>

                        <button className="seeAllBtn">
                            Voir tout →
                        </button>

                    </div>

                    {/* TABS */}
                    <div className="tabsRow">

                        {tabs.map((tab) => (

                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`tabBtn ${
                                    activeTab === tab.id ? 'activeTab' : ''
                                }`}
                            >
                                {tab.label}
                            </button>

                        ))}

                    </div>

                    {/* GRID */}
                    <div className="productsGrid">

                        {data.menu.map((plat, idx) => (

                            <div
                                key={plat.id}
                                className="menuCard"
                            >

                                {/* IMAGE */}
                                <div className="imageBox">

                                    {plat.image ? (

                                        <img
                                            src={plat.image}
                                            alt={plat.nom}
                                            className="menuImage"
                                        />

                                    ) : (

                                        <div className="noImage">
                                            <FaUtensils />
                                        </div>

                                    )}

                                    {/* BADGE */}
                                    {idx === 0 && (
                                        <div className="bestBadge">
                                            <FaFire size={10} />
                                            Best-seller
                                        </div>
                                    )}

                                    {/* FAVORI */}
                                    <button
                                        className="favBtn"
                                        onClick={() => toggleFav(plat.id)}
                                    >
                                        <FaHeart
                                            color={
                                                favorites.includes(plat.id)
                                                    ? '#E63946'
                                                    : '#ccc'
                                            }
                                        />
                                    </button>

                                    {/* TIME */}
                                    <div className="timeBadge">
                                        <FiClock size={11} />
                                        20-30 min
                                    </div>

                                </div>

                                {/* CONTENT */}
                                <div className="cardContent">

                                    <div className="titleRow">

                                        <h3 className="productTitle">
                                            {plat.nom}
                                        </h3>

                                        <div className="ratingBox">
                                            <FaStar
                                                size={10}
                                                color="#F5A623"
                                            />

                                            <span>
                                                {plat.note || '4.8'}
                                            </span>
                                        </div>

                                    </div>

                                    <p className="productDesc">
                                        Recette maison préparée avec des
                                        ingrédients frais et savoureux.
                                    </p>

                                    {/* TAGS */}
                                    <div className="tagsRow">

                                        <span className="tag greenTag">
                                            <FaLeaf size={9} />
                                            Fait maison
                                        </span>

                                        <span className="tag">
                                            Signature
                                        </span>

                                    </div>

                                    {/* BOTTOM */}
                                    <div className="bottomRow">

                                        <span className="price">
                                            {plat.prix}
                                        </span>

                                        <button className="addBtn">
                                            <FiShoppingBag size={13} />
                                            Commander
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>

            {/* CSS */}
            <style>{`

                *{
                    box-sizing:border-box;
                }

                .menuHeader{
                    display:flex;
                    justify-content:space-between;
                    align-items:flex-end;
                    gap:20px;
                    margin-bottom:30px;
                    flex-wrap:wrap;
                }

                .menuSmallTitle{
                    color:${primary};
                    font-size:12px;
                    font-weight:700;
                    text-transform:uppercase;
                    letter-spacing:.12em;
                    margin:0 0 8px;
                }

                .menuTitle{
                    font-size:36px;
                    margin:0;
                    color:#111;
                    line-height:1.15;
                    font-family:'Playfair Display', serif;
                }

                .menuDesc{
                    margin:10px 0 0;
                    color:#888;
                    font-size:14px;
                }

                .seeAllBtn{
                    border:none;
                    background:${primary};
                    color:white;
                    padding:12px 22px;
                    border-radius:40px;
                    cursor:pointer;
                    font-weight:600;
                    transition:.2s;
                    white-space:nowrap;
                }

                .seeAllBtn:hover{
                    transform:translateY(-2px);
                    opacity:.9;
                }

                .tabsRow{
                    display:flex;
                    gap:10px;
                    overflow:auto;
                    padding-bottom:10px;
                    margin-bottom:32px;
                }

                .tabsRow::-webkit-scrollbar{
                    display:none;
                }

                .tabBtn{
                    border:none;
                    background:#F3F3F3;
                    color:#555;
                    padding:10px 18px;
                    border-radius:40px;
                    cursor:pointer;
                    font-size:13px;
                    font-weight:600;
                    white-space:nowrap;
                    transition:.2s;
                    flex-shrink:0;
                }

                .activeTab{
                    background:${primary};
                    color:white;
                }

                /* GRID */
                .productsGrid{
                    display:grid;
                    grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
                    gap:22px;
                }

                /* CARD */
                .menuCard{
                    background:white;
                    border-radius:20px;
                    overflow:hidden;
                    border:1px solid #eee;
                    box-shadow:0 5px 18px rgba(0,0,0,.05);
                    transition:.25s;
                    display:flex;
                    flex-direction:column;
                    min-width:0;
                }

                .menuCard:hover{
                    transform:translateY(-5px);
                    box-shadow:0 18px 40px rgba(0,0,0,.1);
                }

                .imageBox{
                    height:220px;
                    position:relative;
                    overflow:hidden;
                    background:#F5F5F5;
                }

                .menuImage{
                    width:100%;
                    height:100%;
                    object-fit:cover;
                    transition:transform .4s ease;
                }

                .menuCard:hover .menuImage{
                    transform:scale(1.07);
                }

                .noImage{
                    width:100%;
                    height:100%;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    font-size:50px;
                    color:#ccc;
                }

                .bestBadge{
                    position:absolute;
                    top:14px;
                    left:14px;
                    background:${primary};
                    color:white;
                    padding:6px 12px;
                    border-radius:30px;
                    font-size:11px;
                    font-weight:700;
                    display:flex;
                    align-items:center;
                    gap:5px;
                }

                .favBtn{
                    position:absolute;
                    top:14px;
                    right:14px;
                    width:38px;
                    height:38px;
                    border:none;
                    border-radius:50%;
                    background:white;
                    cursor:pointer;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    box-shadow:0 2px 10px rgba(0,0,0,.1);
                    transition:.2s;
                }

                .favBtn:hover{
                    transform:scale(1.1);
                }

                .timeBadge{
                    position:absolute;
                    bottom:14px;
                    left:14px;
                    background:rgba(0,0,0,.6);
                    color:white;
                    padding:5px 10px;
                    border-radius:30px;
                    display:flex;
                    align-items:center;
                    gap:5px;
                    font-size:11px;
                    backdrop-filter:blur(6px);
                }

                .cardContent{
                    padding:16px;
                    display:flex;
                    flex-direction:column;
                    gap:12px;
                    flex:1;
                }

                .titleRow{
                    display:flex;
                    justify-content:space-between;
                    gap:10px;
                    align-items:flex-start;
                }

                .productTitle{
                    margin:0;
                    font-size:16px;
                    color:#111;
                    font-weight:700;
                    line-height:1.4;
                    flex:1;

                    display:-webkit-box;
                    -webkit-line-clamp:2;
                    -webkit-box-orient:vertical;
                    overflow:hidden;
                }

                .ratingBox{
                    background:#FFF8EC;
                    padding:4px 8px;
                    border-radius:8px;
                    display:flex;
                    align-items:center;
                    gap:4px;
                    flex-shrink:0;
                }

                .ratingBox span{
                    font-size:12px;
                    font-weight:700;
                    color:#F5A623;
                }

                .productDesc{
                    margin:0;
                    font-size:13px;
                    line-height:1.6;
                    color:#888;
                }

                .tagsRow{
                    display:flex;
                    gap:8px;
                    flex-wrap:wrap;
                }

                .tag{
                    background:#F5F5F5;
                    color:#666;
                    font-size:11px;
                    padding:5px 10px;
                    border-radius:20px;
                    display:flex;
                    align-items:center;
                    gap:5px;
                    font-weight:600;
                }

                .greenTag{
                    background:#F0F7E8;
                    color:#5a9e1a;
                }

                .bottomRow{
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    gap:12px;
                    margin-top:auto;
                    padding-top:4px;
                }

                .price{
                    font-size:18px;
                    font-weight:800;
                    color:#111;
                }

                .addBtn{
                    border:none;
                    background:${primary};
                    color:white;
                    border-radius:40px;
                    padding:10px 16px;
                    display:flex;
                    align-items:center;
                    gap:7px;
                    cursor:pointer;
                    font-size:13px;
                    font-weight:600;
                    transition:.2s;
                    flex-shrink:0;
                }

                .addBtn:hover{
                    transform:scale(1.05);
                    opacity:.92;
                }

                /* TABLET */
                @media(max-width:900px){

                    .productsGrid{
                        grid-template-columns:repeat(2,1fr);
                    }

                    .menuTitle{
                        font-size:30px;
                    }

                }

                /* MOBILE */
                @media(max-width:640px){

                    .productsGrid{
                        grid-template-columns:repeat(2,1fr);
                        gap:12px;
                    }

                    .menuTitle{
                        font-size:24px;
                    }

                    .imageBox{
                        height:160px;
                    }

                    .cardContent{
                        padding:12px;
                        gap:10px;
                    }

                    .productTitle{
                        font-size:14px;
                    }

                    .productDesc{
                        font-size:11px;
                    }

                    .price{
                        font-size:15px;
                    }

                    .addBtn{
                        padding:8px 12px;
                        font-size:11px;
                    }

                }

                /* SMALL MOBILE */
                @media(max-width:430px){

                    .productsGrid{
                        grid-template-columns:repeat(2,1fr);
                        gap:10px;
                    }

                    .imageBox{
                        height:140px;
                    }

                    .menuTitle{
                        font-size:22px;
                    }

                    .productTitle{
                        font-size:13px;
                    }

                    .price{
                        font-size:14px;
                    }

                    .addBtn{
                        padding:7px 10px;
                        font-size:10px;
                        gap:5px;
                    }

                }

            `}</style>
        </>
    )
}