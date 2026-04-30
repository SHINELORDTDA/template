import * as mockData from './mockData'
import RestaurantTemplate1 from '../templates/templates_restaurant/Index'
import AlimentationTemplate1 from '../templates/template_alimentation/Index'
import FastFoodTemplate from '../templates/templates_restaurant1/Index'
export const TEMPLATES = [
  {
    id: 'restaurant-1',
    categorie: 'Restaurant',
    nom: 'Le Classique',
    apercu: 'https://placehold.co/400x250?text=Restaurant',
    composant: RestaurantTemplate1,
    mockData: mockData.mockRestaurant,
  },
  {
    id: 'restaurant-2',
    categorie: 'Restaurant',
    nom: 'Street Food',
    apercu: 'https://placehold.co/400x250?text=FastFood',
    composant: RestaurantTemplate1,
    mockData: mockData.mockRestaurant1,
  },
  {
    id: 'alimentation-1',
    categorie: 'Alimentation',
    nom: 'Gren Market',
    apercu: 'https://placehold.co/400x250?text=Alimentation',
    composant: AlimentationTemplate1,
    mockData: mockData.mockAlimentation,
  },
  {
    id: 'boutique-1',
    categorie: 'Boutique',
    nom: 'Vitrine Boutique',
    apercu: 'https://placehold.co/400x250?text=Boutique',
    composant: null,
    mockData: mockData.mockBoutique,
  },
  {
    id: 'shopping-1',
    categorie: 'Shopping',
    nom: 'Galerie Shopping',
    apercu: 'https://placehold.co/400x250?text=Shopping',
    composant: null,
    mockData: mockData.mockShopping,
  },
  {
    id: 'supermarche-1',
    categorie: 'Supermarché',
    nom: 'Supermarché Local',
    apercu: 'https://placehold.co/400x250?text=Supermarch%C3%A9',
    composant: null,
    mockData: mockData.mockSupermarche,
  },
  {
    id: 'shopping-1-1',
    categorie: 'Boutique',
    nom: 'Bouttique Local',
    apercu: 'https://placehold.co/400x250?text=Supermarch%C3%A9',
    composant: null,

  },



]