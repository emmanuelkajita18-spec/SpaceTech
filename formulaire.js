// Coordonnées qui reçoivent les commandes (à modifier ici)
const NUMERO = '243848807740';
const EMAIL = 'spacetech203@gmail.com';
const form = document.getElementById('commande');
const etat = document.getElementById('etat');

// Construit un message clair à partir des champs remplis
function message() {
  const donnees = new FormData(form);
  const lignes = ['NOUVELLE COMMANDE SPACETECH', ''];
  new Set(donnees.keys()).forEach(function (nom) {
    const valeur = donnees.getAll(nom).join(', ').trim();
    if (valeur) lignes.push('▪ ' + nom + ' : ' + valeur);
  });
  return lignes.join('\n');
}
// WhatsApp : ouvre la discussion avec le message déjà écrit
form.addEventListener('submit', function (e) {
  e.preventDefault();
  location.href = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(message());
});
// E-mail : ouvre l'application e-mail du visiteur
document.getElementById('mail').addEventListener('click', function () {
  if (!form.reportValidity()) return;       // vérifie les champs obligatoires
  location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Commande SpaceTech') +
    '&body=' + encodeURIComponent(message());
});
// Secours : copier le message
document.getElementById('copier').addEventListener('click', function () {
  if (!form.reportValidity()) return;
  navigator.clipboard.writeText(message()).then(
    function () { etat.textContent = 'Message copié.'; },
    function () { etat.textContent = 'Copie impossible sur cet appareil.'; });
});
