// Shared by the standalone arcade and the portfolio.
const arcadeGames = [
  ['blackjack','Blackjack',11,'Draw a card or stand. Get closer to 21 than the dealer without going over.','#bae8d4'],
  ['hangman','Hangman',7,'Reveal the hidden word one letter at a time. You have six misses.','#ffdb91'],
  ['rps','Rock Paper Scissors',4,'Pick a move and take on the computer in a best of five.','#fbbbd4'],
  ['treasure','Treasure Map',4,'Follow the compass clues to find the chest in three digs.','#a8dbff'],
  ['virus','Virus Patrol',3,'Spot a typo, check a link and dodge a password trap in three choices.','#cfc0ff'],
  ['fizzbuzz','FizzBuzz',5,'Spot multiples of three and five. Can you make it all the way to 100?','#a9e5e9'],
  ['coin','Coin Toss',4,'Call heads or tails before each flip and build a winning streak.','#ffc4a2'],
  ['auction','Blind Auction',9,'Pass the device and place secret bids with friends. Highest bid wins.','#f2c5ff']
].map(([id,title,day,summary,color])=>({id,title,day,summary,color}));

function notebook(day){
  const name = day===11 ? 'Day 11(BlackJack game)' : day===7 ? 'Day 7 Hangman Project' : 'Day '+day;
  return 'https://github.com/HarsheenKaur11/100-projects-course/blob/main/'+encodeURIComponent(name+'.ipynb');
}

function arcadeArt(id){
  const drawings = {
    blackjack: `<g transform="rotate(-16 45 50)"><rect x="19" y="14" width="54" height="73" rx="7" fill="#fffaf2"/><path d="M32 27l-5 9h10zM45 39l-12 14q-7 14 10 10l-3 8h12l-3-8q16 4 9-10z" fill="#302448" stroke-width="2"/></g>
      <g transform="rotate(12 81 53)"><rect x="54" y="16" width="54" height="73" rx="7" fill="#fffaf2"/><path d="M81 47c-13-15-25 3 0 19 25-16 13-34 0-19" fill="#ff647d"/><path d="M66 25l-5 9 5 8 5-8zM96 65l-5 9 5 8 5-8z" fill="#ff647d" stroke-width="2"/></g>`,
    hangman: `<path d="M17 82h63M30 82V15h55v13M30 41l26-26"/><g fill="#fffaf2"><circle cx="85" cy="43" r="15"/><path d="M85 58v16l-11 13m11-13 12 13M71 64l14-4 14 4"/><path d="M80 41v2m10-2v2m-9 6q4 3 8 0" stroke-width="3"/></g><rect x="12" y="55" width="33" height="34" rx="5" fill="#f296bd"/><path d="M22 79l6-16 7 16m-11-6h9" stroke-width="3"/>`,
    rps: `<g transform="rotate(13 75 50)"><rect x="52" y="12" width="52" height="62" rx="4" fill="#fffaf2"/><path d="M62 27h31M62 37h26M62 47h31" stroke="#9383c7" stroke-width="3"/></g><path fill="#9f9ade" d="M8 66l8-22 19-7 18 12 5 20-16 13H22z"/><path d="M16 57l15-10" stroke="white"/><path fill="#d7edff" d="M63 70L48 24Q60 26 74 55l35-15q-2 12-31 26l13 13-9 7-11-17-8 11z"/><circle cx="58" cy="78" r="11" fill="#ff8c56"/><circle cx="91" cy="80" r="11" fill="#ff8c56"/>`,
    treasure: `<path fill="#c06c42" d="M17 45V33q0-14 15-14h56q15 0 15 14v12zM20 51h80v31H20z"/><path d="M15 39h90v11H15zM31 20h10v19H31zM79 20h10v19H79zM31 50h10v31H31zM79 50h10v31H79z" fill="#ffcd50"/><rect x="49" y="40" width="22" height="23" rx="4" fill="#fff38b"/><path d="M60 49v6M20 33h7" />`,
    virus: `<path d="M60 9Q44 21 23 21v27q2 27 37 43 35-16 37-43V21Q76 21 60 9z" fill="#76daca"/><path d="M60 17Q48 26 31 28v18" stroke="#edfff7"/><path d="M43 48l11 12 25-27" stroke-width="14"/><path d="M43 48l11 12 25-27" stroke="white" stroke-width="6"/>`,
    fizzbuzz: `<path d="M44 16h32v11H44z" fill="#d88d5e"/><path d="M47 27h26v14l25 34q5 12-9 12H31q-14 0-9-12l25-34z" fill="#faf5ff"/><path d="M38 53q12-6 23 0t21 0l16 22q5 12-9 12H31q-14 0-9-12z" fill="#bc8cff"/><path d="M39 65l-7 11" stroke="#fff"/><circle cx="60" cy="67" r="4" fill="#fff"/><circle cx="89" cy="34" r="6" fill="#e595dc"/><circle cx="100" cy="16" r="4" fill="#fff"/>`,
    coin: `<ellipse cx="56" cy="53" rx="38" ry="39" fill="#e69839"/><circle cx="64" cy="49" r="39" fill="#ffce45"/><circle cx="64" cy="49" r="29" stroke="#d57c2d" stroke-width="3"/><path fill="#fff8b3" d="M64 28l7 13 15 3-11 11 2 15-13-7-14 7 3-15-11-11 15-3z"/><path stroke="#fffbe1" d="M34 37q4-11 16-16"/>`,
    auction: `<rect x="16" y="75" width="63" height="13" rx="5" fill="#93583e"/><g transform="rotate(-34 57 39)"><path fill="#bd7848" d="M48 38h15v44q-8 9-15 0z"/><rect x="28" y="15" width="54" height="32" rx="5" fill="#bd7848"/><rect x="23" y="10" width="12" height="42" rx="4" fill="#ffcf66"/><rect x="76" y="10" width="12" height="42" rx="4" fill="#ffcf66"/><path d="M44 23h19" stroke="#fff3bb"/></g><path d="M15 48l8 6M10 63h9"/>`
  };
  return `<svg aria-hidden="true" viewBox="0 0 120 100" fill="none" stroke="#302448" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${drawings[id]}</svg>`;
}

function gameGrid(base=''){
  return '<div class="game-grid">'+arcadeGames.map(g=>`
    <a class="game-tile" href="${base}#${g.id}">
      <span class="game-art" style="--tint:${g.color}">${arcadeArt(g.id)}</span>
      <span class="game-copy">
        <strong>${g.title}</strong><span>${g.summary}</span>
        <span class="game-foot"><small>DAY ${String(g.day).padStart(2,'0')}</small><b>Play →</b></span>
      </span>
    </a>`).join('')+'</div>';
}
