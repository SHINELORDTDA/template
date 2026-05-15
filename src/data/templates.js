import * as mockData from './mockData'

import RestaurantTemplate1 from '../templates/templates_restaurant/Index'
import AlimentationTemplate1 from '../templates/template_alimentation/Index'
import  BoutiqueTemplate1 from '../templates/template_boutique/index.jsx'

export const TEMPLATES = [
  {
    id: 'restaurant-1',
    categorie: 'Restaurant',
    nom: 'Le Classique',
    composant: RestaurantTemplate1,
    mockData: mockData.mockRestaurant,
  },
  {
    id: 'alimentation-1',
    categorie: 'Alimentation',
    nom: 'Gren Market',
    composant: AlimentationTemplate1,
    mockData: mockData.mockAlimentation,
  },
  {
    id: 'boutique-1',
    categorie: 'Boutique',
    nom: 'Vitrine',
    composant: BoutiqueTemplate1,
    mockData: mockData.mockBoutique,
  }
]