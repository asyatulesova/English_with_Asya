const russianFirst = true;
const groups = [
  ['Предлоги места', [
    ['🧺🍎', 'in', 'в, внутри'], ['🍎\n📦', 'on', 'на поверхности'],
    ['📦\n🍎', 'under', 'под'], ['💡\n🛋️', 'above', 'над'],
    ['☀️\n🏠', 'below', 'ниже'], ['🪑 🛋️', 'next to', 'рядом с'],
    ['🌳 🏠 🌳', 'between', 'между'], ['🏠\n🚗', 'in front of', 'перед'],
    ['🌳\n🏠', 'behind', 'за, позади'], ['🏠   🏪', 'opposite', 'напротив'],
    ['🌳  🏠', 'near', 'недалеко от'], ['🌳   🏠   🌳', 'outside', 'снаружи, за пределами'],
  ]],
  ['Дом и комнаты', [
    ['🏡','house','дом'], ['🏢','apartment','квартира'], ['🚪','hallway','коридор'],
    ['🛏️','bedroom','спальня'], ['🛋️','living room','гостиная'], ['🍳','kitchen','кухня'],
    ['🛁','bathroom','ванная комната'], ['🍽️','dining room','столовая'], ['🌿','balcony','балкон'],
    ['🪟','window','окно'], ['🚪','door','дверь'], ['🪜','stairs','лестница'],
  ]],
  ['Мебель и предметы', [
    ['🛏️','bed','кровать'], ['🛋️','sofa','диван'], ['🪑','chair','стул'],
    ['🛋️','armchair','кресло'], ['🍽️','table','стол'], ['📝','desk','письменный стол'],
    ['👚','wardrobe','шкаф для одежды'], ['📚','bookshelf','книжная полка'], ['💡','lamp','лампа'],
    ['🧶','rug','коврик'], ['🪞','mirror','зеркало'], ['🪟','curtains','шторы'],
  ]],
  ['Техника и сантехника', [
    ['🧊','fridge','холодильник'], ['🍳','stove','плита'], ['🥧','oven','духовка'],
    ['🍲','microwave','микроволновка'], ['🧺','washing machine','стиральная машина'],
    ['🍽️','dishwasher','посудомоечная машина'], ['📺','TV','телевизор'],
    ['🚰','sink','раковина'], ['🛁','bathtub','ванна'], ['🚿','shower','душ'],
  ]],
];
const spokenAlternatives = {TV: 'T V'};

const passage = [
  ['There ', ['are', 'is'], ' four main rooms ', ['in', 'under', 'on'], ' our apartment: two bedrooms, a living room and a kitchen. There ', ['is', 'are'], ' also a bathroom.'],
  ['There ', ['is', 'are'], ' a bed in each bedroom. The wardrobe is ', ['next to', 'under', 'on'], ' the bed in Bedroom 1.'],
  ['There ', ['is', 'are'], ' a sofa in the living room. The TV is ', ['above', 'under', 'between'], ' the sofa.'],
  ['There ', ['are', 'is'], ' two chairs in the kitchen. The table is ', ['between', 'under', 'in'], ' the chairs, and there is a lamp ', ['on', 'under', 'behind'], ' the table.'],
  ['There ', ['is', 'are'], ' a washing machine in the bathroom. It is ', ['next to', 'above', 'under'], ' the bathtub.'],
];
const blanks = [];
for (const line of passage) {
  const paragraph = document.createElement('p');
  for (const part of line) {
    if (typeof part === 'string') {
      paragraph.append(part);
      continue;
    }
    const select = document.createElement('select');
    const number = blanks.length + 1;
    select.setAttribute('aria-label', 'Пропуск ' + number);
    select.required = true;
    select.add(new Option('…', ''));
    const options = number % 2 ? [...part.slice(1), part[0]] : part;
    for (const option of options) select.add(new Option(option, option));
    blanks.push({ select, answer: part[0] });
    paragraph.append(select);
  }
  document.getElementById('passage').append(paragraph);
}
const result = document.getElementById('home-result');
const form = document.getElementById('home-exercise');
form.addEventListener('submit', event => {
  event.preventDefault();
  const corrections = [];
  blanks.forEach(({select, answer}, index) => {
    const correct = select.value === answer;
    select.dataset.result = correct ? 'correct' : 'incorrect';
    if (!correct) corrections.push((index + 1) + ' — ' + answer);
  });
  result.textContent = 'Верно: ' + (blanks.length - corrections.length) + ' из ' + blanks.length + '.'
    + (corrections.length ? ' Проверь пропуски: ' + corrections.join('; ') + '.' : '');
});
function clearFeedback() {
  blanks.forEach(({select}) => delete select.dataset.result);
  result.textContent = '';
}
form.addEventListener('change', clearFeedback);
form.addEventListener('reset', clearFeedback);
