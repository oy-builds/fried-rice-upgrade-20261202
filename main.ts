import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `SMOKY CHARRED-SCALLION FRIED RICE — 2 cups cold day-old jasmine rice.
SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sugar, 1/2 tsp sesame oil, 1/4 tsp white pepper.
PROTEIN: 100g diced chicken thigh. VEG: 60g peas, 40g diced carrot. EGG: 1 egg, beaten, pinch of salt. AROMATICS: 3 spring onions (greens saved), 2 garlic cloves minced, 1 tsp grated ginger.
METHOD: Heat 1 tbsp oil in a wok on high till smoking, 30 sec. Fry chicken 2 min; remove. Add 1 tsp oil; fry garlic, ginger, onion whites 20 sec. Scramble in egg 30 sec. Add rice; toss 2 min on high till it crackles. Sauce round the wok's edge, toss 1 min. Return chicken, peas, carrot; toss 1 min. Fry greens in 1 tsp hot oil 20 sec till charred; scatter on top.
VARIATIONS: 100g prawns instead of chicken (90 sec); or 1 tsp chilli crisp and lime juice.
TIPS: 1) Day-old cold rice only — warm rice clumps. 2) Wok ripping hot, never crowded. 3) Sauce round the edge, never on the rice — it caramelises for wok hei.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // grader runs with /output
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
