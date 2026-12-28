/**
 * What moves on the sets for the classes, by set. They're written like the ones in index.mjs, with the class's own symbol from
 * `dndCrest`. scripts/pictures.mjs reads the symbols from what the player has installed, so these are only for D&D worlds.
 */
export const CLASSES = {
  artificer: /* glsl */`
    // A blueprint, with its machine already turning, and brass where the magic has taken hold
    vec2 p = spot + (side.xy * 90.0);
    float worn = dndCloud(vec3(p / 26.0, 3.0)).x;
    paint = mix(#0c3468, #1c5c98, worn);
    vec2 fine = abs(fract(p / 5.0) - 0.5) * 5.0, broad = abs(fract(p / 25.0) - 0.5) * 25.0;
    paint = mix(paint, #58a0d0, max(dndLine(2.5 - max(fine.x, fine.y), 0.12) * 0.15, dndLine(12.5 - max(broad.x, broad.y), 0.22) * 0.35));
    float ink = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 46.0 - (n * 16.0);
      vec2 grid = (p / size) + (n * 0.5), cell = floor(grid), at = (fract(grid) - 0.5) * size;
      float way = mod(cell.x + cell.y + n, 2.0) < 0.5 ? 1.0 : -1.0;
      vec2 turned = dndTurn(at, way * time * mix(0.30, 0.55, n));
      float r = length(turned), a = atan(turned.y, turned.x), big = size * 0.36;
      // Only its outline is drawn, with its teeth, hub and spokes
      float teeth = smoothstep(-0.35, 0.35, sin(a * mix(12.0, 9.0, n))) * big * 0.17;
      float gear = max(dndLine(r - big - teeth, 0.40), dndLine(r - (big * 0.72), 0.30));
      gear = max(gear, dndLine(r - (big * 0.22), 0.35));
      float spoke = abs(fract((a / 6.2832 * 5.0) + 0.5) - 0.5) * 6.2832 / 5.0 * r;
      gear = max(gear, dndLine(spoke, 0.30) * step(big * 0.22, r) * step(r, big * 0.72));
      ink = max(ink, gear * mix(0.65, 0.25, n));
    }
    paint = mix(paint, #d8f0ff, ink);
    vec3 which;
    vec2 to = dndPlace(spot + (side.yz * 90.0), 38.0, which);
    float mark = dndCrest(to * 1.04), beat = pow(0.5 + (0.5 * sin((time * 1.1) + (which.x * 20.0))), 3.0);
    paint = mix(paint, #08203c, dndCrest(to * 0.90) * 0.9);
    vec3 brass = mix(#a85c18, #ffdc80, clamp(0.5 + (to.y * 0.45) + (to.x * 0.2), 0.0, 1.0));
    paint = mix(paint, mix(brass, #fff8d8, beat * 0.55), mark);
    shine = (#48b0ff * ink * 0.10) + (#ffa030 * mark * beat * 0.28);`,
  barbarian: /* glsl */`
    // Rage that smoulders: slow heat under the skin, and axes that sway with it. Nothing flashes
    vec3 heat = dndCloud(vec3(spot.x / 17.0, (spot.y / 30.0) - (time * 0.16), (time * 0.05) + (side.x * 9.0)));
    paint = mix(#2c0a08, #a81c10, smoothstep(0.25, 0.85, heat.x));
    float ember = smoothstep(0.52, 0.85, heat.x);
    paint = mix(paint, #e0481c, ember * 0.55);
    // Three claw marks, torn right across
    vec2 torn = dndTurn(spot, 0.9 + ((side.y - 0.5) * 0.8));
    float lane = (fract(torn.y / 9.0) - 0.5) * 9.0, taper = 1.0 - smoothstep(8.0, 42.0, abs(torn.x + (floor(torn.y / 9.0) * 5.0)));
    float claw = dndLine(lane + ((side.z - 0.5) * 1.5), 1.3 * taper) * step(0.04, taper) * step(abs(torn.y), 13.5);
    paint = mix(paint, #140404, claw * 0.85);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 34.0, which);
    float mark = dndCrest(dndTurn(at, ((which.x - 0.5) * 0.7) + (0.14 * sin((time * 0.6) + (which.y * 6.28)))));
    paint = mix(paint, mix(#c89468, #ecd4ac, clamp(0.5 + (at.y * 0.5), 0.0, 1.0)), mark);
    shine = #ff3010 * ember * 0.07 * (1.0 - mark);`,
  bard: /* glsl */`
    // Staves that ripple along with the tune, and the notes on them
    vec3 air = dndCloud(vec3(spot / 32.0, (time * 0.10) + (side.x * 9.0)));
    paint = mix(#4c0c4c, #b42c84, smoothstep(0.2, 0.8, air.x));
    float wave = (sin((spot.x * 0.075) - (time * 1.1) + (side.y * 6.0)) * 5.0) + (sin((spot.x * 0.034) + (time * 0.6)) * 4.0);
    float y = spot.y - wave + (side.z * 40.0), stave = floor(y / 34.0), within = (fract(y / 34.0) - 0.5) * 34.0;
    float row = within / 3.6, lines = dndLine((fract(row + 0.5) - 0.5) * 3.6, 0.28) * step(abs(row), 2.4);
    paint = mix(paint, #f4c878, lines * 0.75);
    float x = (spot.x + (time * 5.0) + (stave * 17.0)) / 13.0;
    vec3 own = dndHash(vec3(floor(x), stave, side.x * 20.0));
    vec2 head = vec2((fract(x) - 0.5) * 13.0, within - ((floor(own.x * 5.0) - 2.0) * 3.6));
    vec2 egg = dndTurn(head, -0.45);
    float note = smoothstep(1.12, 0.86, length(egg / vec2(2.6, 1.9)));
    note = max(note, dndLine(head.x - 2.0, 0.42) * step(0.0, head.y) * step(head.y, 11.0));
    note = max(note, dndLine(head.y - 10.4 + ((head.x - 2.0) * 0.55), 0.75) * step(2.0, head.x) * step(head.x, 5.4) * step(0.45, own.z));
    note *= step(0.22, own.y);
    paint = mix(paint, #fff4d8, note);
    vec2 at = vec2(fract((spot.x - (time * 2.5) + (side.y * 60.0)) / 62.0) - 0.5, (within - 17.0 + (34.0 * step(within, 0.0))) / 62.0) * 62.0 / 13.0;
    dndUnit = 13.0;
    float mark = dndCrest(at);
    paint = mix(paint, #ffc848, mark);
    shine = #ff9c50 * ((mark * 0.14) + (note * 0.12));`,
  cleric: /* glsl */`
    // A rose window round each number, in ivory, gold and blue glass, with the sun moving slowly round behind it
    float r = length(q), turn = atan(q.x, q.y) / 6.2832;
    float worn = dndCloud(vec3(spot / 9.0, side.x * 30.0)).x;
    // The clear middle, a ring of petals, then the blue beyond them
    float petal = abs(fract(turn * 12.0) - 0.5) * 2.0, tip = 1.22 + (0.20 * sqrt(max(0.0, 1.0 - (petal * petal))));
    float inner = step(r, 0.80), outer = step(tip, r);
    float odd = mod(floor(turn * 12.0), 2.0);
    vec3 pane = mix(mix(#e8b848, #f4d888, abs(odd)), #fff4d8, inner);
    pane = mix(pane, #5c98d0, outer);
    float light = 0.5 + (0.5 * cos((turn * 6.2832) - (time * 0.55) - (side.x * 6.0)));
    light *= light * smoothstep(0.0, 0.8, r);
    paint = pane * mix(0.70, 1.15, light) * mix(0.90, 1.06, worn);
    // The class's symbol, painted on every other petal
    float middle = (floor(turn * 12.0) + 0.5) * 6.2832 / 12.0;
    vec2 out_ = vec2(sin(middle), cos(middle));
    dndUnit = dndReach * 0.19;
    vec2 at = vec2(dot(spot, vec2(out_.y, -out_.x)), dot(spot, out_) - (dndReach * 1.06)) / dndUnit;
    paint = mix(paint, #8c5c14, dndCrest(at) * (1.0 - abs(odd)) * (1.0 - inner) * (1.0 - outer) * 0.75);
    // The lead between the panes
    float lead = dndLine((r - 0.80) * dndReach, 0.55);
    lead = max(lead, dndLine((r - tip) * dndReach * 0.8, 0.55));
    lead = max(lead, dndLine((1.0 - petal) * r * dndReach * 3.1416 / 12.0, 0.45) * (1.0 - inner) * (1.0 - outer));
    paint = mix(paint, #4c3820, lead);
    shine = pane * light * 0.20 * (1.0 - lead) * (1.0 - inner);`,
  druid: /* glsl */`
    // The rings of an old tree, that turn slowly with the seasons, and a few tracks pressed into the wood
    vec3 bend = dndCloud(vec3((spot + (side.xy * 60.0)) / 34.0, 3.0));
    vec2 heart = (side.yz - 0.5) * dndReach * 2.2;
    float rings = (length(spot - heart) + ((bend.x - 0.5) * 22.0)) / 5.0;
    vec3 own = dndHash(vec3(floor(rings), side.x * 20.0, 4.0));
    // Spring to autumn and back, spreading out from the middle. All of it is dark enough for the pale numbers
    float year = 0.5 + (0.5 * sin((time * 0.12) - (rings * 0.07) + (side.z * 6.2832)));
    vec3 season = mix(#3c7828, #245820, smoothstep(0.0, 0.5, year));
    season = mix(season, #8c4c1c, smoothstep(0.60, 1.0, year));
    paint = season * mix(0.82, 1.08, own.x);
    float groove = min(fract(rings), 1.0 - fract(rings));
    paint = mix(paint * 0.55, paint, smoothstep(0.02, 0.20, groove));
    // Not every place has one
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 40.0, which);
    at = dndTurn(at * 1.25, (which.y - 0.5) * 1.2);
    dndUnit /= 1.25;
    float some = step(0.30, which.z), paw = dndCrest(at) * some;
    float lip = dndCrest(at + vec2(-0.05, 0.08)) * some * (1.0 - paw);
    paint = mix(paint, paint * 1.5, lip * 0.6);
    paint = mix(paint, #14280c, paw * 0.75);`,
  fighter: /* glsl */`
    // Plate armour, scratched and riveted, as the light catches it
    vec2 p = spot + (side.xy * 70.0);
    float row = floor(p.y / 19.0);
    p.x += mod(row, 2.0) * 15.0;
    vec2 cell = vec2(floor(p.x / 30.0), row), in_ = (fract(p / vec2(30.0, 19.0)) - 0.5) * vec2(30.0, 19.0);
    vec3 own = dndHash(vec3(cell, 4.0));
    float brush = dndNoise(vec3(p.x / 22.0, p.y * 1.1, own.x * 20.0)).x;
    float sweep = fract((dot(spot, vec2(0.0075, 0.0045))) - (time * 0.13) + (own.y * 0.10));
    float light = exp(-pow((sweep - 0.5) * 9.0, 2.0));
    paint = mix(#3c4452, #8c98a8, (brush * 0.6) + (in_.y / 48.0) + 0.2);
    paint = mix(paint, #f4f8ff, light * 0.75);
    float nick = dndLine(dot(in_, normalize(own.xy - 0.5)) - ((own.z - 0.5) * 8.0), 0.35) * step(length(in_ - ((own.yz - 0.5) * 12.0)), 6.0);
    paint = mix(paint, #dce4f0, nick * 0.55);
    vec2 edge = vec2(15.0, 9.5) - abs(in_);
    paint = mix(#14181f, paint, smoothstep(0.2, 1.1, min(edge.x, edge.y)));
    float rivet = length(edge - 2.8);
    paint = mix(paint, mix(#c89440, #fff0c0, light), smoothstep(1.35, 1.0, rivet));
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 38.0, which);
    float mark = dndCrest(at);
    paint = mix(paint, #14181f, dndCrest(at + vec2(-0.04, 0.06)) * 0.8);
    paint = mix(paint, mix(#b87824, #ffe89c, max(light, 0.5 + (at.y * 0.4))), mark);
    shine = #ffe0a0 * light * mark * 0.22;`,
  monk: /* glsl */`
    // A raked garden. Ripples pass through the sand as if it were water, and then it's still
    vec2 p = spot + (side.xy * 60.0);
    vec3 which;
    vec2 at = dndPlace(p, 40.0, which);
    float r = length(at) * dndUnit;
    float rake = min(r, 17.0 + (abs(spot.y) * 0.2)), mixed = smoothstep(13.0, 22.0, r);
    float since = fract((time * 0.12) + which.x), ring = exp(-pow((r - (since * 48.0)) / 4.0, 2.0)) * (1.0 - since);
    float groove = mix(0.5 + (0.5 * sin(rake * 2.1)), 0.5 + (0.5 * sin(spot.y * 1.9)), mixed);
    float grain = dndHash(floor(vec3(spot * 2.0, side.x * 50.0))).x;
    paint = mix(#b8946c, #f0dcb8, (groove * 0.75) + (grain * 0.14) + (ring * 0.35));
    float mark = dndCrest(at * 1.18);
    float stone = smoothstep(12.8, 12.0, r);
    paint = mix(paint, #7c5c40, smoothstep(15.5, 12.0, length((at * dndUnit) + vec2(-1.2, 1.4))) * 0.6);
    paint = mix(paint, mix(#17405c, #3488a4, smoothstep(-1.0, 1.0, at.y + (0.3 * sin(time * 0.7)))), stone);
    paint = mix(paint, mix(#c8f0f0, #ffffff, ring), mark * stone);
    shine = #60d0e0 * mark * stone * (0.06 + (0.25 * exp(-since * 7.0)));`,
  paladin: /* glsl */`
    // An oath, kept: blue cloth and golden wings, with a steady light of their own
    float r = length(q);
    float weave = dndNoise(vec3(spot.x / 3.0, spot.y / 26.0, side.x * 9.0)).x;
    paint = mix(#0c2c70, #2c68c0, (weave * 0.5) + (0.35 * smoothstep(1.8, 0.2, r)));
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0) + vec2(0.0, sin((time * 0.7) + (side.y * 6.0)) * 1.5), 31.0, which);
    float mark = dndCrest(at), warm = 0.5 + (0.5 * sin((time * 0.6) + (which.x * 6.2832)));
    paint = mix(paint, mix(#d8a83c, #ffe8a0, warm * 0.6), mark);
    shine = #ffcc60 * mark * mix(0.10, 0.22, warm);
    rim = #ffd470;
    glow = #ffc450 * mark * mix(0.10, 0.20, warm);`,
  ranger: /* glsl */`
    // A map of wild hills, that goes by underfoot, with the trail marked out
    vec2 p = spot + (side.xy * 90.0) + vec2(time * 1.3, time * 0.7);
    float high = dndCloud(vec3(p / 38.0, 3.0)).x, level = high * 15.0;
    paint = mix(#14382c, #7c9444, smoothstep(0.25, 0.78, high));
    paint *= mix(0.88, 1.10, mod(floor(level), 2.0));
    float near = min(fract(level), 1.0 - fract(level));
    float heavy = step(mod(floor(level + 0.5), 4.0), 0.5);
    paint = mix(paint, #e4d8a0, smoothstep(0.10, 0.03, near) * mix(0.45, 0.9, heavy));
    float trail = p.y - (sin(p.x * 0.055) * 16.0) - (sin(p.x * 0.021) * 11.0);
    trail = (fract(trail / 74.0) - 0.5) * 74.0;
    paint = mix(paint, #d84c24, dndLine(trail, 0.95) * step(0.38, fract(p.x / 6.0)));
    vec3 which;
    vec2 at = dndPlace(p + 31.0, 41.0, which);
    // The needle hunts, then settles
    float hunt = fract((time * 0.10) + which.x);
    at = dndTurn(at, sin(hunt * 34.0) * exp(-hunt * 6.0) * 0.8);
    float mark = dndCrest(at);
    paint = mix(paint, #0c241c, smoothstep(1.12, 0.96, length(at)) * 0.55);
    paint = mix(paint, #fff2c0, mark);`,
  rogue: /* glsl */`
    // Moonlight through the shutters. What's on the wall only shows where it falls
    float stone = dndCloud(vec3((spot + (side.xy * 60.0)) / 8.0, 3.0)).x;
    paint = mix(#0c0c14, #24222f, stone);
    vec2 p = dndTurn(spot, 0.45);
    float slats = (p.y + (sin((time * 0.35) + (side.x * 6.0)) * 13.0)) / 12.0;
    float moon = smoothstep(0.14, 0.26, fract(slats)) * smoothstep(0.86, 0.74, fract(slats));
    // Someone goes past the window
    float pass = abs(p.x - ((fract((time * 0.11) + side.y) - 0.5) * 230.0));
    moon *= mix(0.12, 1.0, smoothstep(9.0, 16.0, pass));
    vec3 lit = mix(#38506c, #90b0cc, stone);
    paint = mix(paint, lit, moon * 0.8);
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 30.0, which);
    float mark = dndCrest(dndTurn(at, (which.x - 0.5) * 0.5));
    paint = mix(paint, mix(#201c2c, #ffe08c, moon), mark);
    float glint = pow(0.5 + (0.5 * sin((at.x * 2.0) + (at.y * 3.0) - (time * 1.7))), 14.0);
    paint = mix(paint, #ffffff, glint * mark * moon);
    shine = #ffd470 * mark * moon * (0.06 + (glint * 0.5));`,
  sorcerer: /* glsl */`
    // Wild magic. It never does the same thing twice
    vec3 bend = dndCloud(vec3(spot / 24.0, (time * 0.24) + (side.x * 9.0)));
    vec3 more = dndNoise(vec3((spot + ((bend.xy - 0.5) * 60.0)) / 17.0, time * 0.3));
    float hue_ = (more.x * 1.3) + (time * 0.07) + side.y;
    vec3 tone = 0.5 + (0.5 * cos(6.2832 * (hue_ + vec3(0.0, 0.33, 0.62))));
    tone = mix(tone, vec3(0.80, 0.04, 0.10), 0.35);
    float vein = smoothstep(0.09, 0.0, abs(more.y - 0.5)), pool = smoothstep(0.25, 0.75, bend.z);
    paint = mix(tone * tone * 0.10, tone * 0.62, pool * 0.75);
    paint = mix(paint, mix(tone, #ffffff, 0.35), vein * pool);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) + vec2(0.0, time * -2.0), 31.0, which);
    at.x += sin((at.y * 4.0) + (time * 3.0)) * 0.05 * (at.y + 1.0);
    float mark = dndCrest(at);
    paint = mix(paint, #180410, dndCrest(at * 0.92) * 0.65);
    paint = mix(paint, mix(#ffb050, tone, 0.35 + (smoothstep(0.0, 1.0, at.y) * 0.5)), mark);
    shine = tone * ((vein * pool * 0.30) + (mark * 0.18));
    rim = tone * 0.9;
    glow = tone * ((vein * pool * 0.22) + (mark * 0.12));`,
  warlock: /* glsl */`
    // The patron's eye, burning like an eclipse, and what it has hold of you with
    float r = length(q), a = atan(q.y, q.x);
    vec3 dark = dndCloud(vec3(spot / 25.0, (time * 0.12) + (side.x * 9.0)));
    paint = mix(#0c0414, #34104c, smoothstep(0.25, 0.80, dark.x));
    float light = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i);
      float reach_ = a + (sin((r * mix(3.6, 5.0, n)) - (time * mix(0.9, 1.3, n)) + (n * 2.0) + (side.y * 6.0)) * 0.42) + (n * 0.5);
      float off = abs(fract(reach_ * mix(5.0, 4.0, n) / 6.2832) - 0.5) * 2.0;
      float wide = mix(0.10, 0.55, smoothstep(0.7, 2.0, r));
      float arm = smoothstep(wide, wide - 0.10, off) * smoothstep(0.62, 0.75, r);
      float lip = smoothstep(0.12, 0.0, abs(off - wide)) * smoothstep(0.62, 0.80, r);
      paint = mix(paint, mix(#1c3c2c, #0c1814, n), arm);
      light = max(light, lip * mix(0.35, 0.8, n));
    }
    float ring = exp(-abs(r - 0.72 - ((dark.y - 0.5) * 0.12)) * 13.0);
    paint = mix(paint, #48e888, light * 0.7);
    paint = mix(paint, #d0ffc0, ring * 0.8);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 27.0, which);
    float wake = pow(0.5 + (0.5 * sin((time * 0.8) + (which.x * 40.0))), 3.0);
    float mark = dndCrest(at) * mix(0.30, 1.0, wake) * smoothstep(0.75, 1.1, r);
    paint = mix(paint, #e8a0ff, mark);
    shine = (#30e070 * ((light * 0.30) + (ring * 0.55))) + (#a838ff * mark * wake * 0.75);
    rim = #40d878;
    glow = (#30e070 * ((light * 0.16) + (ring * 0.5))) + (#a838ff * mark * wake * 0.6);`,
  wizard: /* glsl */`
    // A spellbook writing itself, line after line
    float worn = dndCloud(vec3((spot + (side.xy * 60.0)) / 20.0, 3.0)).x;
    paint = mix(#d8bc84, #f8ecc8, smoothstep(0.2, 0.7, worn));
    float line_ = floor(spot.y / 6.5), y = (fract(spot.y / 6.5) - 0.5) * 6.5;
    float count = -line_ + (side.x * 30.0);
    // The pen starts each line as it ends the one above
    float pen = ((time * 0.30) - (count * 0.09)), page = floor(pen);
    float reach_ = fract(pen) * 5.0;
    vec3 row = dndHash(vec3(line_, page, side.y * 20.0));
    float x = spot.x + 60.0, letter = floor(x / 3.1);
    vec3 own = dndHash(vec3(letter, line_, page + (side.y * 20.0)));
    vec2 at = vec2((fract(x / 3.1) - 0.5) * 3.1, y);
    float ink = dndLine(at.x - ((own.x - 0.5) * 1.6), 0.30) * step(abs(at.y), 1.0 + (own.y * 1.2));
    ink = max(ink, dndLine(at.y - ((own.y - 0.5) * 2.2) - (at.x * (own.z - 0.5) * 1.6), 0.30) * step(abs(at.x), 1.35));
    ink *= step(0.17, own.z);
    float behind = reach_ - (x / 120.0), written = smoothstep(0.0, 0.02, behind) * smoothstep(5.0, 4.0, reach_);
    float wet = exp(-max(behind, 0.0) * 5.0) * written;
    paint = mix(paint, mix(#38285c, #2878ff, wet), ink * written * 0.85);
    vec3 which;
    vec2 to = dndPlace(spot + (side.yz * 90.0), 37.0, which);
    float mark = dndCrest(to), plate = smoothstep(1.16, 1.06, length(to));
    float beat = 0.5 + (0.5 * sin((time * 0.9) + (which.x * 9.0)));
    paint = mix(paint, mix(#1c3480, #3458b8, 0.5 + (to.y * 0.4)), plate);
    paint = mix(paint, #f0c860, dndLine((length(to) - 1.04) * dndUnit, 0.55));
    paint = mix(paint, mix(#f0c860, #ffffff, beat * 0.6), mark * plate);
    shine = (#3c80ff * ink * wet * (1.0 - plate) * 0.5) + (#70a8ff * mark * beat * 0.12);`
};
