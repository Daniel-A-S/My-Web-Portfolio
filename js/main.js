const menu = document.querySelector('button');
const links = document.querySelector('nav');
function toggleMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'));
document.addEventListener('click', event => {
  if (event.target !== menu) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// Draw a family of curves behind the portrait.
const mesh = document.querySelector('.portrait svg');
for (let n = 0; n < 44; n++) {
  const line = document.createElementNS(mesh.namespaceURI, 'path');
  line.setAttribute('d', 'M0 '+(375+n*3)+' C210 '+(420-n*9)+' 380 '+(45+n*14)+' 700 '+(35+n*5));
  mesh.append(line);
}
