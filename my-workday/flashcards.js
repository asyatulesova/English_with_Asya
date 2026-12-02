const topic = document.getElementById('card-topic');
const counter = document.getElementById('flashcard-count');
const flip = document.getElementById('flashcard-flip');
const picture = document.getElementById('flashcard-icon');
const expression = document.getElementById('flashcard-english');
const meaning = document.getElementById('flashcard-russian');
const hint = document.getElementById('flashcard-hint');
const previous = document.getElementById('flashcard-previous');
const nextCard = document.getElementById('flashcard-next');

const allWords = groups.flatMap(([, words]) => words);
for (const [index, [title]] of groups.entries()) {
  topic.add(new Option(title, String(index)));
}

let deck = allWords;
let position = 0;
let flipped = false;

const showRussianFirst = typeof russianFirst !== 'undefined' && russianFirst;

function renderCard() {
  const [icon, english, russian] = deck[position];
  picture.textContent = icon;
  expression.textContent = showRussianFirst ? russian : english;
  meaning.textContent = showRussianFirst ? english : russian;
  if (showRussianFirst) picture.dataset.word = english;
  meaning.hidden = !flipped;
  flip.setAttribute('aria-expanded', String(flipped));
  hint.textContent = flipped ? 'Скрыть перевод' : 'Показать перевод';
  counter.textContent = (position + 1) + ' / ' + deck.length;
  previous.disabled = position === 0;
  nextCard.disabled = position === deck.length - 1;
}

flip.onclick = () => {
  flipped = !flipped;
  renderCard();
};

function goToCard(index) {
  position = index;
  flipped = false;
  renderCard();
}

topic.onchange = () => {
  deck = topic.value === 'all' ? allWords : groups[Number(topic.value)][1];
  goToCard(0);
};
previous.onclick = () => goToCard(position - 1);
nextCard.onclick = () => goToCard(position + 1);
document.getElementById('flashcard-listen').onclick = () => {
  const english = deck[position][1];
  window.englishVoice.speak([spokenAlternatives[english] || english], document.getElementById('audio-status'));
};
renderCard();
