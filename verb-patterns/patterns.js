const decks = [
  ['Verb + to + verb', '🔹', [
    ['want','хотеть','I want to go home.'], ['plan','планировать','We plan to leave early.'],
    ['decide','решать','She decided to cook dinner.'], ['hope','надеяться','I hope to see you soon.'],
    ['expect','ожидать','They expect to arrive at six.'], ['offer','предлагать свою помощь','He offered to carry my bag.'],
    ['need','нуждаться, нужно','I need to buy groceries.'], ['promise','обещать','I promise to call tonight.'],
    ['refuse','отказываться','He refused to answer.'], ['learn','учиться','She is learning to drive.'],
    ['agree','соглашаться','We agreed to meet at noon.'],
  ]],
  ['Verb + verb-ing', '🟢', [
    ['enjoy','получать удовольствие','I enjoy reading.'], ['mind','возражать, быть против','I don’t mind waiting.'],
    ['finish','заканчивать','She finished writing the email.'], ['suggest','предлагать идею','He suggested going for a walk.'],
    ['avoid','избегать','I avoid driving at night.'], ['keep','продолжать','Keep practicing.'],
    ['consider','обдумывать','We’re considering moving.'], ['practice','практиковаться','I practice speaking English.'],
    ['imagine','представлять','Can you imagine living there?'], ['miss','скучать по чему-то','I miss seeing my friends.'],
    ['give up','бросать, отказываться от привычки','He gave up drinking coffee.'],
    ['put off','откладывать','She put off calling the doctor.'],
    ['admit','признавать','He admitted taking my pen.'], ['recommend','рекомендовать','I recommend taking the bus.'],
  ]],
  ['Both forms · Обе формы', '🔄', [
    ['like','нравиться','I like cooking. / I like to cook.'], ['love','любить','She loves reading. / She loves to read.'],
    ['prefer','предпочитать','I prefer walking. / I prefer to walk.'], ['hate','терпеть не мочь','I hate waiting. / I hate to wait.'],
    ['start','начинать','It started raining. / It started to rain.'], ['begin','начинать','She began laughing. / She began to laugh.'],
    ['continue','продолжать','He continued working. / He continued to work.'],
  ]],
  ['Meaning changes · Смысл меняется', '🧩', [
    ['stop','перестать делать / остановиться, чтобы сделать','We stopped talking. / We stopped to talk.'],
    ['try','попробовать способ / попытаться сделать','Try opening the window. / I tried to open it, but it was stuck.'],
    ['forget','забыть о случившемся / забыть сделать','I’ll never forget meeting her. / I forgot to call her.'],
    ['remember','помнить событие / не забыть сделать','I remember meeting her. / Remember to call her.'],
  ]],
  ['Would + verb', '💬', [
    ['would like','хотелось бы','I’d like to order lunch.'], ['would love','очень хотелось бы','I’d love to join you.'],
    ['would prefer','предпочёл бы','I’d prefer to stay home.'], ['would hate','очень не хотелось бы','I’d hate to miss the concert.'],
    ['would rather','лучше бы, предпочёл бы','I’d rather walk.'],
  ]],
];
const groups = decks.map(([name, icon, cards]) => [name, cards.map(([word, translation, example]) =>
  [icon, word, translation + '\n' + example])]);
const spokenAlternatives = {};

const quizzes = [
  [
    ['I want ___ dinner at home.', 'to cook', 'cooking', 'Want + to cook.'],
    ['We decided ___ the bus.', 'to take', 'taking', 'Decide + to take.'],
    ['She offered ___ the dishes.', 'to wash', 'washing', 'Offer + to wash.'],
    ['He promised ___ me after work.', 'to call', 'calling', 'Promise + to call.'],
    ['They hope ___ early.', 'to arrive', 'arriving', 'Hope + to arrive.'],
    ['I need ___ groceries.', 'to buy', 'buying', 'Need + to buy.'],
    ['She refused ___ the question.', 'to answer', 'answering', 'Refuse + to answer.'],
    ['I’m learning ___.', 'to drive', 'driving', 'Learn + to drive.'],
  ],
  [
    ['I enjoy ___ with friends.', 'cooking', 'to cook', 'Enjoy + cooking.'],
    ['Do you mind ___ the window?', 'opening', 'to open', 'Mind + opening.'],
    ['We finished ___ dinner at seven.', 'eating', 'to eat', 'Finish + eating.'],
    ['She suggested ___ for a walk.', 'going', 'to go', 'Suggest + going.'],
    ['I avoid ___ at night.', 'driving', 'to drive', 'Avoid + driving.'],
    ['He keeps ___ the same mistake.', 'making', 'to make', 'Keep + making.'],
    ['We’re considering ___ to a new apartment.', 'moving', 'to move', 'Consider + moving.'],
    ['She practices ___ English every day.', 'speaking', 'to speak', 'Practice + speaking.'],
    ['I miss ___ my friends after class.', 'seeing', 'to see', 'Miss + seeing.'],
    ['He gave up ___ coffee in the evening.', 'drinking', 'to drink', 'Give up + drinking.'],
  ],
  [
    ['Would you like ___ us for lunch?', 'to join', 'joining', 'Would like + to join.'],
    ['I’d love ___ your family.', 'to meet', 'meeting', 'I’d love = I would love. После него ставим to meet.'],
    ['I’d prefer ___ from home tomorrow.', 'to work', 'working', 'Would prefer + to work.'],
    ['I’d hate ___ the last train.', 'to miss', 'missing', 'Would hate + to miss.'],
    ['I’d rather ___ home.', 'walk', 'to walk', 'После would rather ставим глагол без to.'],
    ['Would you rather ___ tea or coffee?', 'have', 'to have', 'Даже в вопросе после would rather используется форма без to.'],
  ],
  [
    ['She started (laughing / to laugh). Какие формы подходят?', 'Both: laughing / to laugh', 'Only: to laugh', 'Start допускает обе формы.'],
    ['I like (walking / to walk) after work. Какие формы подходят?', 'Both: walking / to walk', 'Only: walking', 'Like допускает обе формы.'],
    ['The phone rang, so we stopped ___. The room went quiet.', 'talking', 'to talk', 'Stop talking — перестать разговаривать.'],
    ['We were walking home and saw Anna. We stopped ___ to her.', 'to talk', 'talking', 'Stop to talk — остановиться, чтобы поговорить.'],
    ['If you can’t sleep, try ___ to quiet music.', 'listening', 'to listen', 'Try listening — попробовать этот способ.'],
    ['I tried ___ the door, but it was locked.', 'to open', 'opening', 'Try to open — попытаться открыть.'],
    ['I forgot ___ the email, so it’s still in my drafts.', 'to send', 'sending', 'Forget to send — забыть отправить.'],
    ['I remember ___ her at a party. We talked for hours.', 'meeting', 'to meet', 'Remember meeting — помнить, как познакомился.'],
  ],
];
