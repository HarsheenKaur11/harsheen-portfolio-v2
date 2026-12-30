const main = document.getElementById('arcade');
const random = n => Math.floor(Math.random()*n);
const pick = items => items[random(items.length)];
const button = (label, value=label, disabled=false) =>
  `<button data-move="${value}" ${disabled?'disabled':''}>${label}</button>`;
const choices = labels => '<div class="controls">'+labels.map((s,i)=>button(s,i)).join('')+'</div>';
const big = text => '<div class="big">'+text+'</div>';
const panel = html => '<div class="panel">'+html+'</div>';
const statusLine = text => '<div class="status" role="status">'+text+'</div>';
const replay = () => button('Play again','restart');
let board, move, current;

function route(){
  current = arcadeGames.find(g=>g.id===location.hash.slice(1));
  document.title = (current ? current.title+' · ' : '')+'Mini Games · Harsheen Kaur';
  if(!current){
    main.innerHTML = `<h1>Mini Games</h1><p class="intro">Eight games from my Python course, adapted for the browser.</p>${gameGrid()}`;
    main.querySelectorAll('.game-art').forEach((art,i)=>art.style.setProperty('--tint',arcadeGames[i].color));
  }else{
    main.innerHTML = `<div class="shell">
      <div class="bar"><a href="#">← All games</a><button id="restart" data-move="restart">↻ Restart</button></div>
      <section class="cabinet">
        <div class="banner">${arcadeArt(current.id)}<h2>${current.title}</h2></div>
        <p class="instructions">${current.summary}</p>
        <div id="board" aria-live="polite" aria-atomic="true"></div>
      </section>
      <a href="${notebook(current.day)}" target="_blank" rel="noopener">Day ${current.day} · Original Python notebook ↗</a>
    </div>`;
    main.querySelector('.shell').style.setProperty('--tint',current.color);
    board = document.getElementById('board');
    move = games[current.id]();
  }
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
// Wait for the physical motion before revealing the outcome. Restart and
// navigation can replace this board at any time, even between beats.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
async function reveal(effect,show){
  if(reducedMotion.matches) return show();
  const active=board;
  active.classList.add(effect);
  active.querySelectorAll('button').forEach(b=>b.disabled=true);
  if(effect==='winding'){
    active.querySelector('.duel').classList.remove('thrown');
    active.querySelectorAll('.gesture').forEach(el=>el.innerHTML=glove());
    active.querySelectorAll('.side strong').forEach(el=>el.textContent='…');
  }
  active.querySelector('.status').textContent=effect==='winding'?'Rock, paper, scissors…':'In the air…';
  const motion=active.querySelector(effect==='winding'?'.gesture':'.disk');
  await Promise.allSettled(motion.getAnimations().map(a=>a.finished));
  if(!active.isConnected) return;
  active.classList.remove(effect);
  show();
}

async function act(action){
  if(action==='restart'){
    route();
  }else{
    const active=board;
    if(current.id==='rps') await reveal('winding',()=>move(action));
    else await move(action);
    if(!active.isConnected) return;
  }
  const controls = [...board.querySelectorAll('button:enabled, input')];
  const next = controls.find(el=>el.dataset.move===action) || controls[0];
  next?.focus({preventScroll:true});
}
main.addEventListener('click',e=>{
  const btn = e.target.closest('[data-move]');
  if(btn) act(btn.dataset.move);
});
main.addEventListener('submit',e=>{
  e.preventDefault();
  act(new FormData(e.target));
});
document.addEventListener('keydown',e=>{
  if(current?.id==='hangman' && !e.altKey && !e.ctrlKey && !e.metaKey && /^[a-z]$/i.test(e.key)){
    board.querySelector('[data-move="'+e.key.toUpperCase()+'"]:enabled')?.click();
  }
});

function blackjack(){
  const deal = ()=>({rank:pick(['A',2,3,4,5,6,7,8,9,10,'J','Q','K']),suit:pick(['♥','♦','♣','♠'])});
  const hand = [deal(),deal()], dealer = [deal(),deal()];
  function score(cards){
    let total = 0, aces = 0;
    for(const {rank} of cards){
      if(rank==='A'){aces++;total+=11}
      else total+=Number(rank)||10;
    }
    while(total>21 && aces>0){total-=10;aces--}
    return total;
  }
  function display(cards,hide=false){
    return '<div class="cards">'+cards.map(({rank,suit},i)=>
      hide && i ? '<span class="card back" aria-label="Hidden card">?</span>' :
      '<span class="card '+('♥♦'.includes(suit)?'red':'')+'">'+rank+suit+'</span>').join('')+'</div>';
  }
  function turn(action){
    if(action==='0') hand.push(deal());
    const mine = score(hand);
    const natural = mine===21 && hand.length===2;
    const dealerNatural = score(dealer)===21 && dealer.length===2;
    const done = action==='1' || mine>=21 || dealerNatural;
    if(done && mine<=21 && !natural) while(score(dealer)<17) dealer.push(deal());
    const theirs = score(dealer);
    let message = 'Aces count as 1 or 11. The dealer stands on 17.';
    if(done){
      if(natural && dealerNatural) message='Two blackjacks. Draw!';
      else if(dealerNatural) message='Dealer wins with blackjack.';
      else if(natural) message='Blackjack! You win.';
      else if(mine>21) message='Bust! The dealer wins.';
      else if(theirs>21) message='The dealer busts. You win!';
      else message=mine===theirs?'Draw!':mine>theirs?'You win!':'The dealer wins.';
    }
    board.innerHTML = panel('Dealer'+(done?' · '+theirs:'')+display(dealer,!done)+'You · '+mine+display(hand))+
      statusLine(message)+(done?replay():choices(['Hit','Stand']));
    const [house,player]=board.querySelectorAll('.cards');
    if(action===undefined){
      board.querySelectorAll('.card').forEach((card,i)=>{
        card.classList.add('deal');
        card.style.setProperty('--delay',i*70+'ms');
      });
    }else{
      if(action==='0') player.lastElementChild.classList.add('deal');
      if(done){
        house.children[1].classList.add('reveal-card');
        [...house.children].slice(2).forEach((card,i)=>{
          card.classList.add('deal');
          card.style.setProperty('--delay',(i+1)*110+'ms');
        });
      }
    }
  }
  turn();
  return turn;
}

function hangman(){
  const word = pick(wordBank).toUpperCase(), guessed = new Set();
  let lives = 6;
  function guess(letter){
    if(letter && !guessed.has(letter)){
      guessed.add(letter);
      if(!word.includes(letter)) lives--;
    }
    const masked = [...word].map(c=>guessed.has(c)?c:'_').join('');
    const won = !masked.includes('_');
    const shown = [...(lives?masked:word)].map(c=>c===letter?'<span class="pop">'+c+'</span>':c).join('');
    const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>button(c,c,guessed.has(c))).join('');
    const pips = Array.from({length:6},(_,i)=>'<i class="'+(lives>i?'':'empty')+'"></i>').join('');
    board.innerHTML = panel('<div class="pips" aria-hidden="true">'+pips+'</div>'+lives+' of 6 lives'+
      '<div class="word'+(letter&&!word.includes(letter)?' miss':'')+'">'+shown+'</div>')+
      statusLine(won?'You found the word!':!lives?'Out of lives. The word was '+word+'.':!letter?'Tap a letter or use your keyboard.':word.includes(letter)?letter+' is in the word!':letter+' is a miss.')+
      (won||!lives?replay():'<div class="letters">'+letters+'</div>');
  }
  guess();
  return guess;
}

// Mirrored gloves share the same drawing, with a different cuff for each side.
function glove(move=0){
  const poses=[
    '<path d="M18 34Q32 15 53 15H74C88 15 88 32 78 33H59M18 69L47 79H71Q86 78 80 65Q96 61 87 48Q100 33 78 33H55L43 22"/><path d="M77 33H58M87 48H66M80 65H66"/><path d="M24 32Q40 15 55 18L70 30C78 40 67 50 58 44L48 38Q45 51 32 53"/>',
    '<path d="M17 33L43 11Q53 4 60 10Q66 18 51 27L94 18C106 16 108 30 98 33L68 40L107 34C120 33 120 49 109 50L70 55L101 53C114 52 114 67 103 68L67 69L90 70C102 70 102 84 90 84L51 82Q36 80 17 69Z"/><path d="M51 27Q43 48 32 50"/>',
    '<path d="M16 34L37 20Q47 15 60 19L105 9C118 7 120 22 109 26L66 40L109 48C122 51 118 66 106 65L81 62Q85 72 73 73Q73 86 58 83L39 79L16 69Z"/><path d="M81 62L64 58Q51 58 55 68Q57 72 73 73M24 30Q40 14 52 21L67 34Q73 44 62 48Q56 50 46 41Q43 53 33 54"/>'
  ];
  return `<svg viewBox="0 0 124 96" aria-hidden="true" fill="#fffaf0" stroke="#302448" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    ${poses[move]}<rect x="4" y="27" width="20" height="50" rx="6" fill="var(--cuff)"/><path d="M14 37v5" stroke="white"/>
  </svg>`;
}

function rps(){
  const moves=['Rock','Paper','Scissors'];
  let you=0, cpu=0;
  function side(label,score,move){
    return `<div class="side"><b>${label} · ${score}</b>
      <div class="sleeve"><div class="gesture">${glove(move)}</div></div>
      <strong>${moves[move] || 'Ready'}</strong></div>`;
  }
  function turn(value){
    let other, result='First to three wins.';
    if(value!==undefined){
      other=random(3);
      const diff=(Number(value)-other+3)%3;
      if(diff===1) you++;
      if(diff===2) cpu++;
      result=['Draw. Go again!','You win the round!','Computer wins the round.'][diff];
    }
    const done=you===3||cpu===3;
    board.innerHTML=panel('<div class="duel">'+side('You',you,value)+'<i>VS</i>'+side('Computer',cpu,other)+'</div>')+
      statusLine(done?(you===3?'You win the match!':'Computer wins the match.'):result)+
      (done?replay():choices(moves));
    if(value!==undefined) board.querySelector('.duel').classList.add('thrown');
  }
  turn();
  return turn;
}

function treasure(){
  const target=random(9), digs=new Set();
  const coordinate=i=>'ABC'[i%3]+(1+Math.floor(i/3));
  function dig(value){
    let clue='Columns run A to C. Rows run 1 to 3.';
    if(value!==undefined){
      const pos=Number(value);
      digs.add(pos);
      const row=Math.floor(target/3)-Math.floor(pos/3), col=target%3-pos%3;
      const direction=[row<0?'up':row>0?'down':'',col<0?'left':col>0?'right':''].filter(Boolean);
      clue='From '+coordinate(pos)+', look '+direction.join(' and ')+'.';
    }
    const found=digs.has(target), done=found||digs.size===3;
    const grid=Array.from({length:9},(_,i)=>button(done&&i===target?'★':digs.has(i)?'×':coordinate(i),i,done||digs.has(i))).join('');
    board.innerHTML=panel(big(found?'Treasure found!':done?'Out of digs':(3-digs.size)+' digs left'))+
      '<div class="map">'+grid+'</div>'+statusLine(done?'The chest was at '+coordinate(target)+'.':clue)+(done?replay():'');
    const squares=board.querySelectorAll('.map button');
    if(done) squares[target].classList.add('chest');
    if(value!==undefined && !found) squares[value].classList.add('miss');
  }
  dig();
  return dig;
}

function virus(){
  const questions=[
    ['Which address uses a dot in the right place?', ['amazon.in','amazon,in'],0,'The comma is a typo.'],
    ['Which address uses HTTPS?', ['http://1234.example','https://1234.example'],1,'Look for the “s” in https.'],
    ['An unfamiliar site offers to rate your password. Enter your real password?', ['Yes','No'],1,'Keep the real password to yourself.']
  ];
  let index=0, score=0;
  function answer(value){
    if(value==='next') index++;
    const [question,options,correct,why]=questions[index];
    const answered=value!==undefined && value!=='next';
    const right=Number(value)===correct;
    if(answered && right) score++;
    const done=answered && index===questions.length-1;
    board.innerHTML=panel('Choice '+(index+1)+' of 3'+big(question))+
      (answered?statusLine((right?'Correct! ':'Oops! ')+why)+
        (done?big(score+' / 3')+statusLine(score===3?'All clear!':'Try the patrol again.')+replay():button('Next choice →','next')):choices(options));
    board.querySelector(answered?'.status':'.big').classList.add(answered&&!right?'miss':'slide-in');
  }
  answer();
  return answer;
}

function fizzbuzz(){
  let n=1;
  function turn(value){
    const expected=(n%3===0?1:0)+(n%5===0?2:0);
    const labels=[String(n),'Fizz','Buzz','FizzBuzz'];
    if(value!==undefined){
      if(Number(value)!==expected || n===100){
        const won=Number(value)===expected;
        board.innerHTML=panel(big(won?'Perfect 100!':n+' → '+labels[expected]))+
          statusLine(won?'You finished the full sequence!':(n-1)+' correct in a row.')+replay();
        return;
      }
      n++;
    }
    board.innerHTML=panel('Number '+n+' of 100'+big(n))+
      statusLine('3 → Fizz · 5 → Buzz · Both → FizzBuzz. Otherwise pick the number.')+choices([String(n),'Fizz','Buzz','FizzBuzz']);
    board.querySelector('.big').classList.add('slide-in');
  }
  turn();
  return turn;
}

function coin(){
  const sides=['Heads','Tails'];
  let run=0,best=0,face=0;
  function flip(value){
    if(value!==undefined){
      const next=random(2);
      const disk=board.querySelector('.disk');
      disk.style.setProperty('--from',face*180+'deg');
      disk.style.setProperty('--to',(1080+next*180)+'deg');
      face=next;
      run=Number(value)===face?run+1:0;
      best=Math.max(run,best);
    }
    function render(){
      board.innerHTML=panel(`<div class="toss" aria-hidden="true">
        <div class="disk"><span>H</span><span>T</span></div>
      </div>`+big(value===undefined?'Call the toss':sides[face]+'!')+
        'Streak '+run+' · Best '+best)+statusLine(value===undefined?'Which side will land face up?':
        'You called '+sides[value]+'. '+(Number(value)===face?'Correct!':'Try again.'))+choices(sides);
      board.querySelector('.disk').style.transform='rotateX('+face*180+'deg)';
    }
    if(value===undefined) render();
    else return reveal('flipping',render);
  }
  flip();
  return flip;
}

function auction(){
  const bids=[];
  function step(action){
    if(action instanceof FormData){
      const name=action.get('player').trim();
      if(!name || bids.some(b=>b.name.toLowerCase()===name.toLowerCase())){
        const input=board.querySelector('input');
        input.setCustomValidity('Enter a unique player name.');
        input.oninput=()=>input.setCustomValidity('');
        input.reportValidity();
        return;
      }
      bids.push({name,bid:Number(action.get('bid'))});
      board.innerHTML=panel(big('Bid sealed!')+bids.length+' received')+statusLine('Pass the device to the next player.')+
        '<div class="controls">'+button('Next player','next')+(bids.length>1?button('Reveal winner','reveal'):'')+'</div>';
      board.querySelector('.big').classList.add('pop');
    }else if(action==='reveal'){
      const best=Math.max(...bids.map(b=>b.bid));
      const winners=bids.filter(b=>b.bid===best);
      board.innerHTML=panel(big(winners.length===1?'Winning bid':'Tied bids')+'<strong></strong>')+replay();
      board.querySelector('strong').textContent=winners.map(b=>b.name).join(' & ')+' · '+best+' points';
      board.querySelector('.panel').classList.add('pop');
    }else{
      board.innerHTML=panel('Player '+(bids.length+1)+' · Bid 1 to 100 points')+
        `<form autocomplete="off">
          <label>Player name<input name="player" required maxlength="24"></label>
          <label>Secret bid<input name="bid" type="number" inputmode="numeric" required min="1" max="100"></label>
          <button type="submit">Seal bid</button>
        </form>`;
    }
  }
  step();
  return step;
}

const games = {blackjack,hangman,rps,treasure,virus,fizzbuzz,coin,auction};
window.addEventListener('hashchange',route);
route();
