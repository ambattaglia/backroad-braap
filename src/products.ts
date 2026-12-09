export type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
  badge?: string
  color: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'The Backroad Hoodie',
    category: 'Apparel',
    price: 58,
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85',
    badge: 'BEST SELLER',
    color: 'Sand / Black',
  },
  {
    id: 2,
    name: 'Braap Trail Cap',
    category: 'Headwear',
    price: 32,
    image:
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85',
    color: 'Washed Olive',
  },
  {
    id: 3,
    name: 'Ride More Tee',
    category: 'Apparel',
    price: 34,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85',
    badge: 'NEW',
    color: 'Vintage Cream',
  },
  {
    id: 4,
    name: 'Off-Road Club Crew',
    category: 'Apparel',
    price: 52,
    image:
      'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=85',
    color: 'Coal',
  },
  {
    id: 5,
    name: 'Little Braaper Tee',
    category: 'Youth',
    price: 26,
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=85',
    badge: 'YOUTH',
    color: 'Natural',
  },
  {
    id: 6,
    name: 'Backroad Canvas Tote',
    category: 'Accessories',
    price: 28,
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85',
    color: 'Trail Tan',
  },
]

export const collections = [
  {
    name: 'Trail-tested layers',
    tag: 'APPAREL',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85',
    className: 'collection-card--apparel',
  },
  {
    name: 'Top it off',
    tag: 'HEADWEAR',
    image:
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=85',
    className: 'collection-card--headwear',
  },
  {
    name: 'Start ’em young',
    tag: 'YOUTH GEAR',
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=85',
    className: 'collection-card--youth',
  },
]
