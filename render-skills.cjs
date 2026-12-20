// Run node render-skills.cjs after editing skills.local.json. No build is needed for Pages.
const fs = require('node:fs');
const path = require('node:path');
const file = name => path.join(__dirname, name);
const {categories, skills} = JSON.parse(fs.readFileSync(file('skills.local.json'), 'utf8'));
const seen = new Set();
if (new Set(categories).size !== categories.length) throw Error('Duplicate category');
for (const skill of skills) {
  const key = skill.name.trim().toLowerCase();
  if (!key || seen.has(key) || !categories.includes(skill.category) ||
      !Number.isFinite(skill.order) || typeof skill.visible !== 'boolean') {
    throw Error('Duplicate or invalid skill: ' + skill.name);
  }
  seen.add(key);
}

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderCategory(category) {
  const badges = skills.filter(s => s.visible && s.category === category)
    .sort((a, b) => a.order - b.order)
    .map(s => '      <li>' + escapeText(s.name.trim()) + '</li>');
  if (!badges.length) return '';
  return ['  <div class="skill-card">', '    <h3>' + escapeText(category) + '</h3>',
    '    <ul role="list">', ...badges, '    </ul>', '  </div>'].join('\n');
}

const html = fs.readFileSync(file('index.html'), 'utf8');
const start = '<!-- skills:start -->';
const end = '<!-- skills:end -->';
const from = html.indexOf(start);
const to = html.indexOf(end);
if (from < 0 || to <= from) throw Error('Missing skills markers');
const cards = categories.map(renderCategory).filter(Boolean);
const section = [start, '<div class="skills-grid">', ...cards, '</div>', ''].join(html.includes('\r\n') ? '\r\n' : '\n');
fs.writeFileSync(file('index.html'), html.slice(0, from) + section + html.slice(to));
console.log('Rendered ' + cards.length + ' categories');
