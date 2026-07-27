export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  tag?: string
  image?: string
}

export const signaturePizzas: MenuItem[] = [
  {
    id: 'big-fat-cheese',
    name: 'The Big Fat Cheese',
    description: 'A three-cheese blend piled on thick dough, stretched to the absolute limit',
    price: 220,
    tag: 'Best Seller',
  },
  {
    id: 'pepperoni-stacked',
    name: 'Pepperoni Stacked',
    description: 'Double pepperoni, extra mozzarella, on our signature thick square crust',
    price: 250,
    tag: "Chef's Pick",
  },
  {
    id: 'crispy-chicken-stretch',
    name: 'Crispy Chicken Stretch',
    description: 'Crispy chicken bites, garlic mozzarella base, a pull that never quits',
    price: 240,
  },
]

export const alsoOnMenu: MenuItem[] = [
  {
    id: 'four-cheese',
    name: 'Four Cheese',
    description: 'Mozzarella, gorgonzola, parmesan, ricotta',
    price: 210,
  },
  {
    id: 'veggie-garden',
    name: 'Veggie Garden',
    description: 'Peppers, corn, olives, mushroom, rocket',
    price: 180,
  },
  {
    id: 'chicken-bbq',
    name: 'Chicken BBQ',
    description: 'Grilled chicken, BBQ sauce, red onion, mozzarella',
    price: 230,
  },
  {
    id: 'crinkle-fries',
    name: 'Crinkle Fries',
    description: 'Golden and crispy, served with dips',
    price: 55,
  },
  {
    id: 'coleslaw',
    name: 'Coleslaw',
    description: 'Fresh, creamy, made daily',
    price: 35,
  },
  {
    id: 'garlic-mustard-dip',
    name: 'Garlic Mustard Dip',
    description: 'Our house sauce, sharp and addictive',
    price: 25,
  },
]

export const stats = [
  { value: 500, suffix: 'g', label: 'Cheese per pie' },
  { value: 12, suffix: '"', label: 'Average cheese pull' },
  { value: 24, suffix: 'h', label: 'Slow-proofed dough' },
  { value: 100, suffix: '%', label: 'No apologies' },
]
