export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: string;
  condition: string;
  image: string;
  seller: string;
}

export interface Category {
  id: number;
  name: string;
  count: number;
  image: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: 'Sacs & Maroquinerie',
    count: 1240,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
  },
  {
    id: 2,
    name: 'Horlogerie',
    count: 586,
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
  },
  {
    id: 3,
    name: 'Bijoux',
    count: 892,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
  },
  {
    id: 4,
    name: 'Mode Vintage',
    count: 2104,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
  },
  {
    id: 5,
    name: 'Chaussures',
    count: 743,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
  },
  {
    id: 6,
    name: 'Parfums',
    count: 318,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Sac Classique Quilted',
    brand: 'Chanel',
    price: 4200,
    category: 'Sacs',
    condition: 'Excellent',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
    seller: 'Atelier Paris',
  },
  {
    id: 2,
    name: 'Chronographe Or & Acier',
    brand: 'Rolex',
    price: 12500,
    category: 'Montres',
    condition: 'Comme neuf',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
    seller: 'Horloger Lyon',
  },
  {
    id: 3,
    name: 'Collier Perles & Diamants',
    brand: 'Cartier',
    price: 3800,
    category: 'Bijoux',
    condition: 'Très bon',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    seller: 'Bijou Rare',
  },
  {
    id: 4,
    name: 'Escarpins Vernis Iconiques',
    brand: 'Louboutin',
    price: 650,
    category: 'Chaussures',
    condition: 'Bon',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
    seller: 'Mode Vintage 75',
  },
  {
    id: 5,
    name: 'Sac Birkin Heritage',
    brand: 'Hermès',
    price: 18900,
    category: 'Sacs',
    condition: 'Excellent',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
    seller: 'Maison Prestige',
  },
  {
    id: 6,
    name: 'Bague Solitaire Platine',
    brand: 'Tiffany',
    price: 5600,
    category: 'Bijoux',
    condition: 'Comme neuf',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    seller: 'Joaillerie Nord',
  },
  {
    id: 7,
    name: 'Manteau Cachemire Vintage',
    brand: 'Max Mara',
    price: 890,
    category: 'Mode',
    condition: 'Très bon',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
    seller: 'Vestiaire Soft',
  },
  {
    id: 8,
    name: 'Parfum Collector Edition',
    brand: 'Chanel',
    price: 320,
    category: 'Parfums',
    condition: 'Neuf',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
    seller: 'Essence Rare',
  },
];

export const steps = [
  {
    id: 1,
    title: 'Publiez',
    text: 'Créez votre annonce avec photos, description et authentification.',
  },
  {
    id: 2,
    title: 'Échangez',
    text: 'Discutez en toute sécurité via la messagerie intégrée.',
  },
  {
    id: 3,
    title: 'Payez',
    text: 'Paiement protégé, commission transparente, reversement garanti.',
  },
  {
    id: 4,
    title: 'Recevez',
    text: "Suivi d'expédition et confirmation à la livraison.",
  },
];

export const navLinks = [
  { label: 'Découvrir', href: '#collections' },
  { label: 'Nouveautés', href: '#selections' },
  { label: 'Vendre', href: '#vendre' },
  { label: 'Comment ça marche', href: '#processus' },
];
