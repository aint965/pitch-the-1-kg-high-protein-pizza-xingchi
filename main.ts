import { mkdirSync, writeFileSync } from "node:fs";

// v2: fixes the v1 audit defects —
// (1) protein is now broken down per ingredient so 137 g is verifiable;
// (2) the 50 g mushrooms and peppers are named, so the weights sum to 1,000 g;
// (3) sensory eating language (blistered crust, stretching cheese, charred edges);
// (4) "mix" replaces "knead" and the dough is rolled out — the real first-timer steps.
// v3: sensory fix for the two flat ingredients — "rich" passata, "juicy" chicken breast;
// "then" dropped to hold the 600-character cap. No amounts or protein numbers changed.
const PITCH =
  "One kilo of pizza, 137 grams of protein, zero apology. Mix 250 g fat-free Greek yoghurt into 250 g self-raising flour — 50 g of protein in the dough alone — and roll it out. Spread 150 g rich passata, scatter 150 g juicy chicken breast (46 g protein) and 120 g mozzarella (28 g), 50 g mushrooms and peppers, 30 g parmesan, chilli and oregano. Twenty minutes at 220°C: golden, bubbling, edges charred, cheese stretching. Friday-night takeaway that eats like a cheat, counts like meal prep. No protein powder, no weird flour, nothing the supermarket doesn't sell. Bake the whole kilo tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
