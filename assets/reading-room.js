// Personal reading journal. All prose and quotations below were supplied by Harsheen.
const readingBooks = [
  {
    title: 'Little Women',
    author: 'Louisa May Alcott',
    cover: 'little-women.webp',
    source: 'https://www.penguin.co.uk/books/33402/little-women-by-alcott-louisa/9780140390698',
    quotes: [
      "I am not afraid of storms, for I am learning how to sail my ship.",
      "Her father called her 'Little Tranquillity,' and the name suited her excellently, for she seemed to live in a happy world of her own, only venturing out to meet the few whom she trusted and loved."
    ]
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    cover: 'pride-prejudice.webp',
    source: 'https://www.penguin.co.uk/books/55905/pride-and-prejudice-by-austen-jane/9780141439518',
    quotes: [
      "I declare after all there is no enjoyment like reading! How much sooner one tires of any thing than of a book!",
      "Do not give way to useless alarm; though it is right to be prepared for the worst, there is no occasion to look on it as certain."
    ]
  },
  {
    title: 'Before the Coffee Gets Cold',
    author: 'Toshikazu Kawaguchi',
    cover: 'before-coffee.webp',
    source: 'https://www.panmacmillan.co.in/authors/toshikazu-kawaguchi/before-the-coffee-gets-cold/9781529029581',
    quotes: [
      "At the end of the day, whether one returns to the past or travels to the future, the present doesn't change.",
      "If you could go back, who would you want to meet?"
    ]
  },
  {
    title: 'And Then There Were None',
    author: 'Agatha Christie',
    cover: 'and-then.webp',
    source: 'https://www.harperreach.com/products/and-then-there-were-none-9780007136834/',
    quotes: [
      "In the midst of life, we are in death.",
      "The innocent must not suffer."
    ]
  }
];

function renderReadingRoom(src) {
  return `<article class="reading-journal" aria-labelledby="hobby-title">
    <section class="reading-hero">
      <img class="reading-room-art" alt="" width="1536" height="1024"
        sizes="(max-width: 700px) 96vw, min(94vw, 1080px)"
        srcset="${src}-sm.webp 768w, ${src}.webp 1536w" src="${src}.webp">
      <div class="reading-opening">
        <h2 id="hobby-title" tabindex="-1">THE READING ROOM</h2>
        <span class="reading-rule" aria-hidden="true"></span>
        <blockquote>"I've got the key to my castle in the air, but whether I can unlock the door remains to be seen."</blockquote>
        <p class="reading-attribution">— Louisa May Alcott, <cite>Little Women</cite></p>
      </div>
    </section>
    <section class="reading-section reading-about" aria-labelledby="reading-about-title">
      <h3 id="reading-about-title">A Little About My Love for Reading</h3>
      <div class="reading-about-layout">
        <div class="reading-prose">
          <p>I've always found something magical about reading. It's one of those rare experiences that lets you travel through time, step into someone else's world and experience lives far beyond your own, all from the comfort of a quiet corner.</p>
          <p>For me, reading is more than just following a story. It's about discovering new perspectives, understanding the complexities of human nature and finding meaning in words that sometimes express what we struggle to put into our own sentences.</p>
          <p>I enjoy books that make me think, stories that make me feel and writing that stays with me long after I've turned the last page. Whether it's getting lost in a fictional world, questioning a character's decisions or highlighting a sentence I know I'll revisit, every book offers something different.</p>
          <p>Perhaps that's what I love most about reading: there's always another world waiting to be discovered.</p>
        </div>
        <div class="reading-book-illustration" aria-hidden="true">
          <span class="reading-book-underlay"></span><span class="reading-page reading-page-left"></span><span class="reading-page reading-page-right"></span><span class="reading-ribbon"></span>
        </div>
      </div>
    </section>
    <section class="reading-section reading-bookshelf" aria-labelledby="reading-bookshelf-title">
      <h3 id="reading-bookshelf-title">A Few Favourites from My Bookshelf</h3>
      <p class="reading-subtitle">Some stories stay with you long after the last page has been turned.</p>
      <div class="reading-books">
        ${readingBooks.map(({ title, author, cover, source, quotes }) => `
          <article class="reading-book">
            <a class="reading-cover" href="${source}" target="_blank" rel="noopener noreferrer" aria-label="View publisher edition of ${title} (opens in new tab)">
              <img src="assets/world/reading-covers/${cover}" alt="Cover of ${title} by ${author}" width="340" height="510" loading="lazy" decoding="async">
            </a>
            <div class="reading-book-copy">
              <h4>${title}</h4>
              <p class="reading-author">${author}</p>
              ${quotes.map(quote => `<blockquote>"${quote}"</blockquote>`).join('')}
            </div>
          </article>`).join('')}
      </div>
    </section>
    <section class="reading-section reading-interests" aria-labelledby="reading-interests-title">
      <h3 id="reading-interests-title">The Genres I Find Myself Drawn To</h3>
      <p>My reading interests are quite eclectic. I enjoy moving between different literary worlds depending on my mood and curiosity.</p>
      <dl class="reading-genres">
        <div><dt>Classic Literature:</dt><dd>Timeless stories, beautiful language, memorable characters and ideas that remain relevant across generations.</dd></div>
        <div><dt>Romance:</dt><dd>Particularly slow-burn narratives, meaningful connections and relationships that develop with emotional depth.</dd></div>
        <div><dt>Mystery &amp; Psychological Thrillers:</dt><dd>Intriguing plots, unexpected revelations and stories that keep me guessing.</dd></div>
        <div><dt>Poetry:</dt><dd>Finding entire worlds of emotion and meaning within a handful of carefully chosen words.</dd></div>
        <div><dt>Philosophy &amp; Psychology:</dt><dd>Exploring human nature, emotions, perspectives and the questions that make us reflect on life.</dd></div>
      </dl>
    </section>
    <section class="reading-section reading-thoughts" aria-labelledby="reading-thoughts-title">
      <div class="reading-journal-page">
        <h3 id="reading-thoughts-title">Thoughts Between Chapters</h3>
        <div class="reading-prose">
          <p>I find it fascinating how two people can read the same book and walk away with entirely different interpretations.</p>
          <p>Some stories teach you about love, some about ambition, some about loss, and others simply make you look at ordinary things differently.</p>
          <p>I believe books have a quiet way of influencing how we see the world. They introduce us to perspectives we might never have considered, challenge our assumptions and occasionally help us understand ourselves a little better.</p>
          <p>I also love collecting meaningful passages, revisiting favourite chapters and finding those little sentences that somehow say so much.</p>
          <p>Not every book needs to change your life. Sometimes, all it needs to do is leave you with a thought worth remembering.</p>
        </div>
      </div>
    </section>
    <section class="reading-section reading-wishlist" aria-labelledby="reading-wishlist-title">
      <h3 id="reading-wishlist-title">On My Reading Wishlist</h3>
      <div class="reading-prose">
        <p>My bookshelf is very much a work in progress, and I hope it always remains that way.</p>
        <p>There are countless literary worlds I'd love to explore, from Shakespearean plays and Romantic poetry to philosophical works and more timeless classics.</p>
        <p>I'm particularly looking forward to discovering more of the works of William Shakespeare, William Wordsworth and John Keats, exploring their writing and understanding the ideas, emotions and historical contexts behind their works.</p>
        <p>And, of course, there will always be room for another beautifully written romance, an intriguing mystery or a book that makes me question everything I thought I knew.</p>
      </div>
    </section>
    <section class="reading-closing" aria-label="Closing note">
      <span class="reading-rule" aria-hidden="true"></span>
      <p>"Here's to unfinished reading lists, dog-eared pages, underlined sentences and the endless joy of discovering another world between two covers."</p>
      <span class="reading-rule" aria-hidden="true"></span>
    </section>
  </article>`;
}
