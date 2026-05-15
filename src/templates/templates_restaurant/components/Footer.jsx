import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn
} from "react-icons/fa"

import {
    FiMapPin,
    FiPhone,
    FiMail,
    FiClock
} from "react-icons/fi"

const MAX_WIDTH = '1160px'

export default function Footer({ data = {} }) {

    const primary = data.couleurPrincipale || '#A81F1F'

    const socialIcons = [
        { icon: <FaFacebookF />, key: 'fb' },
        { icon: <FaInstagram />, key: 'ig' },
        { icon: <FaTwitter />, key: 'tw' },
        { icon: <FaLinkedinIn />, key: 'in' },
    ]

    const contacts = [
        {
            icon: <FiMapPin />,
            text: data.adresse || 'Bastos, Yaoundé, Cameroun'
        },
        {
            icon: <FiPhone />,
            text: data.telephone || '+237 6 55 00 11 22'
        },
        {
            icon: <FiMail />,
            text: data.email || 'hello@foodhaven.cm'
        },
        {
            icon: <FiClock />,
            text: 'Lun – Dim : 11h – 23h'
        },
    ]

    return (
        <>
            <footer
                id="contact"
                className="footer"
            >

                <div className="footerContainer">

                    {/* TOP */}
                    <div className="footerGrid">

                        {/* BRAND */}
                        <div className="footerBrand">

                            <div className="logoRow">

                                {data.logo ? (

                                    <img
                                        src={data.logo}
                                        alt="logo"
                                        className="footerLogo"
                                    />

                                ) : (

                                    <div className="logoFallback">
                                        {data.nomRestaurant?.charAt(0) || 'F'}
                                    </div>

                                )}

                                <span className="brandName">
                                    {data.nomRestaurant || 'FoodStore'}
                                </span>

                            </div>

                            <p className="footerText">
                                Des saveurs authentiques préparées avec passion.
                                Votre bonheur gustatif, notre mission.
                            </p>

                            {/* SOCIALS */}
                            <div className="socials">

                                {socialIcons.map((s, i) => (

                                    <div
                                        key={i}
                                        className="socialBox"
                                    >
                                        {s.icon}
                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* LINKS */}
                        <div>

                            <h4 className="footerTitle">
                                Liens rapides
                            </h4>

                            <ul className="footerList">

                                {[
                                    'Accueil',
                                    'Menu complet',
                                    'À propos',
                                    'Blog',
                                    'Contact'
                                ].map(link => (

                                    <li key={link}>

                                        <a
                                            href="#"
                                            className="footerLink"
                                        >
                                            {link}
                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>

                        {/* SERVICES */}
                        <div>

                            <h4 className="footerTitle">
                                Services
                            </h4>

                            <ul className="footerList">

                                {[
                                    'Livraison',
                                    'À emporter',
                                    'Réservation',
                                    'Traiteur',
                                    'Fidélité'
                                ].map(service => (

                                    <li key={service}>

                                        <a
                                            href="#"
                                            className="footerLink"
                                        >
                                            {service}
                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>

                        {/* CONTACT */}
                        <div>

                            <h4 className="footerTitle">
                                Contact
                            </h4>

                            <div className="contactList">

                                {contacts.map((c, i) => (

                                    <div
                                        key={i}
                                        className="contactItem"
                                    >

                                        <div className="contactIcon">
                                            {c.icon}
                                        </div>

                                        <span className="contactText">
                                            {c.text}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                    {/* BOTTOM */}
                    <div className="footerBottom">

                        <span className="copyright">
                            © 2025 {data.nomRestaurant || 'FoodStore'} —
                            Tous droits réservés
                        </span>

                        <div className="bottomLinks">

                            {[
                                'Mentions légales',
                                'Confidentialité',
                                'CGV'
                            ].map(link => (

                                <a
                                    key={link}
                                    href="#"
                                    className="bottomLink"
                                >
                                    {link}
                                </a>

                            ))}

                        </div>

                    </div>

                </div>

            </footer>

            {/* CSS */}
            <style>{`

                *{
                    box-sizing:border-box;
                }

                .footer{
                    background:#1A0A00;
                    padding:70px 0 0;
                    font-family:'DM Sans', sans-serif;
                    overflow:hidden;
                }

                .footerContainer{
                    max-width:${MAX_WIDTH};
                    margin:0 auto;
                    padding:0 24px;
                }

                /* GRID */
                .footerGrid{
                    display:grid;
                    grid-template-columns:1.4fr 1fr 1fr 1.2fr;
                    gap:40px;
                    padding-bottom:45px;
                    border-bottom:1px solid rgba(255,255,255,.08);
                }

                /* BRAND */
                .footerBrand{
                    min-width:0;
                }

                .logoRow{
                    display:flex;
                    align-items:center;
                    gap:12px;
                    margin-bottom:18px;
                }

                .footerLogo{
                    width:44px;
                    height:44px;
                    border-radius:50%;
                    object-fit:cover;
                    flex-shrink:0;
                }

                .logoFallback{
                    width:44px;
                    height:44px;
                    border-radius:50%;
                    background:#F5A623;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    color:#1A0A00;
                    font-weight:700;
                    font-size:18px;
                    font-family:'Playfair Display', serif;
                    flex-shrink:0;
                }

                .brandName{
                    color:white;
                    font-size:20px;
                    font-weight:700;
                    font-family:'Playfair Display', serif;

                    white-space:nowrap;
                    overflow:hidden;
                    text-overflow:ellipsis;
                }

                .footerText{
                    color:rgba(255,255,255,.48);
                    font-size:14px;
                    line-height:1.8;
                    max-width:300px;
                    margin:0 0 24px;
                }

                /* SOCIALS */
                .socials{
                    display:flex;
                    gap:10px;
                    flex-wrap:wrap;
                }

                .socialBox{
                    width:40px;
                    height:40px;
                    border-radius:12px;
                    background:rgba(255,255,255,.08);
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    color:rgba(255,255,255,.75);
                    cursor:pointer;
                    transition:.25s;
                    font-size:15px;
                }

                .socialBox:hover{
                    background:${primary};
                    color:white;
                    transform:translateY(-3px);
                }

                /* TITLES */
                .footerTitle{
                    color:white;
                    font-size:15px;
                    font-weight:700;
                    margin:0 0 20px;
                }

                /* LINKS */
                .footerList{
                    list-style:none;
                    padding:0;
                    margin:0;
                    display:flex;
                    flex-direction:column;
                    gap:14px;
                }

                .footerLink{
                    color:rgba(255,255,255,.5);
                    text-decoration:none;
                    font-size:14px;
                    transition:.2s;
                }

                .footerLink:hover{
                    color:#FFD166;
                    padding-left:4px;
                }

                /* CONTACT */
                .contactList{
                    display:flex;
                    flex-direction:column;
                    gap:14px;
                }

                .contactItem{
                    display:flex;
                    gap:12px;
                    align-items:flex-start;
                }

                .contactIcon{
                    width:34px;
                    height:34px;
                    border-radius:10px;
                    background:rgba(245,166,35,.12);
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    color:#F5A623;
                    flex-shrink:0;
                    font-size:15px;
                }

                .contactText{
                    color:rgba(255,255,255,.55);
                    font-size:13px;
                    line-height:1.7;
                    word-break:break-word;
                }

                /* BOTTOM */
                .footerBottom{
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    gap:20px;
                    padding:22px 0;
                    flex-wrap:wrap;
                }

                .copyright{
                    color:rgba(255,255,255,.28);
                    font-size:12px;
                }

                .bottomLinks{
                    display:flex;
                    align-items:center;
                    gap:20px;
                    flex-wrap:wrap;
                }

                .bottomLink{
                    color:rgba(255,255,255,.28);
                    text-decoration:none;
                    font-size:12px;
                    transition:.2s;
                }

                .bottomLink:hover{
                    color:rgba(255,255,255,.6);
                }

                /* TABLET */
                @media(max-width:950px){

                    .footerGrid{
                        grid-template-columns:1fr 1fr;
                        gap:34px;
                    }

                }

                /* MOBILE */
                @media(max-width:640px){

                    .footer{
                        padding-top:50px;
                    }

                    .footerContainer{
                        padding:0 16px;
                    }

                    .footerGrid{
                        grid-template-columns:1fr;
                        gap:30px;
                    }

                    .brandName{
                        font-size:18px;
                    }

                    .footerText{
                        max-width:100%;
                        font-size:13px;
                    }

                    .footerBottom{
                        flex-direction:column;
                        align-items:flex-start;
                        gap:12px;
                    }

                    .bottomLinks{
                        gap:14px;
                    }

                }

                /* SMALL MOBILE */
                @media(max-width:430px){

                    .footerContainer{
                        padding:0 12px;
                    }

                    .brandName{
                        max-width:180px;
                    }

                    .socialBox{
                        width:36px;
                        height:36px;
                        border-radius:10px;
                    }

                    .contactIcon{
                        width:30px;
                        height:30px;
                        border-radius:8px;
                    }

                    .footerTitle{
                        font-size:14px;
                    }

                    .footerLink{
                        font-size:13px;
                    }

                }

            `}</style>
        </>
    )
}