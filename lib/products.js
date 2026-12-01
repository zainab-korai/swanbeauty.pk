// Product catalogue (safe for browser AND server). Change price / stock here.
// inStock: true  = customers can order,  false = shows "Out of stock" and orders are blocked on the server too.
// Right now: all soaps are IN STOCK. Face Wash stock is set in lib/config.js (SITE.inStock).
import { SITE } from "./config";

const HOW = [
  "Wet your skin with water and rub the soap between your hands, or directly on your skin, to build a creamy lather.",
  "Gently massage onto face or body in soft circles. For the face, avoid the eye area.",
  "Rinse thoroughly with water and pat dry.",
  "Keep the soap on a dry soap dish between uses so it lasts longer.",
];

export const SOAPS = [
  {
    slug: "bridal-soap",
    name: "Bridal Soap",
    price: 2000,
    image: "bridal soap",
    inStock: true,
    tagline: "A rose-inspired pamper soap for special occasions.",
    description: [
      "Our Bridal Soap is made for the moments that matter most. Inspired by traditional pre-wedding skincare rituals, it turns an everyday wash into a small celebration, with a rich, creamy lather and a beautiful rose-style shape that looks as lovely as it feels.",
      "Use it as part of your bridal glow routine, or on any day you want to feel pampered. It leaves skin feeling soft, smooth and fresh, and its pretty look makes it a thoughtful gift for brides-to-be, weddings and festive occasions.",
    ],
    good: ["Brides-to-be and special occasions", "Soft, smooth, fresh-feeling skin", "A beautiful gift for family and friends"],
    how: HOW,
  },
  {
    slug: "saffron-organic-soap",
    name: "Saffron Organic Soap",
    price: 1800,
    image: "saffron organic",
    inStock: true,
    tagline: "Golden saffron care for a radiant-looking glow.",
    description: [
      "Saffron (kesar) has been treasured in beauty rituals across South Asia for generations, and this golden soap brings that tradition to your daily wash. It lathers softly and cleanses gently, leaving skin feeling refreshed and cared for.",
      "With regular use it helps your skin look brighter, more even and naturally radiant. A lovely choice if your skin looks tired or dull, or if you simply enjoy a little everyday luxury at the sink.",
    ],
    good: ["Dull or tired-looking skin", "A radiant, healthy-looking glow", "Face and body"],
    how: HOW,
  },
  {
    slug: "kojic-soap",
    name: "Kojic Soap",
    price: 2000,
    image: "kojic soap",
    inStock: true,
    tagline: "Brightening care for an even-looking skin tone.",
    description: [
      "Kojic acid is one of the best-known ingredients in modern skin-brightening care, and this soap brings it into a simple daily wash. It cleanses gently while helping your skin look clearer, brighter and more even over time.",
      "It is popular for skin that looks dull or uneven, including the look of dark patches and marks. Results vary from person to person, so be patient and use it regularly as part of your routine.",
      "Kojic acid can make skin more sensitive to the sun, so please use sunscreen during the day and do a patch test before first use.",
    ],
    good: ["Uneven or dull-looking skin tone", "The look of dark marks and patches", "A brighter, fresher complexion"],
    how: HOW,
  },
  {
    slug: "neem-soap",
    name: "Neem Soap",
    price: 1500,
    image: "neem soap",
    inStock: true,
    tagline: "Purifying neem for clean, fresh-feeling skin.",
    description: [
      "Neem has been used in traditional skincare for centuries because of its purifying reputation. This deep green soap cleanses away dirt, sweat and excess oil, leaving skin feeling clean, fresh and refreshed.",
      "It suits oily and breakout-prone skin especially well, and it is a great choice in hot, humid weather when skin feels sticky. Use it on the face, back and body wherever you want a thorough, refreshing clean.",
    ],
    good: ["Oily and breakout-prone skin", "Hot, humid weather", "Face, back and body"],
    how: HOW,
  },
  {
    slug: "aloe-vera-soap",
    name: "Aloe Vera Soap",
    price: 1500,
    image: "aloe vera soap",
    inStock: true,
    tagline: "Cooling, hydrating care that feels soft and fresh.",
    description: [
      "Aloe vera is loved for its cooling, soothing feel, and this soap brings that freshness to your wash. It cleanses gently without leaving skin feeling tight, and leaves it soft, smooth and comfortably hydrated.",
      "A lovely everyday soap for normal and dry-feeling skin, and a great pick for the summer months or whenever you want a light, refreshing cleanse.",
    ],
    good: ["Normal and dry-feeling skin", "A soft, hydrated feel", "Light, refreshing everyday use"],
    how: HOW,
  },
  {
    slug: "turmeric-soap",
    name: "Turmeric Soap",
    price: 1500,
    image: "turmeric soap",
    fit: "contain",
    inStock: true,
    tagline: "The classic haldi glow, in a daily soap.",
    description: [
      "Turmeric (haldi) is a beloved part of South Asian beauty traditions, from wedding rituals to everyday home care. This natural turmeric soap brings that golden tradition to your daily wash, cleansing gently while helping skin look brighter and fresher.",
      "With regular use it helps skin look more even and radiant, and leaves it feeling soft and clean. Turmeric can leave a faint yellow tint on very light cloths or basins, which rinses away easily with water.",
    ],
    good: ["Dull-looking skin", "An even, radiant look", "Traditional haldi care for face and body"],
    how: HOW,
  },
  {
    slug: "charcoal-soap",
    name: "Charcoal Soap",
    price: 1500,
    image: "charcoal soap",
    inStock: true,
    tagline: "Deep-cleansing charcoal for a fresh, balanced feel.",
    description: [
      "Charcoal is well known for its deep-cleansing power. This black soap lifts away dirt, excess oil, sweat and everyday pollution, leaving skin feeling thoroughly clean, fresh and balanced.",
      "It is a great choice for oily and combination skin, and for the T-zone, back and any area that gets sweaty. It lathers richly and rinses clean without a heavy feeling.",
    ],
    good: ["Oily and combination skin", "Dust, pollution and sweat", "A deep, fresh clean"],
    how: HOW,
  },
  {
    slug: "multani-maati-soap",
    name: "Multani Maati Soap",
    price: 1500, // TODO: confirm this price with the owner
    image: "multani maatti soap",
    inStock: true,
    tagline: "Classic fuller's earth care for oily, shiny skin.",
    description: [
      "Multani maati (fuller's earth) is a classic of Pakistani and Indian beauty care, loved for absorbing excess oil and refreshing the skin. This soap brings it to your daily wash, helping to clear dirt from the pores and leave skin feeling smooth and matte.",
      "It is especially welcome in summer and for oily or shiny skin. Use it on the face and body whenever you want that fresh, just-cleaned feeling.",
    ],
    good: ["Oily and shiny skin", "Clearer-feeling pores", "A smooth, matte, fresh finish"],
    how: HOW,
  },
];

// Delivery charge: Face Wash is free; an order with any soap pays SITE.deliverySoap (once per order).
SOAPS.forEach((p) => { p.delivery = SITE.deliverySoap; });

export const FACE_WASH = {
  delivery: SITE.deliveryCOD,
  slug: "face-wash",
  name: SITE.product,
  price: SITE.price,
  inStock: SITE.inStock,
};

export const deliveryFor = (lines) => lines.reduce((n, l) => Math.max(n, (getProduct(l.productId || l.id) || { delivery: 0 }).delivery || 0), 0);
export const deliveryText = (n) => (n ? `Delivery Rs. ${n}` : "Free delivery");
export const getProduct = (id) => (id === "face-wash" ? FACE_WASH : SOAPS.find((p) => p.slug === id) || null);

// Soap photos live in public/images/soap/<image>.<jpeg|jpg|png...>. File names may contain spaces.
export const soapImageBase = (p) => `/images/soap/${encodeURIComponent(p.image)}`;
