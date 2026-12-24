// Menu repliable sur téléphone
const bouton = document.querySelector('.burger');
const menu = document.querySelector('.menu');
document.documentElement.classList.add('js'); // sans JavaScript, le menu reste visible
bouton.addEventListener('click', function () {
  const ouvert = menu.classList.toggle('ouvert');
  bouton.setAttribute('aria-expanded', ouvert);
});
