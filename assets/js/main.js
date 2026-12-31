const menu = document.querySelector('button');
const nav = document.querySelector('nav');
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.onclick = () => toggle(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});

const play = document.querySelector('.play-trailer');
play?.addEventListener('click', () => {
  const player = play.nextElementSibling.content.querySelector('iframe');
  play.replaceWith(player);
  player.focus();
}, {once: true});
