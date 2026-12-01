const words = [
  ['👩', 'мама', 'mother', 'This is my mother.', 'Это моя мама.'],
  ['👨', 'папа', 'father', 'This is my father.', 'Это мой папа.'],
  ['👩👨', 'родители', 'parents', 'My mother and father are my parents.', 'Мои мама и папа — мои родители.'],
  ['👵', 'бабушка', 'grandmother', 'This is my grandmother.', 'Это моя бабушка.'],
  ['👴', 'дедушка', 'grandfather', 'That is my grandfather.', 'Вон там мой дедушка.'],
  ['👵👴', 'бабушка и дедушка', 'grandparents', 'My grandmother and grandfather are my grandparents.', 'Grandparents — это бабушка и дедушка.'],
  ['👦', 'брат', 'brother', 'He is my brother.', 'Он мой брат.'],
  ['👧', 'сестра', 'sister', 'She is my sister.', 'Она моя сестра.'],
  ['👦👧', 'братья и сёстры', 'siblings', 'My brother and sister are my siblings.', 'Siblings — это братья и сёстры.'],
  ['👨', 'дядя', 'uncle', 'This is my uncle.', 'Это мой дядя.'],
  ['👩', 'тётя', 'aunt', 'This is my aunt.', 'Это моя тётя.'],
  ['👦', 'двоюродный брат или двоюродная сестра', 'cousin', 'Their son Ben is my cousin.', 'Их сын Бен — мой двоюродный брат.'],
  ['👦👧', 'двоюродные братья и сёстры', 'cousins', 'Ben and I are cousins.', 'Мы с Беном двоюродные брат и сестра.'],
  ['👦', 'племянник', 'nephew', 'He is my nephew.', 'Он мой племянник.'],
  ['👧', 'племянница', 'niece', 'She is my niece.', 'Она моя племянница.'],
  ['👩', 'жена', 'wife', 'This is his wife, Nina.', 'Это его жена Нина.'],
  ['👦', 'сын', 'son', 'Their son is Ben.', 'Их сына зовут Бен.'],
].map(([picture, prompt, english, example, exampleTranslation]) => ({
  picture, prompt, english, example, exampleTranslation, translation: prompt,
}));

const grammar = [
  ['👧', 'I → …', 'my', 'мой / моя', 'I am Lily. This is my brother.', 'Я Лили. Это мой брат.'],
  ['👦', 'he → …', 'his', 'его', 'He is Max. His sister is Lily.', 'Он Макс. Его сестра — Лили.'],
  ['👧', 'she → …', 'her', 'её', 'She is my aunt. Her name is Nina.', 'Она моя тётя. Её зовут Нина.'],
  ['🐈', 'it → …', 'its', 'его / её (о животном или предмете)', 'It is a cat. Its name is Socks.', 'Это кот. Его зовут Сокс.'],
  ['👋', 'you → …', 'your', 'твой / ваш', 'You are Lily. Max is your brother.', 'Ты Лили. Макс — твой брат.'],
  ['👧👦', 'we → …', 'our', 'наш / наша', 'We are siblings. Anna and Tom are our parents.', 'Мы брат и сестра. Анна и Том — наши родители.'],
  ['👩👨', 'they → …', 'their', 'их', 'They are my aunt and uncle. Their son is Ben.', 'Они мои тётя и дядя. Их сын — Бен.'],
  ['👧', 'I … Lily.', 'I am Lily.', 'Я Лили.'],
  ['👨', 'He … 36 years old.', 'He is 36 years old.', 'Ему 36 лет.'],
  ['👧👦', 'They … siblings.', 'They are siblings.', 'Они брат и сестра.'],
  ['👈', '… is my uncle. (рядом)', 'This is my uncle.', 'Это мой дядя.'],
  ['👉', '… is my grandfather. (вдалеке)', 'That is my grandfather.', 'Вон там мой дедушка.'],
].map(([picture, prompt, english, translation, example, exampleTranslation]) => ({
  picture, prompt, english, translation, example, exampleTranslation,
}));

const album = [
  ['👩', 'Говорит Лили. Анна рядом.', 'This is my father.', 'This is my mother.', 'Это моя мама.'],
  ['👴', 'Говорит Макс. Иван стоит вдалеке.', 'This is my grandfather.', 'That is my grandfather.', 'Вон там мой дедушка.'],
  ['👨', 'Лили показывает на дядю Дэна.', 'Her name is Dan.', 'His name is Dan.', 'Его зовут Дэн.'],
  ['🐈', 'Макс показывает на кота Сокса.', 'It are a cat. Their name is Socks.', 'It is a cat. Its name is Socks.', 'Это кот. Его зовут Сокс.'],
  ['👩👨', 'Лили говорит об Анне и Томе. Лили и Макс — их дети.', 'They is our grandparents.', 'They are our parents.', 'Они наши родители.'],
  ['👧👦', 'Лили и Макс говорят вместе.', 'We is cousins.', 'We are siblings.', 'Мы брат и сестра.'],
  ['👦', 'Лили показывает на Бена, сына Нины и Дэна.', 'Their son Ben is my uncle.', 'Their son Ben is my cousin.', 'Их сын Бен — мой двоюродный брат.'],
  ['👧', 'Нина говорит о Лили, дочери своей сестры.', 'She is my nephew.', 'She is my niece.', 'Она моя племянница.'],
  ['👦', 'Нина говорит о Максе, сыне своей сестры.', 'He is my niece.', 'He is my nephew.', 'Он мой племянник.'],
].map(([picture, context, prompt, english, translation]) => ({
  picture, context, prompt, english, translation,
}));

const decks = { words, grammar, album };
const instructions = {
  words: 'Сначала послушай слово. Попробуй повторить его вслух, открой ответ и прочитай пример.',
  grammar: 'Скажи, какое слово пропущено. Затем открой ответ и послушай пример.',
  album: 'В альбоме перепутались подписи. Скажи правильную фразу вслух и проверь себя.',
};
const byId = id => document.getElementById(id);
const key = 'asya-family-v1';
const fresh = mode => ({
  queue: decks[mode].map((_, index) => index), position: 0, repeat: [],
});
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(key)) || {};
} catch {}
const states = Object.fromEntries(Object.keys(decks).map(mode => [mode, saved[mode] || fresh(mode)]));
let mode = 'words';
let revealed = false;

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(states));
  } catch {}
}

function render() {
  const storytelling = mode === 'story';
  const state = states[mode];
  const finished = state && state.position === state.queue.length;
  byId('instruction').textContent = instructions[mode] || '';
  byId('instruction').hidden = storytelling;
  byId('family-tree').hidden = mode !== 'album';
  byId('story').hidden = !storytelling;
  byId('trainer').hidden = storytelling || finished;
  byId('results').hidden = storytelling || !finished;
  byId('audio-status').textContent = '';
  if (storytelling) return;
  if (finished) {
    byId('result').textContent = state.repeat.length
      ? `Карточек на повторение: ${state.repeat.length}.`
      : 'Все карточки этого набора отмечены как знакомые.';
    byId('review').hidden = state.repeat.length === 0;
    return;
  }
  const card = decks[mode][state.queue[state.position]];
  byId('progress').max = state.queue.length;
  byId('progress').value = state.position;
  byId('count').textContent = `${state.position + 1} / ${state.queue.length}`;
  byId('picture').textContent = card.picture;
  byId('context').textContent = card.context || '';
  byId('context').hidden = !card.context;
  byId('prompt').textContent = card.prompt;
  byId('prompt').lang = mode === 'album' ? 'en' : 'ru';
  byId('answer').hidden = !revealed;
  byId('english').textContent = card.english;
  byId('translation').textContent = card.translation;
  byId('example').textContent = card.example || '';
  byId('example-translation').textContent = card.exampleTranslation || '';
  byId('example').hidden = !card.example;
  byId('example-translation').hidden = !card.exampleTranslation;
  byId('listen').hidden = mode !== 'words' && !revealed;
  byId('listen').textContent = revealed && card.example ? '🔊 Слово и пример' : '🔊 Послушать';
  byId('reveal').hidden = revealed;
  byId('rating').hidden = !revealed;
}

function mark(needsReview) {
  if (!revealed) return;
  const state = states[mode];
  if (needsReview) state.repeat.push(state.queue[state.position]);
  state.position++;
  revealed = false;
  save();
  render();
  const next = byId('results').hidden ? byId('reveal')
    : byId('review').hidden ? byId('restart') : byId('review');
  next.focus();
}

document.querySelectorAll('[data-mode]').forEach(button => {
  button.onclick = () => {
    mode = button.dataset.mode;
    revealed = false;
    document.querySelectorAll('[data-mode]').forEach(choice => {
      choice.setAttribute('aria-pressed', String(choice === button));
    });
    render();
  };
});
byId('reveal').onclick = () => {
  revealed = true;
  render();
  byId('listen').focus();
};
byId('repeat').onclick = () => mark(true);
byId('know').onclick = () => mark(false);
byId('review').onclick = () => {
  states[mode] = { queue: states[mode].repeat, position: 0, repeat: [] };
  save();
  render();
  byId('reveal').focus();
};
byId('restart').onclick = () => {
  states[mode] = fresh(mode);
  save();
  render();
  byId('reveal').focus();
};
byId('listen').onclick = () => {
  const state = states[mode];
  const card = decks[mode][state.queue[state.position]];
  const text = revealed && card.example ? `${card.english}. ${card.example}` : card.english;
  window.englishVoice.speak([text], byId('audio-status'));
};
byId('listen-story').onclick = () => window.englishVoice.speak([byId('model').textContent], byId('story-audio-status'));
byId('listen-result').onclick = () => window.englishVoice.speak([byId('story-text').textContent], byId('story-audio-status'));
byId('story-form').onsubmit = event => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = new FormData(form);
  for (const name of ['uncle', 'wife', 'son']) {
    if (values.get(name).trim()) continue;
    form.elements.namedItem(name).focus();
    return;
  }
  const [uncle, age, wife, son] = ['uncle', 'age', 'wife', 'son'].map(name => values.get(name).trim());
  const agePhrase = Number(age) === 1 ? 'one year old' : `${age} years old`;
  byId('story-output').hidden = false;
  byId('story-text').textContent = `This is my uncle. His name is ${uncle}. He is ${agePhrase}. This is his wife, ${wife}. Her name is ${wife}. Their son ${son} is my cousin.`;
};
render();
