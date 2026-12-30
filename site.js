'use strict';

const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigatie');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}

menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') === 'false';
  setMenu(opening);
  if (opening) navigation.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width:961px)').addEventListener('change', () => setMenu(false));

document.querySelectorAll('[data-popup]').forEach(button => {
  const panel = document.getElementById(button.dataset.popup);
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls',panel.id);
  button.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
});
document.querySelectorAll('dialog').forEach(panel => {
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.open) {
      event.preventDefault();
      panel.close();
    }
  });
  panel.querySelectorAll('[data-close],a[href^="#"]').forEach(button => {
    button.addEventListener('click', () => panel.close());
  });
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
});

const diensten = [...document.querySelectorAll('[data-advies]')];

diensten.forEach(button => button.addEventListener('click', () => {
  diensten.forEach(choice => {
    const current = choice === button;
    choice.setAttribute('aria-pressed',String(current));
    document.getElementById(choice.getAttribute('aria-controls')).hidden = !current;
  });
  const result = document.querySelector('.advies');
  if (window.matchMedia('(max-width:760px)').matches) {
    result.scrollIntoView({block:'nearest'});
  }
}));
