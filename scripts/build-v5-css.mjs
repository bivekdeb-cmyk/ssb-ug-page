// Builds src/app/v5/v5-literals.css: /v5 is /v4 in the SSB design system's dark mode (2026-12-02). /v4's
// stylesheets (and the /v3 and UG sheets it loads) write many colours as literals rather than through the
// --v4-* variables that ./src/app/v5/v5.css re-points. This script re-emits every declaration that holds one
// of those literals under the same selector made one class stronger with .v5-root, its colours swapped for
// the design system's (ssx-ui 0.7.0, [data-brand='ssb'][data-theme='dark']). Re-run after editing /v4's CSS:
//
//   node scripts/build-v5-css.mjs
//
import { readFileSync, writeFileSync } from 'node:fs';
import postcss from 'postcss';

const SOURCES = [
  'src/sections/ug/ug-dark.css',
  'src/sections/ug/ug-slice-a.css',
  'src/sections/ug/ug-slice-b.css',
  'src/sections/ug/ug-slice-c.css',
  'src/sections/ug/ug-slice-d.css',
  'src/sections/v3/system/tokens.css',
  'src/sections/v3/system/primitives.css',
  'src/sections/v3/hero.css',
  'src/sections/v3/glance.css',
  'src/sections/v3/vision.css',
  'src/sections/v3/pillars.css',
  'src/sections/v4/careers/careers-bento.css',
  'src/app/v4/v4.css',
  'src/app/v4/v4-fold.css',
  'src/app/v4/v4-a.css',
  'src/app/v4/v4-b.css',
  'src/app/v4/v4-c.css',
  'src/app/v4/v4-fix-a.css',
  'src/app/v4/v4-fix-b.css',
  'src/app/v4/v4-fix-c.css',
  'src/app/v4/v4-fix-d.css',
];
const OUT = 'src/app/v5/v5-literals.css';

// /v4 and /v3's colours → the system's. Solid inks go to the content tokens; the cream used as a tint
// (hairlines, glass) goes to white at the same alpha, as the system's own glass does.
const SOLID = {
  '8 19 13': '0 0 0', // ground → surface-page
  '5 13 8': '0 0 0',
  '8 25 15': '0 15 4', // the forest wash's foot → ssb-dark-2
  '13 27 19': '10 10 10', // ground-2 → surface-subtle
  '12 33 22': '18 18 18', // card → surface-default
  '17 44 30': '33 33 33', // card inset → surface-raised
  '15 31 22': '18 18 18',
  '10 36 22': '0 25 5', // forest → surface-brand-subtle
  '14 51 32': '0 35 10', // forest card → ssb-dark-4
  '18 59 38': '0 46 17', // forest card inset → ssb-dark-5
  '19 102 64': '0 83 42', // the pillars' plates → ssb-dark-8
  '237 234 224': '212 212 212', // ink 1 → content-primary
  '179 184 172': '163 163 163', // ink 2 → content-secondary
  '152 161 150': '138 138 137', // ink 3 → #8A8A89
  '118 196 150': '123 201 154', // mint → content-brand
  '142 230 176': '123 201 154', // /v3's mint → content-brand
};
const TINT = { ...SOLID, '237 234 224': '255 255 255', '180 228 198': '255 255 255' };

const hexToRgb = (h) => {
  const x = h.length === 4 ? [...h.slice(1)].map((c) => c + c).join('') : h.slice(1);
  return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)).join(' ');
};
const rgbToHex = (s) => '#' + s.split(' ').map((n) => Number(n).toString(16).padStart(2, '0')).join('');

function mapValue(v) {
  let hit = false;
  let out = v.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi, (m) => {
    const to = SOLID[hexToRgb(m.toLowerCase())];
    if (!to) return m;
    hit = true;
    return rgbToHex(to);
  });
  out = out.replace(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[/,]\s*([\d.]+%?))?\s*\)/gi, (m, r, g, b, a) => {
    const key = `${r} ${g} ${b}`;
    const to = (a !== undefined ? TINT : SOLID)[key];
    if (!to) return m;
    hit = true;
    return a !== undefined ? `rgb(${to} / ${a})` : `rgb(${to})`;
  });
  return hit ? out : null;
}

// the selector one class stronger, scoped to /v5
// a selector list split on its top-level commas only (not those inside :is() / :not() / :has())
function splitList(sel) {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (const ch of sel) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      parts.push(cur);
      cur = '';
    } else cur += ch;
  }
  parts.push(cur);
  return parts;
}

function scope(sel) {
  return splitList(sel)
    .map((s) => {
          s = s.trim();
      if (s.includes('.v4-root')) return s.replace('.v4-root', '.v4-root.v5-root');
      // html / :root / body prefixes: .v5-root goes after body (or after html, before the rest)
      const m = s.match(/^((?::root)*\s*(?:html(?::has\([^)]*\))?)?(?:\s*body)?)(\s+|$)(.*)$/);
      if (m && m[1].trim()) {
        if (!m[3]) return `${m[1]}:has(.v5-root)`;
        return `${m[1]} .v5-root ${m[3]}`;
      }
      return `.v5-root ${s}`;
    })
    .join(',\n');
}

const out = postcss.root();
let count = 0;
for (const file of SOURCES) {
  const root = postcss.parse(readFileSync(file, 'utf8'), { from: file });
  root.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && /keyframes/i.test(rule.parent.name)) return;
    const decls = [];
    rule.each((d) => {
      if (d.type !== 'decl') return;
      const v = mapValue(d.value);
      if (v !== null) decls.push(postcss.decl({ prop: d.prop, value: v, important: d.important }));
    });
    if (!decls.length) return;
    const r = postcss.rule({ selector: scope(rule.selector) });
    decls.forEach((d) => r.append(d));
    count += decls.length;
    // keep the rule's @media / @supports wrappers
    let node = r;
    let p = rule.parent;
    while (p && p.type === 'atrule') {
      const a = postcss.atRule({ name: p.name, params: p.params });
      a.append(node);
      node = a;
      p = p.parent;
    }
    out.append(node);
  });
}
const head = `/* GENERATED by scripts/build-v5-css.mjs from /v4's stylesheets. Do not edit; re-run the script.
   /v4's literal colours, re-emitted under .v5-root in the SSB design system's dark tokens (${count} declarations). */\n`;
writeFileSync(OUT, head + out.toString() + '\n');
console.log(`${OUT}: ${count} declarations`);
