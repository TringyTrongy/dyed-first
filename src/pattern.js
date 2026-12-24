/** Patterns are 24 by 24 knots, drawn as a left half and mirrored. Each letter is a colour of thread. */
export const INKS = { r: ['Red', '#b3122a'], w: ['White', '#f6efe0'], y: ['Yellow', '#f2b01e'], g: ['Green', '#2f8a4e'], k: ['Black', '#22131f'] };
export const HALF = 12, SIDE = 24;
export const PATTERNS = {
  Elephants: `
rrrrrrrrrrrw
rrrrrrrrrrwy
rrrrrrrrrwyk
rrrrrrrrrrwy
rrrkkkrrrrrw
rrkkkkkrrrrr
rkkwkkkkkkkr
rkkkkkyyyykr
rkkkkkygygkk
rkrkkkyyyykk
rkwkkkkkkkrk
rkrwkkkkkkrk
kkrrkkkkkkrr
krrrkkrrkkrr
rrrrkkrrkkrr
rrrrkkrrkkrr
rrrrwwrrwwrr
rrrrrrrrrrrr
gggggggggggg
wwrrwwrrwwrr
rwwrrwwrrwwr
rrwwrrwwrrww
gggggggggggg
rrrrrrrrrrrr`,
  Lattice: `
wkrrrrrrrrrr
kwkrrrrrrrrr
rkwkrrrryrrr
rrkwkrryyyrr
rrrkwkryyyrr
rrrrkwkryrrg
rrrrrkwkrrgg
rrgrrrkwkrgw
rgggrrrkwkgw
rrgrrrrrkwkg
rrrrryrrrkwk
rrrryyyrrrkw
rrrryyyrrrkw
rrrrryrrrkwk
rrgrrrrrkwkg
rgggrrrkwkgw
rrgrrrkwkrgw
rrrrrkwkrrgg
rrrrkwkryrrg
rrrkwkryyyrr
rrkwkrryyyrr
rkwkrrrryrrr
kwkrrrrrrrrr
wkrrrrrrrrrr`,
  Parrots: `
kkkkkkkkkkkk
wykwykwykwyk
kkkkkkkkkkkk
rrrrrrrrrrrr
rrrggggrrrry
rrggwggyrryy
rrggggyyrryw
rrrggggrrryy
rrrgggggrrry
rrrggkgggrrg
rrrggkkggrrg
rrrrgkkgggrg
rrrrggkggggg
rrrrrggggrrg
rrrrrrggrrrg
rrrrryryrrrg
rrrryyryyrgg
rrrgrrrrrrgr
rrggggggggrr
rrrrrrrrrrrr
kkkkkkkkkkkk
kywkywkywkyw
kkkkkkkkkkkk
rrrrrrrrrrrr`,
};
export const read = (text) => { const rows = text.trim().split('\n'); if (rows.length !== SIDE || rows.some((r) => r.length !== HALF || [...r].some((c) => !INKS[c]))) throw new Error('bad pattern'); return rows.join(''); };
/** Colour of the knot at a column and row. The pattern repeats for ever. */
export const knot = (cells, x, y) => { let c = ((x % SIDE) + SIDE) % SIDE; const r = ((y % SIDE) + SIDE) % SIDE; if (c >= HALF) c = SIDE - 1 - c; return cells[r * HALF + c]; };
export const pack = (cells) => cells.replace(/(.)\1*/g, (m, c) => (m.length > 1 ? m.length : '') + c);
export const unpack = (s) => { const out = s.replace(/(\d+)([a-z])/g, (_, n, c) => c.repeat(Math.min(+n, 400))); return out.length === HALF * SIDE && [...out].every((c) => INKS[c]) ? out : null; };
