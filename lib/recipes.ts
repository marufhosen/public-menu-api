// Recipes for every dish in lib/menu.ts, keyed by the dish `id`.
// Quantities make one restaurant portion unless `servings` says otherwise.

export interface Ingredient {
  item: string;
  amount: string;
}

export interface Recipe {
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: "easy" | "medium" | "hard";
  ingredients: Ingredient[];
  steps: string[];
  tips?: string[];
}

export const RECIPES: Record<string, Recipe> = {
  "margherita-pizza": {
    servings: 1,
    prepMinutes: 20,
    cookMinutes: 8,
    difficulty: "medium",
    ingredients: [
      { item: "Pizza dough (proofed 24 h)", amount: "250 g ball" },
      { item: "San Marzano tomatoes, crushed", amount: "80 g" },
      { item: "Fresh mozzarella (fior di latte)", amount: "100 g" },
      { item: "Fresh basil leaves", amount: "6–8" },
      { item: "Extra-virgin olive oil", amount: "1 tbsp" },
      { item: "Sea salt", amount: "1 pinch" },
    ],
    steps: [
      "Heat the oven with a pizza stone or steel to its highest setting (250–300 °C) for 45 minutes.",
      "Season the crushed tomatoes with the salt. Tear the mozzarella and let it drain on paper towel.",
      "Press the dough out from the centre into a 28–30 cm round, leaving a thicker rim.",
      "Spread the tomato thinly to within 2 cm of the edge and scatter the mozzarella over it.",
      "Bake for 6–8 minutes, until the crust is blistered and the cheese bubbles.",
      "Top with fresh basil and a drizzle of olive oil, then slice and serve.",
    ],
    tips: ["Add the basil after baking so it stays green and fragrant."],
  },

  "steak-pizza": {
    servings: 1,
    prepMinutes: 25,
    cookMinutes: 12,
    difficulty: "medium",
    ingredients: [
      { item: "Pizza dough", amount: "250 g ball" },
      { item: "Beef sirloin or striploin", amount: "120 g" },
      { item: "Tomato sauce", amount: "70 g" },
      { item: "Mozzarella, shredded", amount: "90 g" },
      { item: "Red onion, thinly sliced", amount: "1/4" },
      { item: "Fresh basil leaves", amount: "6" },
      { item: "Olive oil, salt and black pepper", amount: "to taste" },
    ],
    steps: [
      "Heat the oven with a pizza stone to 260 °C or higher.",
      "Season the beef with salt and pepper and sear it in a very hot pan for 1 minute per side. Rest 5 minutes, then slice thinly.",
      "Stretch the dough into a 28–30 cm round and spread over the tomato sauce.",
      "Add the mozzarella and red onion, and bake for 6–8 minutes.",
      "Lay the steak slices over the hot pizza and return it to the oven for 1 minute.",
      "Finish with fresh basil and a little olive oil.",
    ],
    tips: ["Adding the steak at the end keeps it pink and tender."],
  },

  "sirloin-steak": {
    servings: 1,
    prepMinutes: 10,
    cookMinutes: 15,
    difficulty: "medium",
    ingredients: [
      { item: "Hanwoo tenderloin (Grade 1), 4 cm thick", amount: "200 g" },
      { item: "Coarse sea salt and black pepper", amount: "to taste" },
      { item: "Neutral oil", amount: "1 tbsp" },
      { item: "Butter", amount: "20 g" },
      { item: "Garlic cloves, crushed", amount: "2" },
      { item: "Fresh thyme or rosemary", amount: "2 sprigs" },
      { item: "Asparagus", amount: "4 spears" },
    ],
    steps: [
      "Take the steak out of the fridge 30 minutes before cooking and pat it dry. Season generously.",
      "Heat the oil in a heavy pan until it just smokes, then sear the steak for 2–3 minutes per side.",
      "Lower the heat, add the butter, garlic and herbs, and baste the steak with the foaming butter.",
      "Cook to the guest's choice (internal temperature): rare 50 °C, medium 57 °C, well-done 68 °C.",
      "Rest the steak for 5 minutes. Meanwhile, sauté the asparagus in the pan juices.",
      "Slice against the grain or serve whole with the asparagus.",
    ],
    tips: ["Resting lets the juices settle, so the steak stays moist when cut."],
  },

  "creamy-shrimp-pasta": {
    servings: 1,
    prepMinutes: 10,
    cookMinutes: 15,
    difficulty: "easy",
    ingredients: [
      { item: "Fettuccine or spaghetti", amount: "100 g" },
      { item: "Jumbo shrimp, peeled and deveined", amount: "6" },
      { item: "Heavy cream", amount: "150 ml" },
      { item: "Garlic cloves, sliced", amount: "3" },
      { item: "Parmesan, grated", amount: "20 g" },
      { item: "Butter", amount: "10 g" },
      { item: "Olive oil, salt, pepper and parsley", amount: "to taste" },
    ],
    steps: [
      "Cook the pasta in well-salted boiling water for 1 minute less than the packet says. Keep a cup of pasta water.",
      "Season the shrimp and sear them in olive oil for 1 minute per side. Set aside.",
      "In the same pan, soften the garlic in the butter, then add the cream and simmer for 2 minutes.",
      "Stir in the parmesan, then add the pasta and a splash of pasta water and toss until glossy.",
      "Return the shrimp, season, and finish with chopped parsley.",
    ],
  },

  "clam-pasta": {
    servings: 1,
    prepMinutes: 15,
    cookMinutes: 12,
    difficulty: "easy",
    ingredients: [
      { item: "Spaghetti", amount: "100 g" },
      { item: "Fresh clams (manila or littleneck)", amount: "300 g" },
      { item: "Garlic cloves, sliced", amount: "4" },
      { item: "Dried chilli flakes or peperoncino", amount: "1 pinch" },
      { item: "Dry white wine", amount: "60 ml" },
      { item: "Extra-virgin olive oil", amount: "3 tbsp" },
      { item: "Flat-leaf parsley, chopped", amount: "1 tbsp" },
    ],
    steps: [
      "Soak the clams in salted cold water for 30 minutes to purge sand, then rinse.",
      "Cook the spaghetti in salted boiling water for 2 minutes less than the packet says.",
      "Warm the olive oil with the garlic and chilli over low heat until the garlic is golden.",
      "Add the clams and wine, cover, and cook for 2–3 minutes until the shells open. Discard any that stay closed.",
      "Add the spaghetti and a splash of pasta water, and toss for 1–2 minutes so the sauce turns silky.",
      "Finish with parsley and a drizzle of olive oil.",
    ],
    tips: ["The clams are salty, so taste before adding any salt."],
  },

  "creamy-pollock-roe-pasta": {
    servings: 1,
    prepMinutes: 10,
    cookMinutes: 12,
    difficulty: "easy",
    ingredients: [
      { item: "Spaghetti", amount: "100 g" },
      { item: "Salted pollock roe (myeongnan), membrane removed", amount: "40 g" },
      { item: "Heavy cream", amount: "120 ml" },
      { item: "Butter", amount: "15 g" },
      { item: "Garlic clove, minced", amount: "1" },
      { item: "Egg yolk", amount: "1" },
      { item: "Roasted seaweed (gim), shredded, and chives", amount: "to garnish" },
    ],
    steps: [
      "Cook the spaghetti in lightly salted water (the roe is already salty).",
      "Mix two-thirds of the roe with the egg yolk in a bowl.",
      "Melt the butter, soften the garlic, then add the cream and simmer for 1 minute.",
      "Take the pan off the heat, add the pasta, then stir in the roe mixture so it thickens without scrambling.",
      "Top with the rest of the roe, the seaweed and chopped chives.",
    ],
    tips: ["Keep the heat low once the roe goes in, or it turns grainy."],
  },

  "scallop-spinach-risotto": {
    servings: 1,
    prepMinutes: 10,
    cookMinutes: 25,
    difficulty: "medium",
    ingredients: [
      { item: "Arborio or carnaroli rice", amount: "80 g" },
      { item: "Large scallops", amount: "3" },
      { item: "Baby spinach", amount: "40 g" },
      { item: "Hot fish or vegetable stock", amount: "400 ml" },
      { item: "Shallot, finely chopped", amount: "1" },
      { item: "Dry white wine", amount: "50 ml" },
      { item: "Butter", amount: "20 g" },
      { item: "Parmesan, grated", amount: "15 g" },
    ],
    steps: [
      "Soften the shallot in half the butter, add the rice and toast it for 1 minute.",
      "Add the wine and stir until it is absorbed.",
      "Add the hot stock a ladle at a time, stirring, for 16–18 minutes until the rice is creamy but still al dente.",
      "Stir in the spinach until wilted, then the rest of the butter and the parmesan. Rest for 1 minute.",
      "Pat the scallops dry, season, and sear in a very hot pan for 1–2 minutes per side.",
      "Spoon the risotto into a warm bowl and place the scallops on top.",
    ],
  },

  "chicken-mushroom-risotto": {
    servings: 1,
    prepMinutes: 15,
    cookMinutes: 25,
    difficulty: "medium",
    ingredients: [
      { item: "Arborio rice", amount: "80 g" },
      { item: "Chicken thigh, boneless, diced", amount: "120 g" },
      { item: "Mixed mushrooms (shiitake, oyster, button), sliced", amount: "80 g" },
      { item: "Hot chicken stock", amount: "400 ml" },
      { item: "Onion, finely chopped", amount: "1/2" },
      { item: "Garlic clove, minced", amount: "1" },
      { item: "Butter", amount: "20 g" },
      { item: "Parmesan, grated", amount: "15 g" },
      { item: "Soy sauce (for the fusion touch)", amount: "1 tsp" },
    ],
    steps: [
      "Season the chicken and brown it in a little oil until cooked through. Set aside.",
      "In the same pan, sauté the mushrooms until golden, add the soy sauce, and set aside with the chicken.",
      "Soften the onion and garlic in half the butter, add the rice and toast for 1 minute.",
      "Add the hot stock a ladle at a time, stirring, for about 18 minutes.",
      "Fold in the chicken and mushrooms, then the rest of the butter and the parmesan.",
      "Rest for 1 minute and serve.",
    ],
  },

  bouillabaisse: {
    servings: 2,
    prepMinutes: 25,
    cookMinutes: 40,
    difficulty: "hard",
    ingredients: [
      { item: "Firm white fish (cod, sea bream), in chunks", amount: "300 g" },
      { item: "Large shrimp", amount: "6" },
      { item: "Mussels, cleaned", amount: "250 g" },
      { item: "Fish stock", amount: "800 ml" },
      { item: "Tomatoes, chopped", amount: "2" },
      { item: "Onion, fennel bulb and leek, sliced", amount: "1 each" },
      { item: "Garlic cloves", amount: "4" },
      { item: "Saffron threads", amount: "1 pinch" },
      { item: "Orange zest strip", amount: "1" },
      { item: "Olive oil", amount: "3 tbsp" },
      { item: "Baguette slices and rouille, to serve", amount: "4 slices" },
    ],
    steps: [
      "Soften the onion, fennel, leek and garlic in the olive oil for 8 minutes.",
      "Add the tomatoes, saffron, orange zest and stock. Simmer for 20 minutes and season.",
      "Add the fish and simmer gently for 4 minutes.",
      "Add the shrimp and mussels, cover, and cook for 3–4 minutes until the mussels open.",
      "Toast the baguette slices and spread them with rouille.",
      "Serve the broth and seafood in deep bowls with the toasts on the side.",
    ],
    tips: ["Add the seafood in order of cooking time so nothing overcooks."],
  },

  "butternut-squash-salad": {
    servings: 1,
    prepMinutes: 15,
    cookMinutes: 25,
    difficulty: "easy",
    ingredients: [
      { item: "Butternut squash, peeled and cubed", amount: "200 g" },
      { item: "Mixed greens (rocket, spinach)", amount: "50 g" },
      { item: "Walnuts or pecans, toasted", amount: "20 g" },
      { item: "Feta or goat cheese, crumbled", amount: "30 g" },
      { item: "Dried cranberries", amount: "1 tbsp" },
      { item: "Olive oil", amount: "2 tbsp" },
      { item: "Honey", amount: "1 tsp" },
      { item: "Balsamic vinegar", amount: "1 tbsp" },
    ],
    steps: [
      "Heat the oven to 200 °C. Toss the squash with 1 tbsp olive oil, salt and pepper.",
      "Roast for 20–25 minutes, turning once, until golden and tender. Let it cool slightly.",
      "Whisk the remaining olive oil with the honey and balsamic vinegar.",
      "Toss the greens with half the dressing and arrange on a plate.",
      "Top with the squash, nuts, cheese and cranberries, and drizzle with the rest of the dressing.",
    ],
  },

  "tomato-ricotta-salad": {
    servings: 1,
    prepMinutes: 10,
    cookMinutes: 0,
    difficulty: "easy",
    ingredients: [
      { item: "Ripe mixed tomatoes (heirloom and cherry)", amount: "200 g" },
      { item: "Fresh ricotta", amount: "80 g" },
      { item: "Fresh basil leaves", amount: "6" },
      { item: "Extra-virgin olive oil", amount: "2 tbsp" },
      { item: "Balsamic glaze", amount: "1 tsp" },
      { item: "Lemon zest", amount: "1/2 lemon" },
      { item: "Flaky salt and black pepper", amount: "to taste" },
    ],
    steps: [
      "Slice the large tomatoes and halve the cherry tomatoes. Season with flaky salt and let them sit for 5 minutes.",
      "Stir the lemon zest, a pinch of salt and 1 tsp olive oil into the ricotta.",
      "Spread the ricotta on a plate and arrange the tomatoes over it.",
      "Drizzle with the rest of the olive oil and the balsamic glaze.",
      "Finish with torn basil and black pepper.",
    ],
    tips: ["Never refrigerate the tomatoes: cold dulls their flavour."],
  },

  "coca-cola": {
    servings: 1,
    prepMinutes: 1,
    cookMinutes: 0,
    difficulty: "easy",
    ingredients: [
      { item: "Coca-Cola, chilled", amount: "1 can (355 ml)" },
      { item: "Ice cubes", amount: "1 glass" },
      { item: "Lemon slice (optional)", amount: "1" },
    ],
    steps: [
      "Fill a chilled glass with ice.",
      "Pour the Coca-Cola slowly down the side of the glass to keep the fizz.",
      "Add a lemon slice if the guest wants one, and serve right away.",
    ],
  },
};
