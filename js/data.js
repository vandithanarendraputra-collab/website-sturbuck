'use strict';

window.STARBUCKS_DATA = {
  heroDrinks: [
    {
      id: 'hero-mocha',
      name: 'FRAPPUCCINO COFFEE DELIGHT',
      shortName: 'Mocha Frappuccino',
      desc: 'Indulge in the perfect blend of coffee and ice — the Frappuccino is your cool coffee escape. Elevate your coffee moment with a creamy, icy Frappuccino delight.',
      price: 8.6,
      image: 'assets/images/starbucks/frapp-mocha.png'
    },
    {
      id: 'hero-caramel',
      name: 'CARAMEL CRUNCH FRAPPUCCINO',
      shortName: 'Caramel Frappuccino',
      desc: 'Rich buttery caramel syrup blended with coffee, milk, and ice, finished with velvety whipped cream and dual caramel-mocha drizzle.',
      price: 8.9,
      image: 'assets/images/starbucks/frapp-caramel.png'
    },
    {
      id: 'hero-vanilla',
      name: 'VANILLA BEAN CREME FRAPP',
      shortName: 'Vanilla Bean Frappuccino',
      desc: 'Smooth and creamy blend of Madagascar vanilla bean, milk, and ice topped with whipped cream for a refreshing sweet classic.',
      price: 7.8,
      image: 'assets/images/starbucks/frapp-vanilla.png'
    }
  ],

  categories: {
    drinks: [
      {
        id: 'caramel-latte',
        name: 'CARAMEL LATTE',
        basePrice: 6.8,
        image: 'assets/images/starbucks/frapp-caramel.png',
        options: [
          { key: 'milk', label: 'MILK', choice: 'Oat Milk', delta: 0.7 },
          { key: 'cream', label: 'CREAM', choice: 'Whipped', delta: 0.5 },
          { key: 'toppings', label: 'TOPPINGS', choice: 'Caramel', delta: 0.6 }
        ]
      },
      {
        id: 'mocha-frapp',
        name: 'MOCHA FRAPP',
        basePrice: 8.6,
        image: 'assets/images/starbucks/frapp-mocha.png',
        options: [
          { key: 'milk', label: 'MILK', choice: 'Whole Milk', delta: 0.5 },
          { key: 'cream', label: 'CREAM', choice: 'Sweet Foam', delta: 0.8 },
          { key: 'toppings', label: 'TOPPINGS', choice: 'Mocha Chips', delta: 0.7 }
        ]
      },
      {
        id: 'vanilla-bean',
        name: 'VANILLA BEAN',
        basePrice: 7.5,
        image: 'assets/images/starbucks/frapp-vanilla.png',
        options: [
          { key: 'milk', label: 'MILK', choice: 'Almond', delta: 0.7 },
          { key: 'cream', label: 'CREAM', choice: 'Whipped', delta: 0.5 },
          { key: 'toppings', label: 'TOPPINGS', choice: 'Vanilla Dust', delta: 0.5 }
        ]
      },
      {
        id: 'hazelnut-brew',
        name: 'HAZELNUT BREW',
        basePrice: 7.2,
        image: 'assets/images/starbucks/frapp-caramel.png',
        options: [
          { key: 'milk', label: 'MILK', choice: 'Soy Milk', delta: 0.6 },
          { key: 'cream', label: 'CREAM', choice: 'Cold Foam', delta: 0.8 },
          { key: 'toppings', label: 'TOPPINGS', choice: 'Hazelnut', delta: 0.6 }
        ]
      }
    ],

    food: [
      {
        id: 'butter-croissant',
        name: 'BUTTER CROISSANT',
        basePrice: 4.5,
        image: 'assets/images/starbucks/croissant.png',
        options: [
          { key: 'warm', label: 'WARMING', choice: 'Warmed', delta: 0.0 },
          { key: 'spread', label: 'SPREAD', choice: 'Salted Butter', delta: 0.5 },
          { key: 'extra', label: 'EXTRA', choice: 'Honey Drizzle', delta: 0.6 }
        ]
      },
      {
        id: 'almond-croissant',
        name: 'ALMOND PASTRY',
        basePrice: 5.2,
        image: 'assets/images/starbucks/croissant.png',
        options: [
          { key: 'warm', label: 'WARMING', choice: 'Warmed', delta: 0.0 },
          { key: 'spread', label: 'FILLING', choice: 'Frangipane', delta: 0.6 },
          { key: 'extra', label: 'TOPPING', choice: 'Toasted Almond', delta: 0.5 }
        ]
      },
      {
        id: 'choco-croissant',
        name: 'CHOCO CROISSANT',
        basePrice: 4.9,
        image: 'assets/images/starbucks/croissant.png',
        options: [
          { key: 'warm', label: 'WARMING', choice: 'Warmed', delta: 0.0 },
          { key: 'spread', label: 'FILLING', choice: 'Dark Cocoa', delta: 0.6 },
          { key: 'extra', label: 'TOPPING', choice: 'Powder Sugar', delta: 0.4 }
        ]
      },
      {
        id: 'cheese-danish',
        name: 'CHEESE DANISH',
        basePrice: 4.7,
        image: 'assets/images/starbucks/croissant.png',
        options: [
          { key: 'warm', label: 'WARMING', choice: 'Warmed', delta: 0.0 },
          { key: 'spread', label: 'GLAZE', choice: 'Vanilla Glaze', delta: 0.5 },
          { key: 'extra', label: 'PAIRING', choice: 'Espresso Shot', delta: 1.0 }
        ]
      }
    ],

    athome: [
      {
        id: 'pike-place-bag',
        name: 'PIKE PLACE ROAST',
        basePrice: 14.5,
        image: 'assets/images/starbucks/coffee-bag.svg',
        options: [
          { key: 'grind', label: 'GRIND', choice: 'Whole Bean', delta: 0.0 },
          { key: 'size', label: 'WEIGHT', choice: '500g Bag', delta: 5.0 },
          { key: 'roast', label: 'NOTES', choice: 'Cocoa Praline', delta: 0.0 }
        ]
      },
      {
        id: 'veranda-blend',
        name: 'VERANDA BLEND',
        basePrice: 15.0,
        image: 'assets/images/starbucks/coffee-bag.svg',
        options: [
          { key: 'grind', label: 'GRIND', choice: 'Espresso', delta: 0.0 },
          { key: 'size', label: 'WEIGHT', choice: '500g Bag', delta: 5.0 },
          { key: 'roast', label: 'NOTES', choice: 'Blonde Mellow', delta: 0.0 }
        ]
      },
      {
        id: 'sumatra-dark',
        name: 'SUMATRA DARK',
        basePrice: 15.8,
        image: 'assets/images/starbucks/coffee-bag.svg',
        options: [
          { key: 'grind', label: 'GRIND', choice: 'French Press', delta: 0.0 },
          { key: 'size', label: 'WEIGHT', choice: '500g Bag', delta: 5.5 },
          { key: 'roast', label: 'NOTES', choice: 'Earthy Bold', delta: 0.0 }
        ]
      },
      {
        id: 'espresso-roast',
        name: 'ESPRESSO ROAST',
        basePrice: 16.0,
        image: 'assets/images/starbucks/coffee-bag.svg',
        options: [
          { key: 'grind', label: 'GRIND', choice: 'Fine Grind', delta: 0.0 },
          { key: 'size', label: 'WEIGHT', choice: '500g Bag', delta: 5.5 },
          { key: 'roast', label: 'NOTES', choice: 'Caramelly', delta: 0.0 }
        ]
      }
    ],

    merchandise: [
      {
        id: 'emerald-tumbler',
        name: 'EMERALD TUMBLER',
        basePrice: 24.0,
        image: 'assets/images/starbucks/tumbler.svg',
        options: [
          { key: 'size', label: 'SIZE', choice: 'Venti 24oz', delta: 4.0 },
          { key: 'straw', label: 'ACCESSORY', choice: 'Metal Straw', delta: 2.5 },
          { key: 'gift', label: 'WRAP', choice: 'Gift Box', delta: 2.0 }
        ]
      },
      {
        id: 'siren-cold-cup',
        name: 'SIREN COLD CUP',
        basePrice: 22.0,
        image: 'assets/images/starbucks/tumbler.svg',
        options: [
          { key: 'size', label: 'SIZE', choice: 'Grande 16oz', delta: 0.0 },
          { key: 'straw', label: 'ACCESSORY', choice: 'Brush Set', delta: 2.0 },
          { key: 'gift', label: 'WRAP', choice: 'Gift Bag', delta: 1.5 }
        ]
      },
      {
        id: 'forest-thermos',
        name: 'FOREST THERMOS',
        basePrice: 29.0,
        image: 'assets/images/starbucks/tumbler.svg',
        options: [
          { key: 'size', label: 'SIZE', choice: '20oz Steel', delta: 3.0 },
          { key: 'straw', label: 'LID', choice: 'Sip Lid', delta: 1.5 },
          { key: 'gift', label: 'WRAP', choice: 'Gift Box', delta: 2.0 }
        ]
      },
      {
        id: 'reserve-flask',
        name: 'RESERVE FLASK',
        basePrice: 32.0,
        image: 'assets/images/starbucks/tumbler.svg',
        options: [
          { key: 'size', label: 'SIZE', choice: '24oz Matte', delta: 4.0 },
          { key: 'straw', label: 'SLEEVE', choice: 'Grip Band', delta: 2.5 },
          { key: 'gift', label: 'WRAP', choice: 'Gift Box', delta: 2.0 }
        ]
      }
    ]
  },

  popularItems: {
    'mocha-brew': {
      id: 'mocha-brew',
      name: 'MOCHA BREW',
      price: 8.4,
      image: 'assets/images/starbucks/frapp-mocha.png'
    },
    'vanilla-latte-1': {
      id: 'vanilla-latte-1',
      name: 'VANILLA LATTE',
      price: 7.2,
      image: 'assets/images/starbucks/frapp-caramel.png'
    },
    'vanilla-latte-2': {
      id: 'vanilla-latte-2',
      name: 'ICED VANILLA LATTE',
      price: 7.4,
      image: 'assets/images/starbucks/frapp-caramel.png'
    }
  },

  branches: [
    {
      id: 'ny-1',
      city: 'NEW YORK',
      address: '1450 Broadway Ave, Times Square, NY 10036',
      hours: '06:00 AM – 10:30 PM'
    },
    {
      id: 'ny-2',
      city: 'NEW YORK',
      address: '325 Madison Ave, Midtown East, NY 10017',
      hours: '06:30 AM – 09:30 PM'
    },
    {
      id: 'ny-3',
      city: 'NEW YORK',
      address: '785 Lexington Ave, Upper East Side, NY 10065',
      hours: '06:30 AM – 09:00 PM'
    },
    {
      id: 'ny-4',
      city: 'NEW YORK',
      address: '158 Mercer St, SoHo District, NY 10012',
      hours: '07:00 AM – 10:00 PM'
    },
    {
      id: 'bk-1',
      city: 'BROOKLYN',
      address: '154 Bedford Ave, Williamsburg, NY 11249',
      hours: '07:00 AM – 09:30 PM'
    },
    {
      id: 'se-1',
      city: 'SEATTLE',
      address: '1912 Pike Place, Pike Market, WA 98101',
      hours: '06:00 AM – 09:00 PM'
    },
    {
      id: 'la-1',
      city: 'LOS ANGELES',
      address: '8440 Sunset Blvd, West Hollywood, CA 90069',
      hours: '06:00 AM – 10:00 PM'
    },
    {
      id: 'jk-1',
      city: 'JAKARTA',
      address: 'Jl. M.H. Thamrin No.1, Grand Indonesia, 10310',
      hours: '07:00 AM – 10:00 PM'
    }
  ]
};
