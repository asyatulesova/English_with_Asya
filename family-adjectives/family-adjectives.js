const words = [
  [
    "big",
    "большой"
  ],
  [
    "small",
    "маленький"
  ],
  [
    "young",
    "молодой"
  ],
  [
    "old",
    "старый"
  ],
  [
    "tall",
    "высокий"
  ],
  [
    "short",
    "невысокий"
  ],
  [
    "happy",
    "счастливый"
  ],
  [
    "sad",
    "грустный"
  ],
  [
    "good",
    "хороший"
  ],
  [
    "bad",
    "плохой"
  ],
  [
    "nice",
    "приятный, милый"
  ],
  [
    "kind",
    "добрый"
  ],
  [
    "funny",
    "смешной"
  ],
  [
    "quiet",
    "тихий"
  ],
  [
    "busy",
    "занятый"
  ],
  [
    "tired",
    "уставший"
  ],
  [
    "hungry",
    "голодный"
  ],
  [
    "thirsty",
    "испытывающий жажду"
  ],
  [
    "hot",
    "горячий, жарко"
  ],
  [
    "cold",
    "холодный, холодно"
  ]
];
const quizzes = [
  [
    [
      "большой",
      "big",
      [
        "big",
        "sad",
        "quiet"
      ],
      "big — большой."
    ],
    [
      "маленький",
      "small",
      [
        "good",
        "busy",
        "small"
      ],
      "small — маленький."
    ],
    [
      "молодой",
      "young",
      [
        "tired",
        "young",
        "bad"
      ],
      "young — молодой."
    ],
    [
      "старый",
      "old",
      [
        "old",
        "nice",
        "hungry"
      ],
      "old — старый."
    ],
    [
      "высокий",
      "tall",
      [
        "kind",
        "thirsty",
        "tall"
      ],
      "tall — высокий."
    ],
    [
      "невысокий",
      "short",
      [
        "hot",
        "short",
        "funny"
      ],
      "short — невысокий."
    ],
    [
      "счастливый",
      "happy",
      [
        "happy",
        "quiet",
        "cold"
      ],
      "happy — счастливый."
    ],
    [
      "грустный",
      "sad",
      [
        "busy",
        "big",
        "sad"
      ],
      "sad — грустный."
    ],
    [
      "хороший",
      "good",
      [
        "small",
        "good",
        "tired"
      ],
      "good — хороший."
    ],
    [
      "плохой",
      "bad",
      [
        "bad",
        "hungry",
        "young"
      ],
      "bad — плохой."
    ],
    [
      "приятный, милый",
      "nice",
      [
        "thirsty",
        "old",
        "nice"
      ],
      "nice — приятный, милый."
    ],
    [
      "добрый",
      "kind",
      [
        "tall",
        "kind",
        "hot"
      ],
      "kind — добрый."
    ],
    [
      "смешной",
      "funny",
      [
        "funny",
        "cold",
        "short"
      ],
      "funny — смешной."
    ],
    [
      "тихий",
      "quiet",
      [
        "big",
        "happy",
        "quiet"
      ],
      "quiet — тихий."
    ],
    [
      "занятый",
      "busy",
      [
        "sad",
        "busy",
        "small"
      ],
      "busy — занятый."
    ],
    [
      "уставший",
      "tired",
      [
        "tired",
        "young",
        "good"
      ],
      "tired — уставший."
    ],
    [
      "голодный",
      "hungry",
      [
        "old",
        "bad",
        "hungry"
      ],
      "hungry — голодный."
    ],
    [
      "испытывающий жажду",
      "thirsty",
      [
        "nice",
        "thirsty",
        "tall"
      ],
      "thirsty — испытывающий жажду."
    ],
    [
      "горячий, жарко",
      "hot",
      [
        "hot",
        "short",
        "kind"
      ],
      "hot — горячий, жарко."
    ],
    [
      "холодный, холодно",
      "cold",
      [
        "happy",
        "funny",
        "cold"
      ],
      "cold — холодный, холодно."
    ]
  ],
  [
    [
      "I ___ Lily.",
      "am",
      "is",
      "С I используем am."
    ],
    [
      "My family ___ big.",
      "is",
      "are",
      "My family здесь означает одну семью. Используем is."
    ],
    [
      "My parents ___ happy.",
      "are",
      "is",
      "My parents = they. Используем are."
    ],
    [
      "Max and I ___ siblings.",
      "are",
      "am",
      "Max and I = we. Используем are."
    ],
    [
      "My mother ___ kind.",
      "is",
      "are",
      "My mother = she. Используем is."
    ],
    [
      "Ben ___ hungry.",
      "is",
      "am",
      "Ben = he. Используем is."
    ]
  ],
  [
    [
      "Lily: «Я не грустная».",
      "I am not sad.",
      "I not am sad.",
      "В отрицании not ставим после am."
    ],
    [
      "«Макс не тихий».",
      "Max is not quiet.",
      "Max are not quiet.",
      "Max = he. Используем is not."
    ],
    [
      "«Они не устали».",
      "They are not tired.",
      "They not tired.",
      "С they используем are, затем ставим not."
    ],
    [
      "«Мне не холодно».",
      "I’m not cold.",
      "I’m cold.",
      "I’m not = I am not."
    ],
    [
      "«Она не занята».",
      "She isn’t busy.",
      "She aren’t busy.",
      "С she используем is. Isn’t = is not."
    ],
    [
      "«Мы не голодны».",
      "We aren’t hungry.",
      "We isn’t hungry.",
      "С we используем are. Aren’t = are not."
    ]
  ],
  [
    [
      "I am happy. Как спросить «Я счастлива?»",
      "Am I happy?",
      "I am happy?",
      "В обычном вопросе am ставим перед I."
    ],
    [
      "She is kind. Как задать вопрос?",
      "Is she kind?",
      "She is kind?",
      "Ставим is перед she."
    ],
    [
      "They are tired. Как задать вопрос?",
      "Are they tired?",
      "Is they tired?",
      "С they используем are и ставим его в начало."
    ],
    [
      "My family is big. Спроси собеседника о его семье.",
      "Is your family big?",
      "Are your family big?",
      "Your family здесь означает одну семью. Вопрос начинаем с Is."
    ],
    [
      "Are you thirsty? Выбери короткий ответ «Да».",
      "Yes, I am.",
      "Yes, I is.",
      "Отвечаю о себе: I am."
    ],
    [
      "Is Ben hungry? Выбери короткий ответ «Нет».",
      "No, he isn’t.",
      "No, he aren’t.",
      "Ben = he. Isn’t = is not."
    ]
  ]
];
(function(){
 const el=id=>document.getElementById(id);
 const back=el('card-back');
 const forward=el('card-forward');
 let position=0;
 function renderCard(){
   const [english,russian]=words[position];
   el('picture').style.backgroundPosition=(position%5)*25+'% '+(Math.floor(position/5)*100/3)+'%';
   el('word').textContent=english;
   el('translation').textContent=russian;
   el('card-count').textContent=(position+1)+' / '+words.length;
   back.disabled=position===0;
   forward.disabled=position===words.length-1;
 }
 back.onclick=()=>{position--;renderCard();};
 forward.onclick=()=>{position++;renderCard();};
 el('card-audio').onclick=()=>window.englishVoice.speak([words[position][0]],el('audio-status'));
 renderCard();
})();
