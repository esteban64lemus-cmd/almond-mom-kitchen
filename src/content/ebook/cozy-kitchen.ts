export type EbookChapter = { title: string; blurb: string; recipes: string[] };

export const ebookChapters: EbookChapter[] = [
  {
    title: "Warm mornings",
    blurb: "Slow, cozy starts borrowed from kitchens in India, China, Mexico and grandma's stove.",
    recipes: [
      "Golden almond milk",
      "Cardamom date oatmeal",
      "Ginger scallion rice congee",
      "Cinnamon stewed apples",
      "Almond milk chai",
      "Maple sweet potato mash",
    ],
  },
  {
    title: "One-pot comfort",
    blurb: "Dinners that cook themselves in one pot and taste better the next day.",
    recipes: [
      "Simple kitchari",
      "Red lentil dal",
      "Coconut chickpea curry",
      "Three-bean chili",
      "Mushroom barley stew",
      "Ginger chicken and rice",
    ],
  },
  {
    title: "Grandma's soups",
    blurb: "Pots worth keeping on the stove all week.",
    recipes: [
      "Veggie scrap broth",
      "Miso soup with greens",
      "Caldo de pollo",
      "Tomato rice soup",
      "Smoky black bean soup",
      "Carrot ginger soup",
    ],
  },
  {
    title: "Simple plates",
    blurb: "Sides and small plates that turn rice or bread into a meal.",
    recipes: [
      "Sesame garlic greens",
      "Herb roasted roots",
      "Lemon garlic white beans",
      "Cucumber mint raita",
      "Turmeric roasted cauliflower",
      "Toasted cumin rice",
    ],
  },
  {
    title: "No-bake snacks and sweet things",
    blurb: "Real snacks, real fuel, nothing to feel guilty about.",
    recipes: [
      "Date and almond bites",
      "Tahini honey bites",
      "Cacao almond bark",
      "Coconut rice pudding",
      "Warm cinnamon pears",
      "Almond Mom trail mix",
    ],
  },
];

export const ebookExtras = [
  "A printable pantry list you can stock in one shop",
  "A 7-day meal plan built from the book",
  "Little kitchen rituals from old food traditions",
];
