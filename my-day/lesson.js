const byId = id => document.getElementById(id);
const wordGroups = byId('word-groups');
for (const [heading, words] of wordGroups ? groups : []) {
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
  wordGroups.append(section);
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
  byId('sentence').textContent = choice === null ? sentence : sentence.replace(answer === '—' ? ' ___' : '___', answer === '—' ? '' : answer);
  const options = Array.isArray(distractor) ? distractor
    : (index + quiz) % 2 === 0 ? [answer, distractor] : [distractor, answer];
  for (const option of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option;
    if (option === '—') {
      button.textContent = '— без предлога';
      button.lang = 'ru';
    }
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
