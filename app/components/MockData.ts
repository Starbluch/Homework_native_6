export type Product = {
  id: string;
  category: string;
  name: string;
  image: any;
  originalPrice?: string;
  currentPrice: string;
  largePrice?: string;
  activeSize: number;
  featured?: boolean;
  info?: string;
  smallWeight?: string;
  largeWeight?: string;
};

const standardSmallWeight = '450 g';
const standardLargeWeight = '680 g';

const initialProductList: Product[] = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      category: 'pizza',
      name: 'Spicy Salami',
      featured: true,
      image: require('../../assets/images/homeScreen/paperoni.png'),
      originalPrice: '$14.99',
      currentPrice: '$9.99',
      largePrice:'$12.99',
      info: 'Traditional Italian flatbread topped with premium cheese and flavorful salami slices.',
      activeSize: 32,
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      category: 'pizza',
      name: 'Cheese Delight',
      featured: false,
      image:require('../../assets/images/homeScreen/pizza-margarita.png'),
      originalPrice: '$12.99',
      currentPrice: '$8.99',
      info: 'Savory flatbread featuring authentic Italian cheese blend. Perfect harmony of taste and tradition.',
      largePrice:'$10.99',
      activeSize: 32,
    },
  
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      category: 'pizza',
      name: 'Garden Fresh',
      featured: true,
      image:require('../../assets/images/homeScreen/pizza-vegetarian.png'),
      originalPrice: '$15.99',
      currentPrice: '$10.99',
      largePrice:'$12.99',
      activeSize: 32,
      info: 'Wholesome Mediterranean creation loaded with fresh vegetables, aromatic mushrooms, colorful bell peppers, sweet onions, and premium olives.',
    },
  
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d73',
      category: 'pizza',
      name: 'Milano Classic',
      featured: true,
      image:require('../../assets/images/homeScreen/pizza-Salami.png'),
      originalPrice: '$11.99',
      currentPrice: '$9.99',
      largePrice:'$11.99',
      activeSize: 32,
      info: 'Authentic recipe combining rich tomato foundation, premium cured meat, melted cheese, aromatic garlic blend, and fragrant herbs. ',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d74',
      category: 'pizza',
      name: 'Neapolitan Supreme',
      featured: false,
      image:require('../../assets/images/homeScreen/pizza-Neopolitana.png'),
      originalPrice: '$13.99',
      currentPrice: '$10.99',
      largePrice:'$11.99',
      activeSize: 32,
      info: 'Signature blend featuring ripe tomatoes, creamy cheese, savory mushrooms, quality ham, and Italian seasonings.',
    },
  
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d82',
      category: 'pizza',
      name: 'Ocean Treasures',
      featured: false,
      image:require('../../assets/images/homeScreen/seafood-pizza.png'),
      originalPrice: '$19.99',
      currentPrice: '$17.99',
      largePrice:'$19.99',
      activeSize: 32,
      info: 'Exquisite Mediterranean specialty featuring premium seafood selection, tender salmon, fresh mussels, succulent squid, zesty lemon, aromatic basil blend, and signature tomato base.',
    },
  
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d35',
      category: 'pizza',
      name: 'Nordic Delicacy',
      featured: true,
      image:require('../../assets/images/homeScreen/pizza-smoked-salmon.png'),
      originalPrice: '$18.99',
      currentPrice: '$16.99',
      largePrice:'$18.99',
      activeSize: 32,
      info: 'Refined creation with aromatic herb sauce, premium smoked fish, and artisan cheese blend.',
    },
  
    {
      id: 'bd7acbea-c2b2-46c2-aed5-3ad53abb28ba',
      category: 'pizza',
      name: 'Tropical Paradise',
      featured: false,
      image:require('../../assets/images/homeScreen/hawaiian-pizza.png'),
      originalPrice: '$15.99',
      currentPrice: '$10.99',
      largePrice:'$12.99',
      activeSize: 32,
      info: 'Exotic combination with signature sauce, tender poultry, sweet tropical fruit, fresh tomatoes, and double cheese layer.',
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-5ad53abb2836',
      category: 'pizza',
      name: 'Sweet Chili Chicken',
      featured: false,
      image:require('../../assets/images/homeScreen/spajsi-kurka-pizza.png'),
      originalPrice: '$16.99',
      currentPrice: '$13.99',
      largePrice:'$15.99',
      activeSize: 32,
      info: 'Flavorful fusion with tangy tomato foundation, stretchy cheese, grilled poultry, golden corn kernels, and spicy-sweet chili glaze.',
    },
    {
      id: '58694a0f-3da1-471f-bd96-135571e29d25',
      category: 'pizza',
      name: 'Quattro Formaggio',
      featured: false,
      image:require('../../assets/images/homeScreen/pizza-fourchees.png'),
      originalPrice: '$18.99',
      currentPrice: '$16.99',
      largePrice:'$18.99',
      activeSize: 32,
      info: 'Gourmet selection showcasing blue-veined specialty, tender soft variety (Swiss or French), smooth cream type, and aged hard cheese (Italian grated).',
    },
  
  
];


export const productsData: Product[] = initialProductList.map((product) => ({
  ...product,
  smallWeight: product.smallWeight ?? standardSmallWeight,
  largeWeight: product.largeWeight ?? standardLargeWeight,
}));

const additionalProductList: Product[] = [
 {
   id: '58694a0f-3da1-471f-bd96-146932e29d94',
   category: 'pizza',
   name: 'Roman Emperor',
   featured: true,
   image: require('../../assets/images/homeScreen/pizza-caesar.png'),
   originalPrice: '$15.99',
   currentPrice: '$12.99',
   largePrice:'$14.99',
   activeSize: 32,
   info: 'Royal creation with tender poultry breast, dual cheese blend, quail eggs, ripe tomatoes, crisp lettuce, Provencal herbs, and creamy white sauce.',
  },
  {
    id: '58694a0f-3da1-471f-bd96-146971e29d25',
    category: 'pizza',
    name: 'Classic Margherita',
    featured: false,
    image: require('../../assets/images/homeScreen/pizza-margarita.png'),
    originalPrice: '$14.99',
    currentPrice: '$11.99',
    largePrice:'$13.99',
    activeSize: 32,
    info: 'Timeless favorite with premium cheese, vine-ripened tomatoes, and traditional red sauce.',
  },
  {
    id: '58694a0f-3da1-471f-bd25-12571e45d36',
    category: 'pizza',
    name: 'Smoky BBQ Feast',
    featured: true,
    image: require('../../assets/images/homeScreen/pizza-bbq.png'),
    originalPrice: '$16.99',
    currentPrice: '$13.99',
    largePrice:'$15.99',
    activeSize: 32,
    info: 'Hearty masterpiece with tangy barbecue glaze, melted cheese, cured ham, crispy bacon, gourmet sausages, caramelized mushrooms, tangy pickles, premium olives, and fresh herbs.',
  },

  {
    id: '58294a0f-5da1-221f-bd26-148961e29p46',
    category: 'pizza',
    name: 'Five Cheese Wonder',
    featured: false,
    image: require('../../assets/images/homeScreen/pizza-5syrov.png'),
    originalPrice: '$19.99',
    currentPrice: '$17.99',
    largePrice:'$19.99',
    activeSize: 32,
    info: 'Decadent cheese lover dream featuring stretched mozzarella, aged parmesan, tangy blue variety, sharp cheddar slices, crumbled feta, all on velvety cream foundation.',
  },

  {
    id: '5825a0f-3da5-471f-bd25-185571e29d63',
    category: 'pizza',
    name: 'Carbonara Supreme',
    featured: true,
    image: require('../../assets/images/homeScreen/karbonara-pizza.png'),
    originalPrice: '$14.99',
    currentPrice: '$12.99',
    largePrice:'$14.99',
    activeSize: 32,
    info: 'Sophisticated blend with silky cream base, premium cheese, aromatic rosemary, crispy bacon, soft-boiled egg, grated parmesan, briny capers, and cherry tomatoes.',
  },


]

export const extendedProductsData: Product[] = additionalProductList.map((product) => ({
  ...product,
  smallWeight: product.smallWeight ?? standardSmallWeight,
  largeWeight: product.largeWeight ?? standardLargeWeight,
}));



export const veggieExtras = [
  {
    id: '1',
    name: 'Fresh Mushrooms',
    image: require('../../assets/images/pizzaToppings/vegetables/mushrooms.jpg'),
    price: '$1.29',
    weight:'50 g'
  },
  {
    id: '2',
    name: 'Rocket Leaves',
    image: require('../../assets/images/pizzaToppings/vegetables/arugula.jpg'),
    price: '$1.99',
    weight:'50 g'
  },
  {
    id: '3',
    name: 'Black Olives',
    image: require('../../assets/images/pizzaToppings/vegetables/olives.jpg'),
    price: '$1.10',
    weight:'50 g'
  },
  {
    id: '4',
    name: 'Bell Peppers',
    image: require('../../assets/images/pizzaToppings/vegetables/peppers.jpg'),
    price: '$1.50',
    weight:'50 g'
  },
  {
    id: '5',
    name: 'Sweet Corn',
    image: require('../../assets/images/pizzaToppings/vegetables/corn.jpg'),
    price: '$1.25',
    weight:'50 g'
  },
  {
    id: '6',
    name: 'Pickled Cucumber',
    image: require('../../assets/images/pizzaToppings/vegetables/cucumber.jpg'),
    price: '$1.15',
    weight:'50 g'
  },
  {
    id: '7',
    name: 'Red Onion',
    image: require('../../assets/images/pizzaToppings/vegetables/onion.jpg'),
    price: '$0.99',
    weight:'50 g'
  },

]

export const meatToppings = [
  {
    id: '8',
    name: 'Crispy Bacon',
    image: require('../../assets/images/pizzaToppings/meats/bacon.jpg'),
    price: '$2',
    weight:'50 g'
  },
  {
    id: '9',
    name: 'Grilled Chicken',
    image: require('../../assets/images/pizzaToppings/meats/chicken.jpg'),
    price: '$1.40',
    weight:'50 g'
  },
  {
    id: '10',
    name: 'Premium Ham',
    image: require('../../assets/images/pizzaToppings/meats/ham.jpg'),
    price: '$1.80',
    weight:'50 g'
  },
  {
    id: '11',
    name: 'Spicy Pepperoni',
    image: require('../../assets/images/pizzaToppings/meats/pepperoni.jpg'),
    price: '$1.70',
    weight:'50 g'
  },
  {
    id: '12',
    name: 'Italian Salami',
    image: require('../../assets/images/pizzaToppings/meats/salami.jpg'),
    price: '$1.70',
    weight:'50 g'
  },
  {
    id: '13',
    name: 'Smoked Sausage',
    image: require('../../assets/images/pizzaToppings/meats/smoked-sausage.jpg'),
    price: '$1.80',
    weight:'50 g'
  },

]


// export const mockCheese = [
//   {
//     id: '14',
//     title: ' Feta',
//     image: require('../../assets/images/pizzaToppings/cheese/feta.jpg'),
//     price: '$1.20',
//     weight:'50 g'
//   },
//   {
//     id: '15',
//     title: 'Blue-cheese',
//     image: require('../../assets/images/pizzaToppings/cheese/blue-cheese.jpg'),
//     price: '$1.99',
//     weight:'50 g'
//   },
//   {
//     id: '16',
//     title: 'Mozzarella',
//     image: require('../../assets/images/pizzaToppings/cheese/mozzarella.jpg'),
//     price: '$1.30',
//     weight:'50 g'
//   },
//   {
//     id: '17',
//     title: 'Parmesan ',
//     image: require('../../assets/images/pizzaToppings/cheese/parmesan.jpg'),
//     price: '$1.99',
//     weight:'50 g'
//   },
//   {
//     id: '18',
//     title: ' Maasdam',
//     image: require('../../assets/images/pizzaToppings/cheese/maasdam.jpg'),
//     price: '$1.80',
//     weight:'50 g'
//   },
//   {
//     id: '19',
//     title: 'Feta-greek ',
//     image: require('../../assets/images/pizzaToppings/cheese/feta-greek.jpg'),
//     price: '$1.15',
//     weight:'50 g'
//   },

// ]

// export const mockFish = [
//   {
//     id: '20',
//     title: ' Salmon',
//     image: require('../../assets/images/pizzaToppings/fish/salmon.jpg'),
//     price: '$2.35',
//     weight:'50 g'
//   },
//   {
//     id: '21',
//     title: 'Shrimps',
//     image: require('../../assets/images/pizzaToppings/fish/shrimps.jpg'),
//     price: '$2.50',
//     weight:'50 g'
//   },
//   {
//     id: '22',
//     title: ' Crab-stick',
//     image: require('../../assets/images/pizzaToppings/fish/crab-stick.jpg'),
//     price: '$2.15',
//     weight:'50 g'
//   },

// ]

// export const mockDrinks = [
//   {
//     id: '23',
//     type: 'drink',
//     title: ' Pepsi',
//     image: require('../../assets/images/drinkScreen/pepsi.jpg'),
//     price: '$2.35',
//     volume:'1 l'
//   },
//   {
//     id: '24',
//     title: 'Redbull',
//     type: 'drink',
//     image: require('../../assets/images/drinkScreen/redbull.jpg'),
//     price: '$2.50',
//     volume:'0.5 l'
//   },
//   {
//     id: '25',
//     title: ' Schweppes tangerine',
//     type: 'drink',
//     image: require('../../assets/images/drinkScreen/schweppes.jpg'),
//     price: '$2.15',
//     volume:'0.33 l'
//   },
//   {
//     id: '26',
//     title: ' Schweppes lemon',
//     type: 'drink',
//     image: require('../../assets/images/drinkScreen/schweppes-lemon.jpg'),
//     price: '$2.15',
//     volume:'0.75 l'
//   },
//   {
//     id: '27',
//     type: 'drink',
//     title: ' Chupa Chups Orange',
//     image: require('../../assets/images/drinkScreen/chupaChups.jpg'),
//     price: '$2.15',
//     volume:'0.345 l'
//   },
//   // {
//   //   id: '28',
//   //   title: ' Chupa Chups Grape',
//   //   image: require('../images/drinkScreen/chupaChup.jpg'),
//   //   price: '$2.15',
//   //   weight:'0.345 l'
//   // },
//   {
//     id: '29',
//     type: 'drink',
//     title: ' Borjomi',
//     image: require('../../assets/images/drinkScreen/borjomi.jpg'),
//     price: '$2.15',
//     volume:'0.5 l'
//   },
//   {
//     id: '30',
//     type: 'drink',
//     title: ' Morshynska low carbonated',
//     image: require('../../assets/images/drinkScreen/morshinskaya-slab-gaz.jpg'),
//     price: '$2.15',
//     volume:'0.75 l'
//   },
//   {
//     id: '31',
//     type: 'drink',
//     title: ' Morshynska non-carbonated',
//     image: require('../../assets/images/drinkScreen/morshinskay.jpg'),
//     price: '$2.15',
//     volume:'0.75 l'
//   },




// ]
