const timeOptions = ['at', 'on', 'in', 'during', '—'];
const quizzes = [[
  [
    "The train leaves ___ 7:30.",
    "at",
    null,
    "Перед точным временем ставим at."
  ],
  [
    "We have English ___ Mondays.",
    "on",
    null,
    "Перед днями недели ставим on."
  ],
  [
    "My parents usually travel ___ August.",
    "in",
    null,
    "Перед названием месяца ставим in."
  ],
  [
    "My phone rang ___ the meeting.",
    "during",
    null,
    "Звонок произошёл во время совещания."
  ],
  [
    "I’m starting a new course ___ this year.",
    "—",
    null,
    "Перед this year предлог не нужен."
  ],
  [
    "We ate lunch together ___ noon.",
    "at",
    null,
    "Запомни выражение at noon — в полдень."
  ],
  [
    "Her birthday is ___ May 21.",
    "on",
    null,
    "Перед конкретной датой ставим on."
  ],
  [
    "I usually study ___ the evening.",
    "in",
    null,
    "Запомни in the morning, in the afternoon, in the evening."
  ],
  [
    "I slept ___ the flight.",
    "during",
    null,
    "Сон пришёлся на время полёта."
  ],
  [
    "We lived by the sea ___ that summer.",
    "—",
    null,
    "В выражении that summer предлог не нужен."
  ],
  [
    "I don’t like driving ___ night.",
    "at",
    null,
    "Запомни at night — ночью."
  ],
  [
    "Let’s meet ___ Friday morning.",
    "on",
    null,
    "Когда назван конкретный день, ставим on: on Friday morning."
  ],
  [
    "She moved here ___ 2022.",
    "in",
    null,
    "Перед годом, названным числом, ставим in."
  ],
  [
    "The lights went out ___ the movie.",
    "during",
    null,
    "Свет погас во время фильма."
  ],
  [
    "They opened the café ___ last spring.",
    "—",
    null,
    "Перед last spring предлог не нужен."
  ],
  [
    "The pharmacy closes ___ midnight.",
    "at",
    null,
    "Запомни at midnight — в полночь."
  ],
  [
    "We’re going hiking ___ Sunday.",
    "on",
    null,
    "Перед названием дня недели ставим on."
  ],
  [
    "It often snows here ___ winter.",
    "in",
    null,
    "Перед названием сезона в общем смысле используем in."
  ],
  [
    "We aren’t allowed to talk ___ the exam.",
    "during",
    null,
    "During the exam означает «во время экзамена»."
  ],
  [
    "I’ll call you ___ next week.",
    "—",
    null,
    "Перед next week предлог не нужен."
  ]
].map(([prompt, answer, , explanation]) => [
  prompt,
  answer,
  timeOptions.filter(option => !(
    ((answer === 'in' || answer === '—') && option === 'during') ||
    (answer === 'during' && option === 'at')
  )),
  explanation,
])];
