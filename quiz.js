// Corrige le quiz quand on clique sur « Corriger »
const quiz = document.querySelector('.quiz');
quiz.addEventListener('submit', function (e) {
  e.preventDefault();                       // la page ne se recharge pas
  const questions = quiz.querySelectorAll('fieldset');
  let points = 0;
  questions.forEach(function (q) {
    const bonne = q.dataset.bonne;          // numéro de la bonne réponse
    const choix = q.querySelector('input:checked');
    const texte = q.querySelectorAll('label')[bonne].textContent.trim();
    const juste = choix !== null && choix.value === bonne;
    if (juste) points++;
    const retour = q.querySelector('.retour');
    retour.textContent = juste ? '✅ Bravo !' : '❌ Bonne réponse : ' + texte;
  });
  quiz.querySelector('.score').textContent = 'Score : ' + points + ' / ' + questions.length;
});
// « Recommencer » efface aussi les corrections
quiz.addEventListener('reset', function () {
  quiz.querySelectorAll('.retour, .score').forEach(function (p) { p.textContent = ''; });
});
