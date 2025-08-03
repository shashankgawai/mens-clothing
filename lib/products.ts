// This file simulates fetching product data from a backend.
// In a real application, this would involve API calls to a database.
export const allProducts = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    price: 1999.00,
    image: "/images/ClassicDenimJacket.jpg",
    description:
      "A timeless classic, our denim jacket offers rugged style and comfort. Perfect for layering in any season.",
    details: [
      "100% Premium Cotton Denim",
      "Button-front closure",
      "Two chest pockets with flaps",
      "Adjustable waist tabs",
      "Machine washable",
    ],
  },
  {
    id: 2,
    name: "Slim Fit Chinos",
    price: 799.00,
    image: "/images/SlimFitChinos.jpg",
    description:
      "Our slim fit chinos combine modern style with ultimate comfort. Ideal for both casual and semi-formal occasions.",
    details: [
      "98% Cotton, 2% Spandex",
      "Slim fit through the thigh and leg",
      "Zip fly with button closure",
      "Two side pockets, two back welt pockets",
      "Available in multiple colors",
    ],
  },
  {
    id: 3,
    name: "Cargo Utility Joggers",
    price: 1200.00,
    image: "/images/Joggers.jpg",
    description:
      "NOBERO Men's Loose Mid Rise Oversized Cargo Utility Joggers.",
    details: [
      "100% Genuine Leather upper",
      "Durable rubber sole",
      "Lace-up design with metal eyelets",
      "Comfortable padded collar",
      "Water-resistant finish",
    ],
  },
  {
    id: 4,
    name: "Striped Oxford Shirt",
    price: 3200.00,
    image: "/images/StripedOxfordShirt.jpg",
    description:
      "A versatile striped Oxford shirt, perfect for a smart-casual look. Made from breathable cotton for all-day comfort.",
    details: ["100% Oxford Cotton", "Button-down collar", "Single chest pocket", "Regular fit", "Machine washable"],
  },
  {
    id: 5,
    name: "Wool Blend Sweater",
    price: 1400.00,
    image: "/images/WoolBlendSweater.jpg",
    description: "Stay warm and stylish with our soft wool blend sweater. A cozy essential for cooler weather.",
    details: [
      "50% Merino Wool, 50% Acrylic blend",
      "Rib-knit collar, cuffs, and hem",
      "Crew neck design",
      "Lightweight yet warm",
      "Hand wash recommended",
    ],
  },
  {
    id: 6,
    name: "Sporty Joggers",
    price: 1000.00,
    image: "/images/sporty-joggers.jpg",
    description: "Comfortable and flexible joggers, ideal for workouts or relaxed days. Features a modern tapered fit.",
    details: [
      "80% Cotton, 20% Polyester fleece",
      "Elastic waistband with drawstring",
      "Tapered leg with ribbed cuffs",
      "Two side pockets, one back pocket",
      "Machine washable",
    ],
  },
  {
    id: 7,
    name: "Casual Hoodie",
    price: 3200.00,
    image: "/images/CasualHoodie.jpg", // Corrected path: removed extra slash
    description: "A comfortable and stylish hoodie for everyday wear. Soft fleece lining provides extra warmth.",
    details: [
      "60% Cotton, 40% Polyester",
      "Adjustable drawstring hood",
      "Kangaroo pocket",
      "Ribbed cuffs and hem",
      "Machine washable",
    ],
  },
  {
    id: 8,
    name: "Graphic Tee",
    price: 1200.00,
    image: "/images/GraphicTee.jpg",
    description:
      "Express yourself with our unique graphic tee. Made from soft, breathable cotton for ultimate comfort.",
    details: ["100% Ringspun Cotton", "Crew neck", "Short sleeves", "Durable screen print graphic", "Machine washable"],
  },
   {
    id: 9,
    name: "DEELMO Men's Cotton Blend",
    price: 1500.00,
    image: "/images/DEELMOMen's.jpg",
    description:
      "Breathable and Comfortable Cotton Blend: Enjoy the softness and breathability of our premium cotton blend fabric.",
    details: ["100% Ringspun Cotton", "Crew neck", "Long Sleeves", "Durable screen print graphic", "Machine washable"],
  },
   {
    id: 10,
    name: "Casual Short Kurta",
    price: 1800.00,
    image: "/images/CasualShortKurta.jpg",
    description:
      "DEELMO Men's Cotton Blend Mandarin Collar Self One Design Full Sleeve Casual Short Kurta",
    details: ["100% Ringspun Cotton", "Crew neck", "Short sleeves", "Durable screen print graphic", "Machine washable"],
  },
   {
    id: 11,
    name: "IndoPrimo Men's Regular Fit",
    price: 780.00,
    image: "/images/IndoPrimMen'sRegularFit.jpg",
    description:
      "Express yourself with our unique graphic tee. Made from soft, breathable cotton for ultimate comfort.",
    details: ["100% Ringspun Cotton", "Crew neck", "Short sleeves", "Durable screen print graphic", "Machine washable"],
  },
   {
    id: 12,
    name: "Nobl Men's Polyester Regular",
    price: 1000.00,
    image: "/images/PolyesterRegular.jpg",
    description:
      "Express yourself with our unique graphic tee. Made from soft, breathable cotton for ultimate comfort.",
    details: ["100% Ringspun Cotton", "Crew neck", "Short sleeves", "Durable screen print graphic", "Machine washable"],
  },
  
]
export async function getProductById(id: number) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 300))
  return allProducts.find((product) => product.id === id)
}
