export default function Footer({ data }) {
    const d = data || {}

    const handleClick = (e, href) => {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) target.scrollIntoView({ behavior: 'smooth' })
    }

    const Link = ({ href, children }) => (
        <p
            style={styles.link}
            onClick={e => handleClick(e, href)}
        >
            {children}
        </p>
    )

    return (
        <footer style={styles.footer}>
            <div style={styles.container}>

                <div style={styles.col}>
                    <h3 style={styles.logo}>{d.nomBoutique || d.nomSite || 'LUXELLE'}</h3>
                    <p style={styles.text}>
                        At Luxelle, we believe luxury lies in the details.
                    </p>
                </div>

                <div style={styles.col}>
                    <h4 style={styles.title}>Shop</h4>
                    <Link href="#shop">Bags</Link>
                    <Link href="#shop">Coats</Link>
                    <Link href="#shop">Shoes</Link>
                    <Link href="#shop">Accessories</Link>
                </div>

                <div style={styles.col}>
                    <h4 style={styles.title}>Company</h4>
                    <Link href="#home">About Us</Link>
                    <Link href="#contact">Contact</Link>
                    <Link href="#contact">FAQ</Link>
                </div>

                <div style={styles.col}>
                    <h4 style={styles.title}>Contact</h4>
                    <p style={styles.link}>{d.telephone}</p>
                    <p style={styles.link}>{d.email}</p>
                    <p style={styles.link}>{d.adresse}</p>
                </div>

            </div>

            <div style={styles.bottom}>
                © 2026 {d.nomBoutique || 'Luxelle'}. All Rights Reserved.
            </div>
        </footer>
    )
}

const styles = {
    footer: {
        background: '#1a2e0d',
        color: '#ddd',
        padding: '80px 20px 40px'
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '40px'
    },
    col: {},
    logo: {
        color: 'white',
        fontSize: '32px',
        fontWeight: '900',
        marginBottom: '15px'
    },
    title: {
        color: 'white',
        marginBottom: '18px',
        fontSize: '16px'
    },
    text: {
        lineHeight: '1.6',
        opacity: 0.8,
        maxWidth: '240px'
    },
    link: {
        margin: '8px 0',
        cursor: 'pointer',
        opacity: 0.8
    },
    bottom: {
        textAlign: 'center',
        marginTop: '80px',
        paddingTop: '25px',
        borderTop: '1px solid #334d22',
        opacity: 0.6,
        fontSize: '14px'
    }
}