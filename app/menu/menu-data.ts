export type MenuCategory =
  "all" | "curries" | "rice" | "grills" | "salads" | "small-plates";
export type MenuPreference = "all" | "vegetarian" | "chicken" | "seafood";
export type SpiceLevel = 0 | 1 | 2 | 3;

export interface MenuDish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "all">;
  preference: Exclude<MenuPreference, "all"> | "other";
  image: string;
  description: string;
  note: string;
  price: number;
  calories: number;
  spiceLevel: SpiceLevel;
}

const asset = (name: string) => `/newsite/assests/${encodeURIComponent(name)}.webp`;

export const categories: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All dishes" },
  { id: "small-plates", label: "Small plates" },
  { id: "curries", label: "Curries" },
  { id: "rice", label: "Rice" },
  { id: "grills", label: "Grills" },
  { id: "salads", label: "Salads" },
];
export const preferences: { id: MenuPreference; label: string }[] = [
  { id: "all", label: "All" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "chicken", label: "Chicken" },
  { id: "seafood", label: "Seafood" },
];

export const spiceLabels = {
  0: "Mild",
  1: "Gently spiced",
  2: "Spicy",
  3: "Very spicy",
} satisfies Record<SpiceLevel, string>;

export const formatPrice = new Intl.NumberFormat("en-SA", {
  style: "currency",
  currency: "SAR",
  currencyDisplay: "code",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

// Prices, calories and spice levels are sample values for the menu preview.
export const menuDishes: MenuDish[] = [
  {
    id: "glazed-crispy-chicken",
    name: "Glazed crispy chicken bowl",
    category: "small-plates",
    preference: "chicken",
    image: asset("Glazed Crispy Chicken Bowl"),
    description:
      "Crispy glazed chicken with peppers and vegetables, served in a generous bowl.",
    note: "Crispy chicken · Sweet glaze",
    price: 38,
    calories: 510,
    spiceLevel: 1,
  },
  {
    id: "kebabs",
    name: "Grilled kebab platter",
    category: "grills",
    preference: "other",
    image: asset("Grilled Kebab Platter in Cast Iron Bowl"),
    description:
      "Grilled kebabs served over a colourful cabbage salad, finished with bright citrus.",
    note: "From the grill · Citrus finish",
    price: 62,
    calories: 620,
    spiceLevel: 1,
  },
  {
    id: "cauliflower-curry",
    name: "Golden cauliflower curry",
    category: "curries",
    preference: "vegetarian",
    image: asset("Golden Cauliflower Curry in Black Bowl(1)"),
    description:
      "Golden cauliflower in a richly coloured curry. A warming bowl for your next gathering around the table.",
    note: "Golden cauliflower · Rich curry",
    price: 42,
    calories: 370,
    spiceLevel: 1,
  },
  {
    id: "chilli-bowl",
    name: "Indo-Chinese stir-fry",
    category: "small-plates",
    preference: "other",
    image: asset("Glossy Red Indo-Chinese Stir-Fry Bowl"),
    description:
      "A glossy red stir-fry with peppers, herbs and spring onions. Bold colour, big appetite.",
    note: "Bold flavours · Spring onions",
    price: 42,
    calories: 470,
    spiceLevel: 2,
  },
  {
    id: "chicken-curry",
    name: "Garnished chicken curry",
    category: "curries",
    preference: "chicken",
    image: asset("Garnished Chicken Curry in Black Bowl(1)"),
    description:
      "A bowl of chicken curry finished with a generous garnish. Pair it with rice and share a little comfort.",
    note: "Chicken curry · Fresh garnish",
    price: 52,
    calories: 560,
    spiceLevel: 2,
  },
  {
    id: "shrimp-citrus-salad",
    name: "Red shrimp citrus salad",
    category: "salads",
    preference: "seafood",
    image: asset("Vibrant Red Shrimp Citrus Salad Bowl"),
    description:
      "Vibrant red shrimp with citrus and crisp salad vegetables in a black bowl.",
    note: "Shrimp · Citrus · Fresh greens",
    price: 49,
    calories: 350,
    spiceLevel: 1,
  },
  {
    id: "mediterranean-salad",
    name: "Mediterranean salad bowl",
    category: "salads",
    preference: "vegetarian",
    image: asset("Vibrant Mediterranean Salad Boat Bowl(1)"),
    description:
      "A colourful Mediterranean-inspired salad bowl. A fresh-looking addition to the table.",
    note: "Bright colours · A fresh beginning",
    price: 36,
    calories: 320,
    spiceLevel: 0,
  },
  {
    id: "glazed-shrimp-biryani",
    name: "Glazed shrimp biryani bowl",
    category: "rice",
    preference: "seafood",
    image: asset("Glazed Shrimp Biryani Bowl"),
    description:
      "A colorful shrimp biryani with fragrant rice, vegetables and a glossy glaze.",
    note: "Shrimp · Fragrant rice",
    price: 58,
    calories: 690,
    spiceLevel: 2,
  },
  {
    id: "chicken-salad",
    name: "Grilled chicken salad",
    category: "salads",
    preference: "chicken",
    image: asset("Grilled Chicken Bowl with Citrus Garnish"),
    description:
      "Grilled chicken paired with a colourful cabbage salad. A little freshness alongside the warmth of the grill.",
    note: "Grilled chicken · Cabbage salad",
    price: 44,
    calories: 420,
    spiceLevel: 0,
  },
  {
    id: "spicy-stir-fry",
    name: "Spicy chilli stir-fry",
    category: "small-plates",
    preference: "other",
    image: asset("Glossy Spicy Chili Stir-Fry Bowl(1)"),
    description:
      "A glossy chilli stir-fry with a vibrant finish. A bold little discovery for the table.",
    note: "Chilli-led · Made for sharing",
    price: 45,
    calories: 480,
    spiceLevel: 3,
  },
  {
    id: "spiced-kebabs",
    name: "Spiced kebabs over colorful slaw",
    category: "grills",
    preference: "other",
    image: asset("Spiced Kebabs Over Colorful Slaw"),
    description:
      "Grilled kebabs served with a colourful slaw for a bright, satisfying plate.",
    note: "Grilled kebabs · Colorful slaw",
    price: 58,
    calories: 560,
    spiceLevel: 2,
  },
];
