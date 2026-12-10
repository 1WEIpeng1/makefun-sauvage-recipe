// Sauvage at Home: One DIY Recipe — make.fun entry
// Writes one short DIY fragrance recipe recreating the Dior Sauvage scent
// from its public notes to /output/entry.txt.
// Gate: 1 to 1000 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Sauvage at Home — fresh spicy eau de toilette, inspired by Dior Sauvage (30 ml, about 20%). Top: 40 drops Calabrian bergamot. Heart: 8 drops Sichuan pepper, 20 drops lavender, 6 drops star anise. Base: 12 drops ambroxan, 10 drops vanilla absolute, 2 drops rosemary. Mix in this order — top, then heart, then base — in a 30 ml amber glass bottle and swirl gently. Macerate the neat concentrate 14 days in a cool dark cupboard, shaking once a day. Then add 24 ml perfumer's alcohol (95%) and rest 48 hours: final strength about 20%, an eau de toilette. Safety: patch-test one drop on your inner wrist and wait 24 hours; never spray on broken skin. Bergamot is phototoxic — keep sprayed skin out of strong sun for 12 hours. Alcohol is flammable — mix away from flames, ventilate the room, cap the bottle, and store upright, cool and dark, out of children's reach.";

const LIMIT = 1000;
const MARGIN = 5;
if (RECIPE.length > LIMIT - MARGIN) {
  throw new Error(
    `Recipe is ${RECIPE.length} characters; must stay at or under ${LIMIT - MARGIN}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
