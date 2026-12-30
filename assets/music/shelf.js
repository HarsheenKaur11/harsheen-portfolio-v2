// Link to the catalogue entry without loading audio or third-party players.
function appleTrack(title, artist, id) {
  return { title, artist, url: 'https://music.apple.com/in/song/' + id };
}

const musicShelf = {
  songs: [
    { title: 'Akhar', artist: 'Amrinder Gill', url: 'https://www.youtube.com/watch?v=BneomzOccuk' },
    appleTrack('Qayde Se', 'Arijit Singh & Pritam', 1823912339),
    appleTrack('Tum Se Tum Tak', 'Niyam', 6816387183),
    appleTrack('Subhanallah', 'Pritam, Sreeram & Shilpa Rao', 1070912828),
    appleTrack('Tere Paas Main (Female Version)', 'Deepali Sahay & A.R. Rahman · Main Vaapas Aaunga', 6778782209),
    appleTrack('Sukh Da Saah', 'Amrinder Gill & Jatinder Shah', 1262737671),
    appleTrack('Ranjha', 'Noor Chahal', 1825572382),
    appleTrack('Tuu', 'Harrdy Sandhu', 6830656614),
    appleTrack('Sun Saawariya', 'Accha Insaan, AtharvaMusic & Yaani Karnawat', 1872735891),
    appleTrack('Kaahe Mose', 'Garvit–Priyansh', 1842496539),
    appleTrack('Guzarish', 'Satinder Sartaaj', 6810209440),
    appleTrack('Sajjan Raazi', 'Satinder Sartaaj', 6820968746)
  ],
  retro: [
    appleTrack('Pal Pal Dil Ke Paas', 'Kishore Kumar', 1442249267),
    appleTrack('Chala Jata Hoon', 'Kishore Kumar', 1377305728),
    appleTrack('Neele Neele Ambar Par', 'Kishore Kumar & Kalyanji–Anandji', 1754310695),
    appleTrack('Lag Ja Gale', 'Lata Mangeshkar', 1338741073),
    appleTrack('Dilbar Mere', 'Kishore Kumar & Anette', 1443244221),
    appleTrack('Main Sitaron Ka Tarana', 'Kishore Kumar & Asha Bhosle', 1661288260),
    appleTrack('Zindagi Milke Bitayenge (Happy Version)', 'Kishore Kumar, R.D. Burman, Sapan Chakraborty & Bhupinder Singh', 1741917510)
  ],
  playlists: []
};

function renderMusicShelf(shelf, {songs, retro, playlists}) {
  const colours = ['#ac4632','#32716b','#725a88','#af7028','#98465b','#4e6742'];
  const record = shelf.querySelector('.shelf-record');
  const selection = shelf.querySelector('.shelf-selection');
  const sleeve = shelf.querySelector('.shelf-sleeve');
  const toggle = shelf.querySelector('.vinyl-motion');
  const shortcuts = shelf.querySelector('.shelf-shortcuts');
  const jumpTo = (target, block) => {
    target.focus({preventScroll:true});
    target.scrollIntoView({
      block,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  };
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
    label.tabIndex = -1;
    label.prepend(node('span','side-number','Side '+side));
    const shortcut = node('button','shelf-shortcut',heading+' ↓');
    shortcut.type = 'button';
    shortcut.prepend(node('span','side-number','Side '+side));
    shortcut.onclick = () => jumpTo(label,'start');
    shortcuts.append(shortcut);
    const list = node('ol','shelf-list','');
    section.append(label,list);
    shelf.querySelector('.music-credits').before(section);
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
        jumpTo(shelf.querySelector('.shelf-front'),'center');
      };
      if (!selection.childElementCount) choose(button,item,side,i);
    });
  }
  addSide(songs,'A','Favourite songs');
  addSide(retro,'B','Retro music');
  addSide(playlists,'C','My playlists');
}
