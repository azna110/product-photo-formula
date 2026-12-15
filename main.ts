import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA (swap only the brackets): Studio e-commerce photo of [product] in [colour/material], [hero detail] to camera. ANGLE: centred three-quarter, eye level. LENS: 85mm, f/8, sharp throughout. BACKGROUND: seamless [white/pastel] sweep, soft floor shadow. LIGHTING: large softbox 45° left, white fill card right, faint rim light behind. STYLE: premium catalogue, square crop, product at 70% of frame, true colours, one [matching prop] beside it; no text, hands, clutter or distortion.

EXAMPLE: Matte sage ceramic mug, handle right, centred three-quarter at eye level, 85mm f/8, seamless warm-white sweep with soft floor shadow, softbox left, fill card right, faint rim light, one eucalyptus sprig beside it, premium catalogue style, no text.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`\n[${entry.length} characters, ${entry.split(/\s+/).length} words]`);
