import vegImg from "@/assets/veg-momo.jpg";
import paneerImg from "@/assets/paneer-momo.jpg";
import chickenImg from "@/assets/chicken-momo.jpg";
import friedImg from "@/assets/fried-momo.jpg";
import tandooriImg from "@/assets/tandoori-momo.jpg";

export type Category = "Veg" | "Paneer" | "Chicken" | "Fried" | "Tandoori";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  spicy?: boolean;
  bestseller?: boolean;
}

export const categories: Category[] = ["Veg", "Paneer", "Chicken", "Fried", "Tandoori"];

export const menu: MenuItem[] = [
  { id: "v1", name: "Steamed Veg Momo", category: "Veg", description: "Soft steamed dumplings filled with cabbage, carrot & desi masala.", price: 80, image: vegImg, bestseller: true },
  { id: "v2", name: "Schezwan Veg Momo", category: "Veg", description: "Veg momos tossed in fiery schezwan sauce.", price: 110, image: vegImg, spicy: true },
  { id: "p1", name: "Paneer Tikka Momo", category: "Paneer", description: "Cottage cheese cubes marinated in tikka masala.", price: 130, image: paneerImg, bestseller: true },
  { id: "p2", name: "Cheese Paneer Momo", category: "Paneer", description: "Molten cheese & paneer in a soft pocket.", price: 150, image: paneerImg },
  { id: "c1", name: "Steamed Chicken Momo", category: "Chicken", description: "Juicy minced chicken with ginger & garlic.", price: 140, image: chickenImg, bestseller: true },
  { id: "c2", name: "Chilli Chicken Momo", category: "Chicken", description: "Chicken momos in spicy indo-chinese gravy.", price: 170, image: chickenImg, spicy: true },
  { id: "f1", name: "Fried Veg Momo", category: "Fried", description: "Golden, crispy & crunchy on the outside.", price: 100, image: friedImg },
  { id: "f2", name: "Fried Chicken Momo", category: "Fried", description: "Crisp shell, juicy chicken filling.", price: 160, image: friedImg },
  { id: "t1", name: "Tandoori Veg Momo", category: "Tandoori", description: "Smoky char-grilled momos in tandoori marinade.", price: 140, image: tandooriImg, spicy: true },
  { id: "t2", name: "Tandoori Chicken Momo", category: "Tandoori", description: "Signature tandoori chicken momos. Hot fire!", price: 180, image: tandooriImg, spicy: true, bestseller: true },
];