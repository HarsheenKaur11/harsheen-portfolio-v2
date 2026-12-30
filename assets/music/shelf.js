// Curated entries only. Songs use { title, artist, url }, playlists use { title, note, url }.
// URLs open the original listening service. No embedded players or audio requests.
const musicShelf = {
  songs: [],
  playlists: []
};

function renderMusicShelf(shelf, {songs, playlists}) {
  const colours = ['#ac4632','#32716b','#725a88','#af7028','#98465b','#4e6742'];
  const record = shelf.querySelector('.shelf-record');
  const selection = shelf.querySelector('.shelf-selection');
  const sleeve = shelf.querySelector('.shelf-sleeve');
  const toggle = shelf.querySelector('.vinyl-motion');
  const number = n => String(n+1).padStart(2,'0');
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  };
  function sourceLink(item) {
    if (!item.url) return null;
    let url;
    try { url = new URL(item.url); } catch { return null; }
    if (url.protocol !== 'https:') return null;
    const service = {
      'open.spotify.com':'Spotify', 'music.apple.com':'Apple Music',
      'www.youtube.com':'YouTube', 'youtu.be':'YouTube', 'music.youtube.com':'YouTube Music'
    }[url.hostname];
    const link = node('a','music-source',service ? 'Open in '+service+' ↗' : 'Listen ↗');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label',link.textContent+' · '+item.title+' (new tab)');
    return link;
  }
  function setMotion(moving) {
    record.classList.toggle('turning',moving);
    toggle.textContent = moving ? 'Stop spinning' : 'Spin the vinyl';
  }
  toggle.onclick = () => setMotion(!record.classList.contains('turning'));
  function choose(button, item, side, i) {
    shelf.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    record.style.setProperty('--label-colour',button.style.getPropertyValue('--label-colour'));
    sleeve.textContent = side+' · '+number(i);
    selection.replaceChildren(node('strong','selection-title',item.title));
    if (item.artist || item.note) selection.append(node('span','selection-detail',item.artist || item.note));
    const link = sourceLink(item);
    if (link) selection.append(link);
  }
  function addSide(items, side, heading) {
    if (!items.length) return;
    const section = node('section','shelf-side side-'+side,'');
    const label = node('h5','',heading);
    label.prepend(node('span','side-number','Side '+side));
    const list = node('ol','shelf-list','');
    section.append(label,list);
    shelf.append(section);
    items.forEach((item,i)=>{
      const row = node('li','shelf-item','');
      const button = node('button','record-select','');
      button.type = 'button';
      button.setAttribute('aria-pressed','false');
      button.setAttribute('aria-label','Show '+item.title+' on the record shelf');
      button.style.setProperty('--label-colour',colours[(i+(side==='B'?2:0))%colours.length]);
      const info = node('span','record-info','');
      info.append(node('strong','',item.title));
      if (item.artist || item.note) info.append(node('span','',item.artist || item.note));
      button.append(node('span','track-number',number(i)),node('span','small-vinyl',''),info);
      row.append(button);
      const link = sourceLink(item);
      if (link) row.append(link);
      list.append(row);
      button.onclick = () => {
        choose(button,item,side,i);
        shelf.querySelector('.shelf-front').scrollIntoView({
          block: 'center',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
      };
      if (!selection.childElementCount) choose(button,item,side,i);
    });
  }
  addSide(songs,'A','Favourite songs');
  addSide(playlists,'B','My playlists');
}
