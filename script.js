// Extrait jouable : trois questions reprises de src/content/subjects.ts
const QUESTIONS = [
  { from: 'Histoire', q: 'Quel peuple a inventé l’écriture cunéiforme ?', options: ['Les Grecs', 'Les Sumériens', 'Les Gaulois', 'Les Vikings'], answer: 1, why: 'Les Sumériens, en Mésopotamie, vers 3300 av. J.-C.' },
  { from: 'Musique', q: 'Le saxophone appartient à la famille des…', options: ['cuivres', 'bois', 'cordes', 'percussions'], answer: 1, why: 'Bien qu’il soit en métal, il produit le son avec une anche : c’est un bois.' },
  { from: 'Économie', q: '100 € placés à 10 % d’intérêts composés pendant 2 ans donnent…', options: ['120 €', '121 €', '110 €', '200 €'], answer: 1, why: '100 × 1,1 = 110 €, puis 110 × 1,1 = 121 €.' },
];

const root = document.getElementById('quiz');
const bimo = document.getElementById('quiz-bimo');
const installer = document.querySelector('a[download]').getAttribute('href');
let pos = 0;
let score = 0;

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const face = (name) => { bimo.src = `img/bimo-${name}.svg`; };

function ask() {
  const item = QUESTIONS[pos];
  face('concentre');
  const choices = el('div', { className: 'choices' });
  // ordre mélangé, comme dans le jeu
  const order = item.options.map((_, i) => i).sort(() => Math.random() - 0.5);
  const buttons = order.map((i) => {
    const b = el('button', { type: 'button', textContent: item.options[i] });
    b.addEventListener('click', () => reply(i));
    choices.append(b);
    return { i, b };
  });

  function reply(chosen) {
    const right = chosen === item.answer;
    if (right) score += 1;
    buttons.forEach(({ i, b }) => {
      b.disabled = true;
      if (i === item.answer) b.classList.add('good');
      else if (i === chosen) b.classList.add('bad');
    });
    face(right ? 'excite' : 'concentre');
    const next = el('button', { type: 'button', className: 'next', textContent: pos + 1 < QUESTIONS.length ? 'Question suivante' : 'Voir mon score' });
    next.addEventListener('click', () => { pos += 1; pos < QUESTIONS.length ? ask() : end(); root.querySelector('button, a')?.focus({ preventScroll: true }); });
    root.append(el('p', { className: 'why' }, el('b', { textContent: right ? 'Bravo ! ' : 'Pas tout à fait. ' }), item.why), next);
    next.focus({ preventScroll: true });
  }

  root.replaceChildren(
    el('p', { className: 'from' }, el('span', { textContent: item.from }), el('span', { textContent: `${pos + 1} sur ${QUESTIONS.length}` })),
    el('h3', { textContent: item.q }),
    choices,
  );
}

function end() {
  face(score === QUESTIONS.length ? 'excite' : 'heureux');
  const again = el('button', { type: 'button', className: 'next', textContent: 'Rejouer l’extrait' });
  again.addEventListener('click', () => { pos = 0; score = 0; ask(); });
  root.replaceChildren(
    el('p', { className: 'from' }, el('span', { textContent: 'Score' }), el('span', { textContent: `${score} sur ${QUESTIONS.length}` })),
    el('h3', { textContent: score === QUESTIONS.length ? 'Sans faute. Il en reste 178.' : 'Les 178 autres vous attendent.' }),
    el('div', {}, el('a', { className: 'button', href: installer, download: '', textContent: 'Télécharger pour Windows' })),
    again,
  );
}

ask();
