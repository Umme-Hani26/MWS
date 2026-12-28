const products = [
  // ==========================================
  // BRA
  // ==========================================

  {
    id: 1,
    name: "Indian Riza T-Fit",
    price: 750,
    category: "Indian Bras",
    hasNumericSizes: true,

    sizes: ["34", "36", "38", "40", "42", "44"],
    hasCupSizes: true,
    cupSizes: ["C", "D"],
    description:
      "Comfortable and stylish Indian Riza T-Fit bra for everyday use.",

    features: [
      "Comfortable fitting",
      "Soft fabric",
      "Suitable for everyday use",
    ],

    fabric: "Soft Fabric",
    origin: "India",

    sizePrices: {
      34: 750,
      36: 750,
      38: 750,
      40: 750,
      42: 800,
      44: 800,
    },

    colors: [
      {
        color: "#E07F92",
        image: "/products/3.jpg",
      },
      {
        color: "#C0C1C6",
        image: "/products/2.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/6.jpg",
      },
      {
        color: "#C6AB96",
        image: "/products/4.jpg",
      },
      {
        color: "#D8BDC2",
        image: "/products/5.jpg",
      },
      {
        color: "#C4B0A5",
        image: "/products/1.jpg",
      },
    ],
  },

  {
    id: 2,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",
    hasNumericSizes: true,
    description:
      "Cotton fabric, opulent full-cup bra suitable for bigger cup sizes. One of our best-selling styles.",

    fabric: "Cotton",
    origin: "India",

    features: [
      "Two-part cups for a natural bust shape",
      "High centre front and armhole to reduce neckline and side spillage",
      "Side sling for extra lift and shaping",
      "Cross-over elastic for a better fit",
      "Broad wings with U-back design to smooth back bulges",
      "Wide shoulder straps and bottom-band elastic for extra lift and support",
      "Four-row hook closure for a secure and comfortable fit",
    ],

    sizes: ["34", "36", "38", "40", "42", "44", "46", "48", "50", "52"],

    sizePrices: {
      34: 700,
      36: 700,
      38: 700,
      40: 700,
      42: 750,
      44: 800,
      46: 1000,
      48: 1100,
      50: 1200,
      52: 1400,
    },

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  {
    id: 3,
    name: "Indian Juliyet",
    price: 700,
    category: "Indian Bras",
    hasNumericSizes: true,

    sizes: ["34", "36", "38", "40", "42", "44", "46"],

    sizePrices: {
      34: 700,
      36: 700,
      38: 700,
      40: 700,
      42: 750,
      44: 800,
      46: 1000,
    },

    colors: [
      {
        color: "#21315B",
        image: "/products/21.jpg",
      },
      {
        color: "#1E2730",
        image: "/products/20.jpg",
      },
      {
        color: "#D76E7B",
        image: "/products/19.jpg",
      },
      {
        color: "#AD8D76",
        image: "/products/18.jpg",
      },
      {
        color: "#98151B",
        image: "/products/17.jpg",
      },
      {
        color: "#AAA6C4",
        image: "/products/16.jpg",
      },
    ],
  },

  {
    id: 4,
    name: "Indian Trylo Chicken",
    price: 800,
    category: "Indian Bras",
    hasNumericSizes: true,

    sizes: ["34", "36", "38", "40", "42", "44", "46", "48"],

    sizePrices: {
      34: 800,
      36: 800,
      38: 800,
      40: 800,
      42: 750,
      44: 800,
      46: 1000,
      48: 1100,
    },

    colors: [
      {
        color: "#CBC3B8",
        image: "/products/22.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/24.jpg",
      },
    ],
  },

  {
    id: 5,
    name: "Indian Guddi",
    price: 370,
    category: "Indian Bras",

    colors: [
      {
        color: "#D24DB5",
        image: "/products/25.jpg",
      },
      {
        color: "#AFBBBB",
        image: "/products/26.jpg",
      },
      {
        color: "#451D73",
        image: "/products/27.jpg",
      },
      {
        color: "#C6AB96",
        image: "/products/4.jpg",
      },
      {
        color: "#D8BDC2",
        image: "/products/5.jpg",
      },
      {
        color: "#C4B0A5",
        image: "/products/1.jpg",
      },
    ],
  },

  {
    id: 6,
    name: "Indian LikeMe Chicken",
    price: 450,
    category: "Indian Bras",

    colors: [
      {
        color: "#DAD2E7",
        image: "/products/23.jpg",
      },
      {
        color: "#C0C1C6",
        image: "/products/2.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/6.jpg",
      },
      {
        color: "#C6AB96",
        image: "/products/4.jpg",
      },
      {
        color: "#D8BDC2",
        image: "/products/5.jpg",
      },
      {
        color: "#C4B0A5",
        image: "/products/1.jpg",
      },
    ],
  },

  {
    id: 7,
    name: "Indian Riza T-Fit",
    price: 750,
    category: "Indian Bras",

    colors: [
      {
        color: "#E07F92",
        image: "/products/3.jpg",
      },
      {
        color: "#C0C1C6",
        image: "/products/2.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/6.jpg",
      },
      {
        color: "#C6AB96",
        image: "/products/4.jpg",
      },
      {
        color: "#D8BDC2",
        image: "/products/5.jpg",
      },
      {
        color: "#C4B0A5",
        image: "/products/1.jpg",
      },
    ],
  },

  {
    id: 8,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  {
    id: 9,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",
    image: "/products/9.jpg",

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  {
    id: 10,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",
    image: "/products/10.jpg",

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  {
    id: 11,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",
    image: "/products/7.jpg",

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  {
    id: 12,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",
    image: "/products/11.jpg",

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  {
    id: 13,
    name: "Indian Trylo Kurtika",
    price: 700,
    category: "Indian Bras",

    colors: [
      {
        color: "#6B1E48",
        image: "/products/10.jpg",
      },
      {
        color: "#BD1A8D",
        image: "/products/8.jpg",
      },
      {
        color: "#1F1F21",
        image: "/products/9.jpg",
      },
      {
        color: "#D6E5DE",
        image: "/products/13.jpg",
      },
      {
        color: "#D8557F",
        image: "/products/7.jpg",
      },
      {
        color: "#4D1F3B",
        image: "/products/14.jpg",
      },
      {
        color: "#CA887E",
        image: "/products/15.jpg",
      },
    ],
  },

  // ==========================================
  // ALL PRODUCTS
  // ==========================================

  {
    id: 14,
    name: "Elegant Lace Set",
    price: 135,
    category: "All Products",
    image: "/products/product14.jpg",
    colors: ["#FFFFFF", "#FF69B4", "#111111"],
  },

  {
    id: 15,
    name: "Comfort Lace Set",
    price: 115,
    category: "All Products",
    image: "/products/product15.jpg",
    colors: ["#013F8C", "#111111"],
  },

  {
    id: 16,
    name: "Soft Lace Collection",
    price: 145,
    category: "All Products",
    image: "/products/product16.jpg",
    colors: ["#800080", "#FFFFFF"],
  },

  {
    id: 17,
    name: "Classic Lace Design",
    price: 129,
    category: "All Products",
    image: "/products/product17.jpg",
    colors: ["#111111", "#F5E6D3", "#FFFFFF"],
  },

  {
    id: 18,
    name: "Premium Comfort Set",
    price: 139,
    category: "All Products",
    image: "/products/product18.jpg",
    colors: ["#FF69B4", "#111111"],
  },

  {
    id: 19,
    name: "Luxury Lace Set",
    price: 149,
    category: "All Products",
    image: "/products/product19.jpg",
    colors: ["#8B0000", "#111111"],
  },

  {
    id: 20,
    name: "Soft Comfort Set",
    price: 119,
    category: "All Products",
    image: "/products/product20.jpg",
    colors: ["#013F8C", "#FFFFFF", "#111111"],
  },

  {
    id: 21,
    name: "Elegant Collection",
    price: 159,
    category: "All Products",
    image: "/products/product21.jpg",
    colors: ["#800080", "#FF69B4"],
  },

  {
    id: 22,
    name: "Classic Comfort",
    price: 129,
    category: "All Products",
    image: "/products/product22.jpg",
    colors: ["#111111", "#FFFFFF"],
  },

  {
    id: 23,
    name: "China Stitch Cotton Panty",
    price: 300,
    category: "Panty",
    image: "/products/panty1.jpg",

    description: "Soft and comfortable stitch cotton panty for everyday use.",

    fabric: "Stitch Cotton",
    origin: "China",

    features: [
      "Free Size",
      "Waist 28–44 inches",
      "Soft and comfortable fabric",
      "Suitable for everyday use",
    ],

    colors: [
      {
        color: "#111111",
        image: "/panty/P001.png",
      },
      {
        color: "#E7A1B0",
        image: "/panty/P002.png",
      },
    ],
  },

  {
    id: 24,
    name: "China Stitch Cotton Panty",
    price: 300,
    category: "Panty",
    image: "/products/panty1.jpg",

    description: "Soft and comfortable stitch cotton panty for everyday use.",

    fabric: "Stitch Cotton",
    origin: "China",

    features: [
      "Free Size",
      "Waist 28–44 inches",
      "Soft and comfortable fabric",
      "Suitable for everyday use",
    ],

    colors: [
      {
        color: "#111111",
        image: "/panty/P004.png",
      },
      {
        color: "#E7A1B0",
        image: "/panty/P002.png",
      },
    ],
  },

  {
    id: 25,
    name: "China Stitch Cotton Panty",
    price: 300,
    category: "Panty",
    image: "/products/panty1.jpg",

    description: "Soft and comfortable stitch cotton panty for everyday use.",

    fabric: "Stitch Cotton",
    origin: "China",

    features: [
      "Free Size",
      "Waist 28–44 inches",
      "Soft and comfortable fabric",
      "Suitable for everyday use",
    ],

    colors: [
      {
        color: "#111111",
        image: "/panty/P005.png",
      },
      {
        color: "#E7A1B0",
        image: "/panty/P002.png",
      },
    ],
  },

  {
    id: 26,
    name: "China Stitch Cotton Panty",
    price: 300,
    category: "Panty",
    image: "/products/panty1.jpg",

    description: "Soft and comfortable stitch cotton panty for everyday use.",

    fabric: "Stitch Cotton",
    origin: "China",

    features: [
      "Free Size",
      "Waist 28–44 inches",
      "Soft and comfortable fabric",
      "Suitable for everyday use",
    ],

    colors: [
      {
        color: "#111111",
        image: "/panty/P002.png",
      },
      {
        color: "#E7A1B0",
        image: "/panty/P002.png",
      },
    ],
  },
];

export default products;
