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
  }else{
    main.innerHTML = `<div class="shell" style="--tint:${current.color}">
      <div class="bar"><a href="#">← All games</a><button id="restart" data-move="restart">↻ Restart</button></div>
      <section class="cabinet">
        <div class="banner">${arcadeArt(current.id)}<h2>${current.title}</h2></div>
        <p class="instructions">${current.summary}</p>
        <div id="board" aria-live="polite" aria-atomic="true"></div>
      </section>
      <a href="${notebook(current.day)}" target="_blank" rel="noopener">Day ${current.day} · Original Python notebook ↗</a>
    </div>`;
    board = document.getElementById('board');
    move = games[current.id]();
  }
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function act(action){
  if(action==='restart') move = games[current.id]();
  else move(action);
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
    const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>button(c,c,guessed.has(c))).join('');
    const pips = Array.from({length:6},(_,i)=>'<i class="'+(lives>i?'':'empty')+'"></i>').join('');
    board.innerHTML = panel('<div class="pips" aria-hidden="true">'+pips+'</div>'+lives+' of 6 lives'+
      '<div class="word">'+(lives?masked:word)+'</div>')+
      statusLine(won?'You found the word!':!lives?'Out of lives. The word was '+word+'.':!letter?'Tap a letter or use your keyboard.':word.includes(letter)?letter+' is in the word!':letter+' is a miss.')+
      (won||!lives?replay():'<div class="letters">'+letters+'</div>');
  }
  guess();
  return guess;
}

function rps(){
  const moves = ['Rock','Paper','Scissors'];
  let you=0,cpu=0,last='Pick your first move.',result='First to three wins.';
  function turn(value){
    if(value!==undefined){
      const other=random(3), diff=(Number(value)-other+3)%3;
      if(diff===1) you++;
      if(diff===2) cpu++;
      last=moves[value]+' vs '+moves[other];
      result=['Draw. Go again!','You win the round!','Computer wins the round.'][diff];
    }
    const done=you===3||cpu===3;
    board.innerHTML=panel(big(you+' — '+cpu)+'You · Computer')+big(last)+
      statusLine(done?(you===3?'You win the match!':'Computer wins the match.'):result)+
      (done?replay():choices(moves));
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
  }
  turn();
  return turn;
}

function coin(){
  const sides=['Heads','Tails'];
  let run=0,best=0;
  function flip(value){
    const face=random(2),hit=Number(value)===face;
    run=hit?run+1:0;
    best=Math.max(run,best);
    board.innerHTML=panel(big(value===undefined?'Call the toss':sides[face]+'!')+
      'Streak '+run+' · Best '+best)+statusLine(value===undefined?'Which side will land face up?':
      'You called '+sides[value]+'. '+(hit?'Correct!':'Try again.'))+choices(sides);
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
    }else if(action==='reveal'){
      const best=Math.max(...bids.map(b=>b.bid));
      const winners=bids.filter(b=>b.bid===best);
      board.innerHTML=panel(big(winners.length===1?'Winning bid':'Tied bids')+'<strong></strong>')+replay();
      board.querySelector('strong').textContent=winners.map(b=>b.name).join(' & ')+' · '+best+' points';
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
