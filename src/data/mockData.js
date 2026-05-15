export const mockRestaurant = {

    logo: 'https://placehold.co/120x60?text=Logo',
    couleurPrincipale: '#e63946',
    nomRestaurant: 'Le Bistrot',
    nomSite: 'Le Bistrot',
    slogan: 'Cuisine faite maison depuis 1990',
    heroTitre: 'Bienvenue au Bistrot',
    heroDesc: 'Cuisine authentique et généreuse, préparée avec amour depuis 1990.',
    heroImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop',

    // Footer colors
    footerBg: '#1a0a00',
    footerColor: '#f0ddd0',

    menu: [
        { id: 1, nom: 'Poulet DG',      prix: '8 500 FCFA', image: 'https://cdn.africanvibes.com/wp-content/uploads/2024/11/09174834/Cameroonian-Poulet-DG-750x422.png' },
        { id: 2, nom: 'Ndolé crevettes',prix: '7 000 FCFA', image: 'https://kelianfood.com/wp-content/uploads/2023/07/IMG_5526-1200x800.jpg' },
        { id: 3, nom: 'Eru poisson',    prix: '6 500 FCFA', image: 'https://i.ytimg.com/vi/M5PODA58_uM/maxresdefault.jpg' },
        { id: 4, nom: 'Mbongo tchobi',  prix: '7 500 FCFA', image: 'https://tse1.mm.bing.net/th/id/OIP.xOqazSTO3Us8o4amLIgriAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' },
    ],

    categories: [
        { id: 'pizzas',    label: 'Pizzas',          tag: 'Fait maison',        desc: 'Pâte fine croustillante, sauce tomate maison',    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop', color: '#E85D5D', bg: '#FFE7E7', count: 12 },
        { id: 'burgers',   label: 'Burgers',          tag: 'Best-seller',        desc: 'Viande fraîche, pain brioché toasté',             image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop', color: '#F2A541', bg: '#FFF1E0', count: 8  },
        { id: 'grillades', label: 'Grillades',        tag: 'Au feu de bois',     desc: 'Poulet, côtes et brochettes marinés',             image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1200&auto=format&fit=crop', color: '#D97706', bg: '#FFF3E0', count: 10 },
        { id: 'pates',     label: 'Pâtes & Risottos', tag: 'Tradition italienne', desc: 'Carbonara, bolognaise, arrabiata…',              image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop', color: '#4CAF50', bg: '#EAF7EE', count: 9  },
        { id: 'salades',   label: 'Salades fraîches', tag: 'Légèreté',           desc: 'César, niçoise, grecque du marché',               image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=1200&auto=format&fit=crop', color: '#2E8B57', bg: '#E6F7EF', count: 6  },
        { id: 'desserts',  label: 'Desserts',         tag: 'Maison',             desc: 'Tiramisu, brownie fondant, cheesecake',           image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop', color: '#A855F7', bg: '#F3E8FF', count: 7  },
    ],

    telephone: '+237 699 000 000',
    adresse: 'Yaoundé, Bastos',
}

export const mockAlimentation = {
    logo: '../logo_alimentation.png',
    couleurPrincipale: '#5a9e1a',
    nomRestaurant: 'Gren Market',
    nomSite: 'Gren Market',
    slogan: '',
    heroImage: 'https://media.istockphoto.com/id/855021770/pt/foto/composition-with-variety-of-raw-organic-vegetables-and-fruits.jpg?s=170667a&w=0&k=20&c=KonXzHhviJmBTP63GRXeZZBGl2gKVGaYgoHGfkJghU0=',
    heroTitre: 'Produits Frais &\nÉco Farming',
    heroDesc: 'Des produits locaux, frais et biologiques livrés directement chez vous.',

    // Footer colors
    footerBg: '#1a3a08',
    footerColor: '#d4edba',

    categories: [
        { nom: 'Légumes',           image: 'https://tse3.mm.bing.net/th/id/OIP.FseUD48Z-OcjGt-uixcx1wHaE7?cb=thfvnext&w=1100&h=733&rs=1&pid=ImgDetMain&o=7&rm=3',           count: 24, desc: 'Tomates, gombo, piment et bien plus'           },
        { nom: 'Fruits',            image: 'https://tse3.mm.bing.net/th/id/OIP.0waLVzZNLHeF4VNgujlWRAHaDt?rs=1&pid=ImgDetMain&o=7&rm=3',                                     count: 18, desc: 'Mangues, ananas, papayes et agrumes frais'       },
        { nom: 'Céréales',          image: 'https://tse1.mm.bing.net/th/id/OIP.ylQYuarJc3JbsIM7ZR7OXQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',                                     count: 12, desc: 'Maïs, riz, manioc et ignames du terroir'          },
        { nom: 'Viandes',           image: 'https://tse4.mm.bing.net/th/id/OIP.5Vj3h3z2-AcIfHUldzqrEgHaD5?rs=1&pid=ImgDetMain&o=7&rm=3',                                     count: 9,  desc: 'Poulet, bœuf et porc de qualité locale'           },
        { nom: 'Produits laitiers', image: 'https://tse2.mm.bing.net/th/id/OIP.0Ymy-kRLdLTglcOk5TWoGwHaEe?w=1100&h=666&rs=1&pid=ImgDetMain&o=7&rm=3',                       count: 8,  desc: 'Lait frais, fromages et yaourts naturels'          },
        { nom: 'Boissons',          image: 'https://horadobeneficio.com.br/wp-content/uploads/2024/02/copo-cha-hibisco-planta-erva-folha-preparo.jpg',                         count: 10, desc: 'Jus naturels, bissap, gingembre et plus'           },
    ],

    produits: [
        { id: 1,  nom: 'Tomates bio',       categorie: 'Légumes',          prix: '1 500 FCFA', prixAncien: null,         note: 5, avis: 42, badge: 'BIO',   image: 'https://tse3.mm.bing.net/th/id/OIP.FseUD48Z-OcjGt-uixcx1wHaE7?cb=thfvnext&w=1100&h=733&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#ffe0c0' },
        { id: 2,  nom: 'Bananes plantain',  categorie: 'Fruits',           prix: '800 FCFA',   prixAncien: null,         note: 4, avis: 28, badge: null,    image: 'https://t3.ftcdn.net/jpg/00/62/66/68/360_F_62666894_zWk7iEYCtqCTqIBSDpkwbkmYI0VDHuY7.jpg', bgColor: '#fff9c0' },
        { id: 3,  nom: 'Maïs local',        categorie: 'Céréales',         prix: '600 FCFA',   prixAncien: null,         note: 4, avis: 15, badge: 'BIO',   image: 'https://th.bing.com/th/id/R.6b621e253831ffdec372202a85182f49?rik=lOJL0RCfM7z55A&pid=ImgRaw&r=0', bgColor: '#e8f4dc' },
        { id: 4,  nom: 'Avocat frais',      categorie: 'Fruits',           prix: '1 200 FCFA', prixAncien: '1 800 FCFA', note: 5, avis: 63, badge: 'PROMO', image: 'https://tse1.mm.bing.net/th/id/OIP.SHCh-xiNLvMFUzYY85tGmwHaHa?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#c8e6a0' },
        { id: 5,  nom: 'Gingembre',         categorie: 'Légumes',          prix: '500 FCFA',   prixAncien: null,         note: 4, avis: 19, badge: 'BIO',   image: 'https://tse3.mm.bing.net/th/id/OIP.VPJOxGcs5J66_D2_tmhO0AHaGR?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#f5e6c8' },
        { id: 6,  nom: 'Riz local',         categorie: 'Céréales',         prix: '2 000 FCFA', prixAncien: null,         note: 4, avis: 37, badge: null,    image: 'https://tse1.mm.bing.net/th/id/OIP.iZHm-1JBklGU7mkVRs2hZQHaHa?cb=thfvnext&w=564&h=564&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#f0f0f0' },
        { id: 7,  nom: 'Mangues',           categorie: 'Fruits',           prix: '1 000 FCFA', prixAncien: null,         note: 5, avis: 51, badge: 'BIO',   image: 'https://tse3.mm.bing.net/th/id/OIP.Rp4HPfQ2h83hy83-7FmtawHaEK?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#ffe0c0' },
        { id: 8,  nom: 'Haricots verts',    categorie: 'Légumes',          prix: '900 FCFA',   prixAncien: null,         note: 3, avis: 11, badge: null,    image: 'https://th.bing.com/th?id=OIF.OG00%2fbBVRy1Ie20otRDn7Q&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#e8f4dc' },
        { id: 9,  nom: 'Ananas frais',      categorie: 'Fruits',           prix: '1 100 FCFA', prixAncien: null,         note: 5, avis: 44, badge: 'BIO',   image: 'https://tse3.mm.bing.net/th/id/OIP.syXBW3cRaDlHiDhLJwpCWgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#fff3c0' },
        { id: 10, nom: 'Gombo frais',       categorie: 'Légumes',          prix: '700 FCFA',   prixAncien: null,         note: 4, avis: 22, badge: null,    image: 'https://tse2.mm.bing.net/th/id/OIP.FsH3z-lbN6BiIwx80J0HGwHaD4?rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#d4edda' },
        { id: 11, nom: 'Piment Frais',      categorie: 'Légumes',          prix: '400 FCFA',   prixAncien: null,         note: 4, avis: 33, badge: 'BIO',   image: 'https://tse1.mm.bing.net/th/id/OIP.u9v71LRvtsrsCyLw7wF_ygHaEd?rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#ffd6d6' },
        { id: 12, nom: 'Papayes',           categorie: 'Fruits',           prix: '1 300 FCFA', prixAncien: '1 600 FCFA', note: 4, avis: 29, badge: 'PROMO', image: 'https://tse2.mm.bing.net/th/id/OIP.rhE0b-hNmKzgC3SqRG4FMwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#ffe8b0' },
        { id: 13, nom: 'Manioc',            categorie: 'Céréales',         prix: '850 FCFA',   prixAncien: null,         note: 3, avis: 17, badge: null,    image: 'https://tse1.explicit.bing.net/th/id/OIP.q4gMj3C7Yo--GWiyhXJKywHaD-?w=500&h=268&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#f5f0e0' },
        { id: 14, nom: 'Ignames',           categorie: 'Céréales',         prix: '1 400 FCFA', prixAncien: null,         note: 4, avis: 26, badge: 'BIO',   image: 'https://www.aucoeurdessols.fr/wp-content/uploads/2025/08/Igname.jpg', bgColor: '#e8d5b0' },
        { id: 15, nom: 'Concombres',        categorie: 'Légumes',          prix: '600 FCFA',   prixAncien: null,         note: 4, avis: 38, badge: 'BIO',   image: 'https://tse1.mm.bing.net/th/id/OIP.sV51GcfWBkUQBQyX3vLTpwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#d0f0d0' },
        { id: 16, nom: 'Pastèque',          categorie: 'Fruits',           prix: '2 500 FCFA', prixAncien: '3 000 FCFA', note: 5, avis: 71, badge: 'PROMO', image: 'https://tse1.mm.bing.net/th/id/OIP.YrHuK1rmwAdjtLXEW9RkIgHaE7?w=626&h=417&rs=1&pid=ImgDetMain&o=7&rm=3', bgColor: '#ffe0e8' },
    ],

    stats: [
        { valeur: '200+',   label: 'Agriculteurs partenaires' },
        { valeur: '15 ans', label: "D'expérience"             },
        { valeur: '5 000+', label: 'Clients satisfaits'       },
    ],

    temoignages: [
        { nom: 'Marie Ngono',   role: 'Cliente fidèle', note: 5, texte: 'Des produits toujours frais et de qualité. Je commande chaque semaine !'         },
        { nom: 'Paul Atangana', role: 'Chef cuisinier', note: 5, texte: 'Les légumes bio de Gren Market ont transformé ma cuisine. Qualité irréprochable.' },
        { nom: 'Sophie Mvondo', role: 'Nutritionniste', note: 4, texte: 'Je recommande à tous mes patients. Des produits sains, locaux et abordables.'     },
    ],

    articles: [
        { titre: 'Comment choisir ses légumes bio ?', image: 'https://th.bing.com/th/id/R.3dbb2c6c2017e9b3eb7f574ae9e97580?rik=7HH48n6JwWeEhA&riu=http%3a%2f%2fpaniersbiosaguenay.com%2fwp-content%2fuploads%2f2014%2f02%2fDSC_1334-e1394647513180.jpg&ehk=8T3ESkd3x2E%2blvDPUkj22F3XN6DFkdc8GY7CALWja6Y%3d&risl=&pid=ImgRaw&r=0', tag: 'Conseils',  tagColor: '#5a9e1a', date: '12 Avr 2026', auteur: 'Equipe Gren', extrait: 'Quelques astuces pour bien sélectionner vos légumes au marché ou en ligne.' },
        { titre: 'Les bienfaits du maïs local',        image: 'https://i.pinimg.com/originals/c7/f1/a7/c7f1a7ec3a52e2d37ab60a4e4a724e3b.jpg',            tag: 'Nutrition', tagColor: '#f5a623', date: '05 Avr 2026', auteur: 'Dr. Nkomo',   extrait: 'Le maïs camerounais est riche en fibres et en nutriments essentiels.'     },
        { titre: 'Agriculture durable au Cameroun',    image: 'https://www.hangar-agricole.fr/wp-content/uploads/2025/03/infrastructures-durables-en-agriculture.jpg', tag: 'Actualité', tagColor: '#3d7010', date: '28 Mar 2026', auteur: 'Equipe Gren', extrait: 'Zoom sur les initiatives locales qui transforment le secteur agricole.'     },
    ],

    telephone: '+237 699 111 222',
    adresse: 'Yaoundé, Marché Mfoundi',
}

export const mockBoutique = {
    logo: 'https://chatgpt.com/s/m_69fde0dc62a481919f147c531ffa856a',
    couleurPrincipale: '#FF3B00',
    nomBoutique: 'Strerr',
    nomSite: 'Strerr',

    heroTitre: 'New Season Collection\nTrendy Fashion for Every Mood',
    heroDesc: 'Découvrez notre nouvelle collection avec des styles pour toutes les occasions.',
    heroImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80',

    // Footer colors
    footerBg: '#1a2e0d',
    footerColor: '#dddddd',

    produits: [
        { id: 1, nom: 'Floral Dress', categorie: 'Women', prix: '$38.00', prixAncien: '$48.00', note: 4, badge: 'SALE', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80' },
        { id: 2, nom: 'Floral Dress', categorie: 'Women', prix: '$38.00', prixAncien: '$48.00', note: 4, badge: 'SALE', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80' },
    ],

    categories: [
        { id: 'women',       label: 'Women',       image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80', count: 36 },
        { id: 'men',         label: 'Men',         image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&q=80', count: 28 },
        { id: 'kids',        label: 'Kids',        image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80', count: 14 },
        { id: 'shoes',       label: 'Shoes',       image: 'https://images.unsplash.com/photo-1528701800489-20be9c1d4a2c?w=600&q=80', count: 22 },
        { id: 'accessories', label: 'Accessories', image: 'https://images.unsplash.com/photo-1511551203528-9a24350a5771?w=600&q=80', count: 19 },
        { id: 'sale',        label: 'Sale',        image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&q=80', count: 12 },
    ],

    telephone: '+1234567890',
    email: 'stylaura@example.com',
    adresse: 'Paris, France',
}