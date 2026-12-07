const words = [
  [
    "📦",
    "big",
    "большой",
    "bigger",
    "biggest"
  ],
  [
    "🐭",
    "small",
    "маленький",
    "smaller",
    "smallest"
  ],
  [
    "🆕",
    "new",
    "новый",
    "newer",
    "newest"
  ],
  [
    "🏚️",
    "old",
    "старый",
    "older",
    "oldest"
  ],
  [
    "🧒",
    "young",
    "молодой",
    "younger",
    "youngest"
  ],
  [
    "🦒",
    "tall",
    "высокий",
    "taller",
    "tallest"
  ],
  [
    "📏",
    "short",
    "короткий",
    "shorter",
    "shortest"
  ],
  [
    "🛤️",
    "long",
    "длинный",
    "longer",
    "longest"
  ],
  [
    "🚄",
    "fast",
    "быстрый",
    "faster",
    "fastest"
  ],
  [
    "🐢",
    "slow",
    "медленный",
    "slower",
    "slowest"
  ],
  [
    "👍",
    "good",
    "хороший",
    "better",
    "best"
  ],
  [
    "👎",
    "bad",
    "плохой",
    "worse",
    "worst"
  ],
  [
    "🌶️",
    "hot",
    "горячий, жаркий",
    "hotter",
    "hottest"
  ],
  [
    "🧊",
    "cold",
    "холодный",
    "colder",
    "coldest"
  ],
  [
    "🧩",
    "easy",
    "лёгкий, простой",
    "easier",
    "easiest"
  ],
  [
    "🧗",
    "difficult",
    "трудный",
    "more difficult",
    "most difficult"
  ],
  [
    "😄",
    "happy",
    "счастливый",
    "happier",
    "happiest"
  ],
  [
    "😢",
    "sad",
    "грустный",
    "sadder",
    "saddest"
  ],
  [
    "🧹",
    "clean",
    "чистый",
    "cleaner",
    "cleanest"
  ],
  [
    "👢",
    "dirty",
    "грязный",
    "dirtier",
    "dirtiest"
  ],
  [
    "🏷️",
    "cheap",
    "дешёвый",
    "cheaper",
    "cheapest"
  ],
  [
    "💎",
    "expensive",
    "дорогой",
    "more expensive",
    "most expensive"
  ],
  [
    "🌸",
    "beautiful",
    "красивый",
    "more beautiful",
    "most beautiful"
  ],
  [
    "🔭",
    "interesting",
    "интересный",
    "more interesting",
    "most interesting"
  ],
  [
    "🥱",
    "boring",
    "скучный",
    "more boring",
    "most boring"
  ],
  [
    "🔑",
    "important",
    "важный",
    "more important",
    "most important"
  ],
  [
    "🛋️",
    "comfortable",
    "удобный",
    "more comfortable",
    "most comfortable"
  ],
  [
    "🤫",
    "quiet",
    "тихий",
    "quieter",
    "quietest"
  ],
  [
    "💪",
    "strong",
    "сильный",
    "stronger",
    "strongest"
  ],
  [
    "🗓️",
    "busy",
    "занятый",
    "busier",
    "busiest"
  ]
];
const stories = [
  [
    "A weekend trip",
    "Our bus is [fast:C] than the local bus. We leave from the [old:S] station in town. The ride through the hills is [long:C] than the ride through the city, and the view is [beautiful:C] than the view from the city bus. Of all three places we visit, the lake is the [cold:S]. We choose the [quiet:S] café in the village for lunch."
  ],
  [
    "A gift for Sam",
    "The green bag is [cheap:C] than the blue one, but it is also [small:C]. The red bag is the [expensive:S] of the three. The shop assistant says it is [strong:C] than the blue bag. For Sam, a book is [interesting:C] than a bag. We find the [good:S] book in the whole shop and buy it."
  ],
  [
    "Our school fair",
    "Friday is the [busy:S] day of the school fair. This year, the games are [easy:C] than last year’s games, but the final puzzle is the [difficult:S] of all. The new chairs are [comfortable:C] than the old ones. The weather is [bad:C] than yesterday, but everyone looks [happy:C] than they did yesterday."
  ]
];
(function(){
 const byId=id=>document.getElementById(id);
 const make=(tag,content)=>{const node=document.createElement(tag);node.textContent=content;return node;};
 const tabs=[...document.querySelectorAll('[data-section]')];
 for(const tab of tabs) tab.onclick=()=>{
   for(const option of tabs){
     option.setAttribute('aria-pressed',String(option===tab));
     byId(option.dataset.section).hidden=option!==tab;
   }
 };
 let card=0;
 function renderCard(){
   const [,word,translation,comparative,superlative]=words[card];
   byId('illustration').style.backgroundPosition=(card%6)*20+'% '+Math.floor(card/6)*25+'%';
   byId('word').textContent=word;
   byId('translation').textContent=translation;
   byId('forms').textContent=comparative+' · the '+superlative;
   byId('card-count').textContent=(card+1)+' / '+words.length;
   byId('prev').disabled=card===0;
   byId('forward').disabled=card===words.length-1;
 }
 byId('prev').onclick=()=>{card--;renderCard();};
 byId('forward').onclick=()=>{card++;renderCard();};
 byId('listen').onclick=()=>{
   const [,word,,comparative,superlative]=words[card];
   window.englishVoice.speak([word,comparative,'the '+superlative],byId('audio-status'));
 };
 renderCard();
 function shuffle(items){
   const result=[...items];
   for(let index=result.length-1;index>0;index--){
     const other=Math.floor(Math.random()*(index+1));
     [result[index],result[other]]=[result[other],result[index]];
   }
   return result;
 }
 let deck=shuffle(words), question=0, score=0;
 const next=byId('test-next');
 const choices=byId('test-options');
 const feedback=byId('test-feedback');
 function renderTest(){
   choices.replaceChildren();
   feedback.textContent='';
   const done=question===deck.length;
   next.hidden=!done;
   next.textContent=done?'Пройти ещё раз':'Дальше';
   next.onclick=()=>{
     if(done){deck=shuffle(words);question=0;score=0;}
     else question++;
     renderTest();
     byId('test-word').focus();
   };
   byId('test-progress').textContent=done?'':(question+1)+' / '+deck.length;
   if(done){byId('test-word').textContent='Верно: '+score+' из '+deck.length;return;}
   const [,answer,translation]=deck[question];
   byId('test-word').textContent=translation;
   const alternatives=shuffle(words.filter(item=>item[1]!==answer)).slice(0,2).map(item=>item[1]);
   for(const value of shuffle([answer,...alternatives])){
     const button=make('button',value);
     button.type='button';
     button.onclick=()=>{
       const correct=value===answer;
       score+=Number(correct);
       for(const option of choices.children){
         option.disabled=true;
         if(option.textContent===answer)option.classList.add('correct');
       }
       if(!correct)button.classList.add('incorrect');
       feedback.textContent=correct?'Верно!':'Правильный ответ: '+answer+'.';
       next.hidden=false;
       next.focus();
     };
     choices.append(button);
   }
 }
 renderTest();
 const byWord=new Map(words.map(item=>[item[1],item]));
 for(const [title,story] of stories){
   const form=make('form','');
   form.className='passage';
   const heading=make('h2',title);
   heading.lang='en';
   const paragraph=make('p','');
   paragraph.lang='en';
   const blanks=[];
   for(const [index,part] of story.split(/(\[[a-z]+:[CS]\])/).entries()){
     if(index%2===0){paragraph.append(part);continue;}
     const [word,kind]=part.slice(1,-1).split(':');
     const [,,,comparative,superlative]=byWord.get(word);
     const select=document.createElement('select');
     select.required=true;
     select.setAttribute('aria-label',title+', пропуск '+(blanks.length+1)+', '+word);
     select.add(new Option(word+' …',''));
     for(const value of shuffle([word,comparative,superlative])) select.add(new Option(value,value));
     blanks.push([select,kind==='C'?comparative:superlative]);
     paragraph.append(select);
   }
   const button=make('button','Проверить текст');
   button.className='primary';
   const result=make('p','');
   result.setAttribute('role','status');
   form.onsubmit=event=>{
     event.preventDefault();
     const mistakes=[];
     for(const [index,[select,answer]] of blanks.entries()){
       const correct=select.value===answer;
       select.toggleAttribute('data-correct',correct);
       select.setAttribute('aria-invalid',String(!correct));
       if(!correct)mistakes.push((index+1)+' — '+answer);
     }
     result.textContent='Верно: '+(blanks.length-mistakes.length)+' из '+blanks.length+'.'+
       (mistakes.length?' Проверь пропуски: '+mistakes.join(', ')+'.':'');
   };
   form.onchange=event=>{
     event.target.removeAttribute('data-correct');
     event.target.removeAttribute('aria-invalid');
     result.textContent='';
   };
   form.append(heading,paragraph,button,result);
   byId('passages').append(form);
 }
})();
