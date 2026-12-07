// Rawon Surabaya — one concrete Indonesian recipe, printed to /output/entry.txt.
// Gate: the entry must be UTF-8 text of 1 to 1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "RAWON SURABAYA — keluak-black beef soup. Serves 4.",
  "",
  "Beef: 500 g beef shank, 1.5 L water. Keluak: 4 nuts, cracked, flesh soaked in hot water 10 min. Paste, blended smooth: keluak flesh, 5 shallots, 3 garlic, 2 candlenuts, 2 cm turmeric, 2 cm ginger, 1 tsp coriander. Aromatics: 2 lemongrass, bruised, 3 cm galangal, 3 kaffir lime leaves, 2 salam leaves, salt and sugar.",
  "Serve with: steamed rice, 100 g bean sprouts, 2 salted eggs, sambal, lime, krupuk, spring onion, fried shallots.",
  "",
  "1. Simmer the beef on low heat for 90 minutes, until a fork slides in with no fight; skim the foam, keep the broth.",
  "2. Fry the paste in 2 tbsp oil, 5 minutes on medium, until fragrant and dark at the edges; stir into the broth with the aromatics, simmer 15 minutes, season.",
  "3. Slice the beef. Ladle the broth over rice, top with beef, sprouts and egg.",
  "4. Finish with krupuk, spring onion, fried shallots, lime, sambal if you dare. Glossy black, nutty, faintly smoky — one spoonful and the whole table goes quiet.",
];

const recipe = lines.join("\n");
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
if (!recipe.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
console.log(`\n[ok] ${chars} characters written to /output/entry.txt`);
