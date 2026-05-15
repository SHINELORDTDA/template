import { useState, useEffect } from 'react'

function useWindowWidth() {
    const [width, setWidth] = useState(
        typeof window !== 'undefined' ? window.innerWidth : 1200
    )
    useEffect(() => {
        const handle = () => setWidth(window.innerWidth)
        window.addEventListener('resize', handle)
        return () => window.removeEventListener('resize', handle)
    }, [])
    return width
}

export default function Menu({ data = {} }) {

    const categories = data?.categories || []
    const width = useWindowWidth()

    const cols =
        width <= 480  ? 1 :
            width <= 768  ? 2 :
                width <= 1024 ? 3 : 4

    const sectionPadding =
        width <= 480 ? '36px 12px' :
            width <= 768 ? '50px 16px' : '70px 20px'

    const titleSize = width <= 480 ? 24 : 32

    return (
        <section id="shop" style={{ ...styles.section, padding: sectionPadding }}>

            {/* HEADER */}
            <div style={styles.header}>
                <span style={styles.subTitle}>Explorer</span>
                <h2 style={{ ...styles.title, fontSize: titleSize }}>Nos catégories</h2>
                <div style={styles.underline} />
            </div>

            {/* GRID */}
            <div style={{
                ...styles.grid,
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gap: width <= 480 ? 12 : width <= 768 ? 14 : 20,
            }}>
                {categories.map((c, i) => (
                    <div key={i} style={styles.card} className="catCard">
                        <img src={c.image} style={styles.img} alt={c.label} />
                        <div style={styles.overlay} />
                        <div style={styles.content}>
                            <h3 style={styles.label}>{c.label}</h3>
                            <span style={styles.count}>{c.count || 0} produits</span>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
                .catCard { transition: transform 0.25s ease, box-shadow 0.25s ease; }
                .catCard:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 18px 40px rgba(0,0,0,0.18); }
                .catCard img { transition: transform 0.4s ease; }
                .catCard:hover img { transform: scale(1.08); }
                @media (hover: none) {
                    .catCard:hover { transform: none; box-shadow: none; }
                    .catCard:hover img { transform: none; }
                }
            `}</style>

        </section>
    )
}

const styles = {
    section: {
        background: '#f4f7f1',
        width: '100%',
        minHeight: '400px',
        boxSizing: 'border-box',
    },
    header: { textAlign: 'center', marginBottom: 35 },
    subTitle: {
        fontSize: 12,
        letterSpacing: '0.2em',
        color: '#5a9e1a',
        fontWeight: 700,
        textTransform: 'uppercase',
    },
    title: { fontWeight: 900, margin: '8px 0', color: '#1a2e0d' },
    underline: {
        width: 60, height: 4,
        background: '#5a9e1a',
        margin: '0 auto',
        borderRadius: 3,
    },
    grid: {
        display: 'grid',
        maxWidth: 1200,
        margin: '40px auto 0',
        boxSizing: 'border-box',
    },
    card: {
        position: 'relative',
        borderRadius: 18,
        overflow: 'hidden',
        cursor: 'pointer',
        height: 200,
        background: '#000',
    },
    img: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
    overlay: {
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.1))',
    },
    content: {
        position: 'absolute',
        bottom: 14, left: 14, right: 14,
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    label: { margin: 0, fontSize: 16, fontWeight: 800 },
    count: { fontSize: 12, opacity: 0.85 },
}