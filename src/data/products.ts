export interface Product {
  id: string;
  db_id?: string;
  name: string;
  grade: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  video?: string | null;
  b2bPrice: string | null;
  b2cPrice: string | null;
  b2cPackSize: string;
  b2bMinimumOrder: string;
  isActive: boolean;
}

export const products: Product[] = [
  {
    id: "makhana-4-suta",
    name: "Premium Makhana",
    grade: "4 Suta",
    shortDescription: "Carefully sorted 4 Suta grade makhana for versatile culinary uses.",
    description: "Our 4 Suta grade makhana offers a perfect balance of size and crunch. It is well-suited for a wide variety of culinary preparations and general commercial use. Each batch is carefully graded to maintain consistent quality and presentation.",
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=800&auto=format&fit=crop"
    ],
    b2bPrice: null,
    b2cPrice: null,
    b2cPackSize: "250g",
    b2bMinimumOrder: "500 KG",
    isActive: true
  },
  {
    id: "makhana-4-5-suta",
    name: "Premium Makhana",
    grade: "4.5 Suta",
    shortDescription: "Slightly larger 4.5 Suta grade, ideal for retail packaging and premium mixes.",
    description: "The 4.5 Suta grade provides a substantial bite and excellent visual appeal. It is a preferred choice for premium snack mixes and standard retail packaging, offering reliable consistency for discerning buyers.",
    image: "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=800&auto=format&fit=crop"
    ],
    b2bPrice: null,
    b2cPrice: null,
    b2cPackSize: "250g",
    b2bMinimumOrder: "500 KG",
    isActive: true
  },
  {
    id: "makhana-5-suta",
    name: "Premium Makhana",
    grade: "5 Suta",
    shortDescription: "A popular large size, the 5 Suta grade is perfect for roasted snacks.",
    description: "Our 5 Suta makhana is highly sought after for its impressive size and satisfying crunch. It roasts beautifully, making it an excellent candidate for flavored snack lines and high-quality retail offerings.",
    image: "https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop"
    ],
    b2bPrice: null,
    b2cPrice: null,
    b2cPackSize: "250g",
    b2bMinimumOrder: "500 KG",
    isActive: true
  },
  {
    id: "makhana-6-suta",
    name: "Premium Makhana",
    grade: "6 Suta",
    shortDescription: "Extra large 6 Suta grade, offering a premium snacking experience.",
    description: "The 6 Suta grade is categorized as an extra-large makhana, delivering a superior visual impact and texture. This grade is typically reserved for premium retail lines and specialty bulk requirements.",
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=800&auto=format&fit=crop"
    ],
    b2bPrice: null,
    b2cPrice: null,
    b2cPackSize: "250g",
    b2bMinimumOrder: "500 KG",
    isActive: true
  },
  {
    id: "makhana-7-suta",
    name: "Premium Makhana",
    grade: "7 Suta",
    shortDescription: "Our largest and most exclusive grade for the ultimate premium offering.",
    description: "The 7 Suta grade represents the top tier of our makhana selection. Extremely large and beautifully formed, these are carefully hand-selected for the most demanding premium retail requirements and exclusive product lines.",
    image: "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=800&auto=format&fit=crop"
    ],
    b2bPrice: null,
    b2cPrice: null,
    b2cPackSize: "250g",
    b2bMinimumOrder: "500 KG",
    isActive: true
  }
];
