export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: string;
  description: string;
  image: string;
  spicyLevel?: number; // 1-3
  isSignature?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  date: string;
}

export const MENU_HIGHLIGHTS: MenuItem[] = [
  {
    id: "dish-1",
    name: "Smoked Saffron Kabab",
    price: "£26",
    category: "Signature Grills",
    description: "Minced dry-aged British breed beef marinated in wild Persian saffron, black lime, and crushed sumac, coal-grilled and smoked over cherry wood.",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=600",
    spicyLevel: 1,
    isSignature: true,
  },
  {
    id: "dish-2",
    name: "Saffron Roasted Octopus",
    price: "£29",
    category: "Signature Grills",
    description: "Tender Atlantic octopus braised in saffron court-bouillon, then charred on the flame-grill and glazed with a sweet sumac pomegranate reductions.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600",
    spicyLevel: 2,
    isSignature: true,
  },
  {
    id: "dish-3",
    name: "Flame Harissa King Prawns",
    price: "£24",
    category: "Mezze Flairs",
    description: "Wild-caught jumbo prawns, basted in house-made red pepper harissa and orange blossom glaze, served with smoky roasted avocado.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600",
    spicyLevel: 3,
    isSignature: false,
  },
  {
    id: "dish-4",
    name: "Clay-Oven Smoked Mezze Trio",
    price: "£16",
    category: "Mezze Flairs",
    description: "Wood-fired baba ganoush, smoked beetroot borani, and creamy labneh drizzled with wild honey and pistachios, served with fresh hot puff-bread.",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=600",
    spicyLevel: 0,
    isSignature: false,
  },
  {
    id: "dish-5",
    name: "Charcoal Lamb Shank & Cardamom",
    price: "£32",
    category: "Signature Grills",
    description: "36-hour slow cooked salt-marsh lamb shank, smoked over cedar wood and infused with green cardamom, ginger, and saffron broth.",
    image: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?q=80&w=600",
    spicyLevel: 1,
    isSignature: true,
  },
  {
    id: "dish-6",
    name: "Golden Kunafa & Pistachio",
    price: "£11",
    category: "Sweet Infusions",
    description: "Crispy shredded pastry encased in melted sweetened Akawi cheese, soaked in saffron-scented sugar syrup, finished with crushed green pistachios.",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600",
    spicyLevel: 0,
    isSignature: false,
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    src: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=800",
    title: "Woodfire Charcoal Grilling",
    category: "Kitchen"
  },
  {
    id: "gallery-2",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
    title: "The Golden Lounge",
    category: "Ambiance"
  },
  {
    id: "gallery-3",
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800",
    title: "Hand-rolled Clay Oven Flatbreads",
    category: "Kitchen"
  },
  {
    id: "gallery-4",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800",
    title: "Saffron Spiced Signature Cocktails",
    category: "Drinks"
  },
  {
    id: "gallery-5",
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800",
    title: "Crisping Fine Meats",
    category: "Kitchen"
  },
  {
    id: "gallery-6",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    title: "Our Premium Fusion Feast",
    category: "Dishes"
  },
  {
    id: "gallery-7",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800",
    title: "Cosy Candle-lit Tables",
    category: "Ambiance"
  },
  {
    id: "gallery-8",
    src: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=800",
    title: "Artisanal Spiced Lamb rack",
    category: "Dishes"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "quote-1",
    name: "Yasmine Al-Sayed",
    role: "Michelin Guide Reviewer",
    rating: 5,
    quote: "Saffron & Smoke has completely redefined the fusion genre in London. The woodfire smoky background combined with premium Persian saffron creates an flavor synergy that is practically cinematic. The slow-roasted octopus is a culinary masterpiece.",
    date: "May 2026",
  },
  {
    id: "quote-2",
    name: "Oliver Harrison",
    role: "Culinary Critic, The Londoner",
    rating: 5,
    quote: "Walking into Saffron & Smoke feels like uncovering an elegant secret. The ambient charcoal setting against glowing saffron elements instantly sets a grand expectation, which the wood-fired clay kababs and harissa-infused dishes meet effortlessly.",
    date: "April 2026",
  },
  {
    id: "quote-3",
    name: "Dr. Leyla Nour",
    role: "Food Historian & Frequent Guest",
    rating: 5,
    quote: "The use of real ingredients—black limes, sumac dry-rubs, orange blossom glaze—is extremely authentic to Levantine heritage, yet presented with a sophisticated, bold, modern London edge that left everyone at our table completely mesmerized.",
    date: "June 2026",
  }
];
