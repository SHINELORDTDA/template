import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn
} from "react-icons/fa";

import {
    FiPhone,
    FiMapPin,
    FiMail,
    FiClock
} from "react-icons/fi";

import { GiPlantSeed } from "react-icons/gi";

export default function Footer({ data = {} }) {

    const socialIcons = [
        { icon: <FaFacebookF /> },
        { icon: <FaInstagram /> },
        { icon: <FaTwitter /> },
        { icon: <FaLinkedinIn /> },
    ];

    const contactItems = [
        { icon: <FiMapPin />, text: data.adresse },
        { icon: <FiPhone />, text: data.telephone },
        { icon: <FiMail />, text: data.email },
        { icon: <FiClock />, text: data.horaires || "Lun–Sam : 8h–18h" },
    ];

    return (
        <footer style={styles.footer}>

            <div style={styles.container}>

                {/* ROW */}
                <div className="footer-row" style={styles.row}>

                    {/* LEFT */}
                    <div style={styles.colLeft}>
                        <div style={styles.logoRow}>
                            {data.logo ? (
                                <img src={data.logo} alt="logo" style={styles.logoImg} />
                            ) : (
                                <div style={styles.logoBox}>
                                    <GiPlantSeed size={18} />
                                </div>
                            )}
                            <span style={styles.brand}>
                                {data.nomSite || "Mon Site"}
                            </span>
                        </div>

                        <p style={styles.slogan}>
                            {data.slogan || "Agriculture durable, produits frais livrés à votre porte."}
                        </p>

                        <div style={styles.socials}>
                            {socialIcons.map((s, i) => (
                                <div key={i} style={styles.socialItem}>
                                    {s.icon}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CENTER */}
                    <div className="footer-col-center" style={styles.colCenter}>
                        <h4 style={styles.title}>Liens rapides</h4>
                        <ul style={styles.list}>
                            {["Notre boutique", "À propos", "Nos produits"].map((l, i) => (
                                <li key={i}>
                                    <a href="#" style={styles.link}>{l}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* RIGHT */}
                    <div style={styles.colRight}>
                        <h4 style={styles.title}>Contact</h4>
                        <div style={styles.contactList}>
                            {contactItems.map((item, i) => (
                                item.text && (
                                    <div key={i} style={styles.contactItem}>
                                        <div style={styles.contactIcon}>{item.icon}</div>
                                        <span style={styles.contactText}>{item.text}</span>
                                    </div>
                                )
                            ))}
                        </div>
                    </div>

                </div>

                {/* BOTTOM */}
                <div className="footer-bottom" style={styles.bottom}>
                    <span style={styles.copyright}>
                        © {new Date().getFullYear()} {data.nomSite || "Mon Site"}
                    </span>

                    <div style={styles.bottomLinks}>
                        {["Mentions légales", "Confidentialité", "CGV"].map((l, i) => (
                            <a key={i} href="#" style={styles.bottomLink}>{l}</a>
                        ))}
                    </div>
                </div>

            </div>

            {/* RESPONSIVE */}
            <style>{`
               @media (max-width: 820px) {

    .footer-row {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 28px !important;
    }

    .footer-row > div {
        width: 100% !important;
        max-width: 100% !important;
    }

    .footer-col-center {
        align-items: flex-start !important;
        text-align: left !important;
    }

    .footer-bottom {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 10px !important;
    }
}

/* MOBILE TRÈS IMPORTANT */
@media (max-width: 480px) {

    footer {
        padding-left: 0 !important;
        padding-right: 0 !important;
    }

    .footer-row {
        padding: 0 12px !important;
    }

    .footer-bottom {
        padding: 0 12px !important;
    }
}
            `}</style>

        </footer>
    );
}

const styles = {

    footer: {
        background: "#4a2c0a",
        padding: "60px 0 24px",
        color: "white",
        fontFamily: "'Nunito', sans-serif",
        width: "100%",
    },

    container: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 16px",
        boxSizing: "border-box",
        width: "100%",
    },

    row: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 40,
        paddingBottom: 32,
        borderBottom: "1px solid rgba(255,255,255,0.12)",
    },

    colLeft: {
        flex: "0 0 auto",
        maxWidth: 260,
        display: "flex",
        flexDirection: "column",
    },

    colCenter: {
        flex: "0 0 auto",
        display: "flex",
        flexDirection: "column",
    },

    colRight: {
        flex: "0 0 auto",
        maxWidth: 230,
        display: "flex",
        flexDirection: "column",
    },

    logoRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 12,
    },

    logoBox: {
        width: 36,
        height: 36,
        background: "#5a9e1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
    },

    logoImg: {
        width: 36,
        height: 36,
        objectFit: "contain",
        borderRadius: 8,
    },

    brand: {
        fontWeight: 800,
        fontSize: 18,
        color: "#7cc42a",
    },

    slogan: {
        fontSize: 13,
        lineHeight: 1.7,
        opacity: 0.6,
        marginBottom: 18,
    },

    socials: {
        display: "flex",
        gap: 8,
    },

    socialItem: {
        width: 32,
        height: 32,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255,255,255,0.08)",
        borderRadius: 6,
    },

    title: {
        fontSize: 14,
        fontWeight: 700,
        marginBottom: 14,
        textTransform: "uppercase",
        opacity: 0.9,
    },

    list: {
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: 10,
    },

    link: {
        color: "rgba(255,255,255,0.65)",
        textDecoration: "none",
        fontSize: 13,
    },

    contactList: {
        display: "flex",
        flexDirection: "column",
        gap: 10,
    },

    contactItem: {
        display: "flex",
        alignItems: "center",
        gap: 10,
    },

    contactIcon: {
        width: 28,
        height: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(90,158,26,0.2)",
        borderRadius: 6,
    },

    contactText: {
        fontSize: 12,
        opacity: 0.7,
    },

    bottom: {
        marginTop: 20,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 10,
    },

    copyright: {
        fontSize: 11,
        opacity: 0.5,
    },

    bottomLinks: {
        display: "flex",
        gap: 15,
        flexWrap: "wrap",
    },

    bottomLink: {
        fontSize: 11,
        color: "rgba(255,255,255,0.5)",
        textDecoration: "none",
    },
};