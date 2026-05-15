const MAX_WIDTH = '1160px'

export default function Hero({ data = {} }) {

    const primary = data.couleurPrincipale || '#A81F1F'
    const categories = data.categories || []

    return (
        <>
            <style>{`

                *{
                    box-sizing:border-box;
                }

                @keyframes pulse-dot {
                    0%,100% { opacity:1; transform:scale(1); }
                    50% { opacity:.5; transform:scale(1.4); }
                }

                @keyframes float-card {
                    0%,100% { transform:translateY(0px); }
                    50% { transform:translateY(-6px); }
                }

                @keyframes fade-in-up {
                    from {
                        opacity:0;
                        transform:translateY(20px);
                    }
                    to {
                        opacity:1;
                        transform:translateY(0);
                    }
                }

                html{
                    scroll-behavior:smooth;
                }

                .heroSection{
                    overflow:hidden;
                    position:relative;
                }

                .hero-grid{
                    display:grid;
                    grid-template-columns:1fr 1fr;
                    gap:48px;
                    align-items:center;
                }

                .hero-content{
                    animation:fade-in-up .7s ease both;
                    z-index:2;
                    position:relative;
                }

                .hero-image{
                    animation:fade-in-up .7s ease .2s both;
                }

                .hero-title{
                    font-family:'Playfair Display', serif;
                    font-size:58px;
                    line-height:1.05;
                    color:white;
                    margin:0 0 16px;
                }

                .hero-desc{
                    color:rgba(255,255,255,.78);
                    font-size:15px;
                    line-height:1.8;
                    max-width:450px;
                    margin-bottom:34px;
                }

                .hero-buttons{
                    display:flex;
                    gap:14px;
                    flex-wrap:wrap;
                }

                .hero-cta-primary,
                .hero-cta-secondary{
                    transition:all .25s ease;
                }

                .hero-cta-primary:hover{
                    background:#f5f5f5 !important;
                    transform:translateY(-2px);
                }

                .hero-cta-secondary:hover{
                    background:#e49412 !important;
                    transform:translateY(-2px);
                }

                .float-card-1{
                    animation:float-card 3.5s ease-in-out infinite;
                }

                .float-card-2{
                    animation:float-card 4.5s ease-in-out infinite .8s;
                }

                /* ✅ CATEGORIES FIX IMPORTANT */
                .category-row{
                    display:flex;
                    justify-content:flex-start;
                    gap:28px;
                    flex-wrap:nowrap;
                    overflow-x:auto;
                    padding-bottom:10px;
                    scroll-snap-type:x mandatory;
                    -webkit-overflow-scrolling:touch;
                }

                .category-row::-webkit-scrollbar{
                    display:none;
                }

                .category-circle{
                    text-align:center;
                    min-width:130px;
                    transition:.3s ease;
                    cursor:pointer;
                    scroll-snap-align:center;
                    flex:0 0 auto;
                }

                .category-circle:hover{
                    transform:translateY(-6px);
                }

                .category-image{
                    width:130px;
                    height:130px;
                    border-radius:50%;
                    overflow:hidden;
                    margin:0 auto 16px;
                    border:5px solid rgba(0,0,0,.04);
                    box-shadow:0 8px 24px rgba(0,0,0,.08);
                }

                .category-image img{
                    width:100%;
                    height:100%;
                    object-fit:cover;
                    transition:transform .4s ease;
                }

                .category-circle:hover img{
                    transform:scale(1.08);
                }

                /* TABLET */
                @media(max-width:950px){

                    .hero-grid{
                        grid-template-columns:1fr !important;
                        text-align:center;
                    }

                    .hero-content{
                        order:2;
                    }

                    .hero-image{
                        order:1;
                    }

                    .hero-title{
                        font-size:42px !important;
                    }

                    .hero-desc{
                        margin:0 auto 34px;
                    }

                    .hero-buttons{
                        justify-content:center;
                    }

                }

                /* MOBILE */
                @media(max-width:680px){

                    .hero-title{
                        font-size:34px !important;
                        line-height:1.15 !important;
                    }

                    .hero-buttons{
                        flex-direction:column;
                        width:100%;
                    }

                    .hero-buttons button{
                        width:100%;
                    }

                    .hero-image-main{
                        width:260px !important;
                        height:260px !important;
                    }

                    .hero-image-bg{
                        width:280px !important;
                        height:280px !important;
                    }

                    .float-card-1{
                        top:-10px !important;
                        right:0 !important;
                        transform:scale(.9);
                    }

                    .float-card-2{
                        left:0 !important;
                        bottom:-10px !important;
                        transform:scale(.9);
                    }

                    .category-image{
                        width:100px;
                        height:100px;
                    }

                }

            `}</style>

            {/* HERO */}
            <section
                className="heroSection"
                style={{
                    background: `linear-gradient(135deg, ${primary} 0%, #7a0e0e 100%)`,
                    fontFamily: "'DM Sans', sans-serif",
                }}
            >

                <div className="hero-grid"
                     style={{
                         maxWidth: MAX_WIDTH,
                         margin: '0 auto',
                         padding: '72px 20px',
                         position: 'relative',
                         zIndex: 2,
                     }}
                >

                    {/* LEFT */}
                    <div className="hero-content">

                        <h1 className="hero-title">
                            {data.heroTitre || data.nomRestaurant}
                        </h1>

                        <p className="hero-desc">
                            {data.heroDesc}
                        </p>

                        <div className="hero-buttons">

                            <button className="hero-cta-primary">
                                Commander maintenant
                            </button>

                            <button className="hero-cta-secondary">
                                Réserver une table
                            </button>

                        </div>

                    </div>

                    {/* RIGHT */}
                    <div className="hero-image">
                        <img
                            src={data.heroImage}
                            alt="Hero"
                            style={{
                                width: 340,
                                height: 340,
                                borderRadius: '50%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>

                </div>
            </section>

            {/* CATEGORIES */}
            <section style={{ background: '#fff', padding: '70px 0' }}>

                <div style={{ maxWidth: MAX_WIDTH, margin: '0 auto', padding: '0 20px' }}>

                    <div style={{ textAlign: 'center', marginBottom: 40 }}>
                        <h2 style={{ fontSize: 28 }}>Categories</h2>
                    </div>

                    <div className="category-row">

                        {categories.map((cat, i) => (
                            <div key={i} className="category-circle">

                                <div className="category-image">
                                    <img src={cat.image} alt={cat.label} />
                                </div>

                                <h3 style={{ fontSize: 14 }}>{cat.label}</h3>

                            </div>
                        ))}

                    </div>

                </div>

            </section>
        </>
    )
}