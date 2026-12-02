const groups = [
  ['Morning · Утро', [
    ['⏰', 'wake up', 'просыпаться'],
    ['🛏️', 'get out of bed', 'вставать с кровати'],
    ['🪥', 'brush my teeth', 'чистить зубы'],
    ['💧', 'wash my face', 'умываться'],
    ['🍳', 'make / cook breakfast', 'готовить завтрак'],
    ['🥣', 'have / eat breakfast', 'завтракать'],
    ['🎒', 'get ready for school', 'собираться в школу'],
    ['👕', 'get dressed', 'одеваться'],
    ['👔', 'put on my uniform', 'надевать школьную форму'],
    ['🚪', 'leave the house', 'выходить из дома'],
  ]],
  ['School · Школа', [
    ['🏫', 'go to school', 'ходить или ездить в школу'],
    ['📚', 'have classes', 'быть на уроках'],
    ['💳🥪', 'buy lunch', 'покупать обед'],
    ['🍱', 'eat lunch', 'обедать'],
    ['🧑‍🤝‍🧑', 'hang out with my friends', 'проводить время с друзьями'],
    ['🏠', 'go home', 'идти или ехать домой'],
    ['🚶🏠', 'walk home', 'идти домой пешком'],
  ]],
  ['After School · После школы', [
    ['🛒', 'buy groceries', 'покупать продукты'],
    ['📝', 'do my homework', 'делать домашнее задание'],
    ['🤝', 'help my mother', 'помогать маме'],
    ['⚽', 'play football', 'играть в футбол'],
    ['🎮📱', 'play computer / mobile games', 'играть в компьютерные или мобильные игры'],
    ['🌳', 'go for a walk', 'гулять'],
  ]],
  ['Evening · Вечер', [
    ['🍽️', 'have dinner', 'ужинать'],
    ['🧽', 'wash the dishes', 'мыть посуду'],
    ['📖', 'read a book', 'читать книгу'],
    ['🎧', 'listen to music', 'слушать музыку'],
    ['🚿', 'take a shower', 'принимать душ'],
    ['🌙', 'go to bed', 'ложиться спать'],
    ['😴', 'fall asleep', 'засыпать'],
  ]],
];

const quizzes = [
  [
    ['I ___ at seven every day.', 'wake up', 'wakes up', 'I + базовая форма.'],
    ['My sister ___ after breakfast.', 'gets dressed', 'get dressed', 'My sister = she, поэтому get → gets.'],
    ['We ___ before school.', 'have breakfast', 'has breakfast', 'We + have.'],
    ['He ___ at eight.', 'goes to school', 'go to school', 'He + goes.'],
    ['They ___ at noon.', 'eat lunch', 'eats lunch', 'They + базовая форма.'],
    ['My brother ___ at five.', 'does his homework', 'do his homework', 'My brother = he, поэтому do → does.'],
    ['You ___ after class.', 'walk home', 'walks home', 'You + базовая форма.'],
    ['She ___ in the evening.', 'has dinner', 'have dinner', 'She + has.'],
    ['I ___ every morning.', 'brush my teeth', 'brushes my teeth', 'I + базовая форма.'],
    ['He ___ before bed.', 'takes a shower', 'take a shower', 'He + takes.'],
  ],
  [
    ['I ___ at six.', "don't wake up", "doesn't wake up", "I + don't + базовая форма."],
    ['She ___ at school.', "doesn't buy lunch", "don't buy lunch", "She + doesn't + базовая форма."],
    ['My brother ___ early.', "doesn't go to bed", "doesn't goes to bed", "После doesn't ставим go."],
    ['We ___ on Mondays.', "don't play football", "doesn't play football", "We + don't + базовая форма."],
    ['He ___ on Sundays.', "doesn't have classes", "doesn't has classes", "После doesn't ставим have."],
    ['They ___ after class.', "don't walk home", "don't walks home", "После don't ставим walk."],
    ['My sister ___ before dinner.', "doesn't do her homework", "doesn't does her homework", "После doesn't ставим do."],
    ['You ___ at night.', "don't play mobile games", "doesn't play mobile games", "You + don't + базовая форма."],
    ['I ___ before school.', "don't make breakfast", "don't makes breakfast", "После don't ставим make."],
    ['He ___ on Saturdays.', "doesn't put on his uniform", "don't put on his uniform", "He + doesn't + базовая форма."],
  ],
  [
    ['___ you wash your face before breakfast?', 'Do', 'Does', 'Do + you + базовая форма.'],
    ['___ she get ready for school at seven?', 'Does', 'Do', 'Does + she + базовая форма.'],
    ['Do they ___ after school?', 'hang out with their friends', 'hangs out with their friends', 'После Do ставим hang out.'],
    ['Does he ___ at seven?', 'leave the house', 'leaves the house', 'После Does ставим leave.'],
    ['___ we buy groceries on Fridays?', 'Do', 'Does', 'Do + we + базовая форма.'],
    ['Does your sister ___ after lunch?', 'help your mother', 'helps your mother', 'После Does ставим help.'],
    ['___ your brother read a book before bed?', 'Does', 'Do', 'Your brother = he, поэтому Does.'],
    ['Do you ___ after dinner?', 'wash the dishes', 'washes the dishes', 'После Do ставим wash.'],
    ['___ they listen to music in the evening?', 'Do', 'Does', 'Do + they + базовая форма.'],
    ['Does she ___ before ten?', 'fall asleep', 'falls asleep', 'После Does ставим fall asleep.'],
  ],
];

const spokenAlternatives = {
  'make / cook breakfast': 'make breakfast or cook breakfast',
  'have / eat breakfast': 'have breakfast or eat breakfast',
  'play computer / mobile games': 'play computer games or play mobile games',
};
const byId = id => document.getElementById(id);
for (const [heading, words] of groups) {
  const section = document.createElement('section');
  const title = document.createElement('h2');
  title.textContent = heading;
  const list = document.createElement('ul');
  list.className = 'word-grid';
  for (const [picture, english, russian] of words) {
    const card = document.createElement('li');
    card.className = 'word-card';
    const illustration = document.createElement('span');
    illustration.className = 'illustration';
    illustration.setAttribute('aria-hidden', 'true');
    illustration.textContent = picture;
    const word = document.createElement('strong');
    word.lang = 'en';
    word.textContent = english;
    const translation = document.createElement('small');
    translation.textContent = russian;
    const listen = document.createElement('button');
    listen.type = 'button';
    listen.textContent = '🔊';
    listen.setAttribute('aria-label', 'Послушать: ' + english);
    listen.onclick = () => window.englishVoice.speak([spokenAlternatives[english] || english], byId('audio-status'));
    card.append(illustration, word, translation, listen);
    list.append(card);
  }
  section.append(title, list);
  byId('word-groups').append(section);
}

const panels = [...document.querySelectorAll('[data-panel]')];
const quizButtons = [...document.querySelectorAll('[data-quiz]')];
const sessions = quizzes.map(() => ({ index: 0, correct: 0, choice: null }));
let quiz = 0;

function showPanel(panel) {
  panels.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.panel === panel)));
  byId('vocabulary').hidden = panel !== 'vocabulary';
  byId('practice').hidden = panel !== 'practice';
  if (panel === 'practice') renderQuiz();
}

function renderQuiz() {
  const items = quizzes[quiz];
  const { index, correct, choice } = sessions[quiz];
  const done = index === items.length;
  byId('quiz-progress').max = items.length;
  byId('quiz-progress').value = index + Number(choice !== null);
  byId('quiz-count').textContent = (done ? index : index + 1) + ' / ' + items.length;
  byId('choices').replaceChildren();
  byId('feedback').textContent = '';
  byId('quiz-instruction').hidden = done;
  byId('next').hidden = !done && choice === null;
  byId('next').textContent = done ? 'Пройти заново' : 'Дальше';
  byId('sentence').lang = done ? 'ru' : 'en';
  if (done) {
    byId('sentence').textContent = 'Результат: ' + correct + ' / ' + items.length;
    return;
  }

  const [sentence, answer, distractor, explanation] = items[index];
  byId('sentence').textContent = choice === null ? sentence : sentence.replace('___', answer);
  const options = (index + quiz) % 2 === 0 ? [answer, distractor] : [distractor, answer];
  for (const option of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option;
    button.disabled = choice !== null;
    if (choice !== null && option === answer) button.classList.add('correct');
    if (choice === option && option !== answer) button.classList.add('incorrect');
    button.onclick = () => {
      sessions[quiz].choice = option;
      sessions[quiz].correct += Number(option === answer);
      renderQuiz();
      byId('next').focus();
    };
    byId('choices').append(button);
  }
  if (choice !== null) {
    byId('feedback').textContent = (choice === answer ? 'Верно! ' : 'Правильный вариант уже в предложении. ') + explanation;
  }
}

panels.forEach(button => {
  button.onclick = () => showPanel(button.dataset.panel);
});
quizButtons.forEach(button => {
  button.onclick = () => {
    quiz = Number(button.dataset.quiz);
    quizButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    renderQuiz();
  };
});
byId('start-practice').onclick = () => {
  showPanel('practice');
  panels[1].focus();
  panels[1].scrollIntoView({ block: 'center' });
};
byId('next').onclick = () => {
  const state = sessions[quiz];
  if (state.index === quizzes[quiz].length) {
    state.index = 0;
    state.correct = 0;
  } else {
    state.index++;
  }
  state.choice = null;
  renderQuiz();
  byId('sentence').focus();
};
