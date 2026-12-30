const $=id=>document.getElementById(id);
const store={get(k,d){try{return localStorage.getItem(k)||d}catch{return d}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const chips=a=>`<div class="chips">${a.map(x=>`<span class="chip">${x}</span>`).join('')}</div>`;
const projectDetails=[
 {key:'ai',color:'violet',label:'01 / Trust & safety',headline:'Can we make digital information easier to trust?',challenge:'Fake news and synthetic media make it harder to evaluate the credibility of online content.',approach:'Combined LSTM text classification and ResNet18 deepfake detection in a Flask interface. Integrated NewsAPI and Google Trends for contextual credibility checks.',result:'85% reported accuracy and testing with 15+ users. The resume does not specify the evaluation dataset or protocol.',flow:['Text / image input','LSTM / ResNet18','Credibility signals','Feedback']},
 {key:'ai data',color:'blue',label:'02 / Financial analytics',headline:'From market data to a visual decision aid.',challenge:'Historical stock data is difficult to interpret without useful visualizations and a structured prediction workflow.',approach:'Built a Random Forest model using historical market data, connected yFinance data, and presented market trends and predictions through Flask and Matplotlib.',result:'78% reported directional accuracy and a dashboard covering 15+ NIFTY stocks. This is a project result, not investment advice or a live performance guarantee.',flow:['Market data','Feature processing','Random Forest','Dashboard']},
 {key:'ai data',color:'green',label:'03 / Crop failure risk analysis',
  city:{key:'data',color:'green',label:'03 / Agriculture analytics',headline:'Finding risk patterns in agricultural data.',challenge:'Crop failure risks can vary by season and region. Understanding patterns requires careful exploratory analysis.',approach:'Used Pandas and NumPy to analyze crop datasets, and Matplotlib and Seaborn to visualize seasonal patterns, risk factors and yield correlations.',result:'Presented data-backed insights and recommendations to faculty mentors in a five-member team.',flow:['Crop datasets','Exploratory analysis','Risk patterns','Recommendations'],fig:'<div class="mock-bar"><span>FIELD NOTES</span><span>Risk analysis</span></div><div class="field-mock"><div class="field-grid">'+Array.from({length:24},(_,i)=>`<i data-shade="${[.25,.45,.72,.95][(i*7+i%5)%4]}"></i>`).join('')+'</div><div class="field-bars"><span>Seasonal patterns</span><i></i><i></i><i></i><i></i></div></div><div class="metric-float"><b>05</b><small>team members</small></div>'},
  headline:'What can weather and yield data tell us about crop failure risk?',
  challenge:'During my six-week IBM SkillsBuild internship with CSRBOX in 2024, our five-person team explored how crop yields varied by region and season. We also investigated which weather measurements best distinguished conditions across India.',
  approach:'I examined correlations between crop production, cultivated area and yield. I then cleaned the weather observations and compared four classifiers on the same test set. I used a confusion matrix to check which conditions the Random Forest model mixed up.',
  result:'Random Forest scored 98.25%, just 0.30 percentage points ahead of Decision Tree. Cloud cover and visibility ranked highest in the model’s feature importance scores. The test measured how well the model classified observed conditions. We presented our findings to faculty mentors. Predicting future crop failures would require a separate evaluation.',
  extension:'In a separate experiment, I compared five regression models using mean squared error and R². I used Gradient Boosting and SciPy to explore how changing fertilizer and pesticide inputs affected estimated yield for a given crop, temperature and rainfall. These estimates would need field validation before anyone could use them to guide farm decisions.',
  flow:['Weather observations','Data preparation','Four classifiers','Test accuracy']},
 {key:'web',color:'peach',label:'04 / Web development',headline:'Building a complete shopping experience.',challenge:'Create a responsive mock storefront with product discovery, account registration and feedback.',approach:'Developed the front end in HTML, CSS and JavaScript; implemented PHP and MySQL for server-side logic, form validation and data storage.',result:'A responsive full-stack mock e-commerce website with product browsing, registration and feedback pages.',flow:['Browse products','Registration','PHP validation','MySQL storage']},
 {key:'web',
  color:'violet',
  label:'05 / Mini games',
  headline:'How do you turn a Python exercise into a game?',
  challenge:'My first versions used Python notebook prompts. I wanted people to play on a phone or laptop, see the result of each move and start a new round without running any code.',
  approach:'I built the games using the Python skills I learned in my course. In Hangman, I used loops and lists to reveal every matching letter. In Blackjack, I wrote functions to score each hand and decide when an ace should count as one. I adapted those rules to JavaScript and added HTML controls and CSS animations for the browser.',
  result:'Players can choose from eight games, play without installing Python and open the original notebook for each game to see where its logic began.',
  flow:['Python notebooks','Game rules','Browser controls','Animated feedback']},
 {key:'ai data',
  color:'green',
  label:'06 / Air quality',
  headline:'When is a better time to go for a walk?',
  challenge:'A single air quality reading tells you little about how conditions might change between a morning walk and an evening commute.',
  approach:'I paired hourly PM2.5 and PM10 forecasts with local weather and plotted them together. People can compare time slots for an activity and build a schedule around their routine.',
  result:'The dashboard shows how forecast conditions vary through the day and lets families turn a preferred time slot into a shared plan.',
  flow:['Select a city','Check forecasts','Compare hours','Plan activities']},
 {key:'ai web',
  color:'violet',
  label:'07 / Event planning',
  headline:'From an event idea to a working budget.',
  challenge:'When quotes, deadlines and payments live in different places, it is easy to miss what a new booking does to the budget.',
  approach:'I used Gemini to draft an editable plan from a short event brief. The dashboard brings vendor details, expenses and upcoming tasks together on one timeline.',
  result:'Organizers can compare planned and actual spending as bookings change, then check the next deadline without leaving the event workspace.',
  flow:['Describe event','Edit plan','Add expenses','Track tasks']},
 {key:'ai web',
  color:'peach',
  label:'08 / Accessibility',
  headline:'What does this message mean, and what can I do next?',
  challenge:'Small print, unfamiliar terms and urgent requests can make it difficult for older adults to decide how to respond to a message.',
  approach:'I combined voice and text input with adjustable text size and support for English, Hindi and Punjabi. The assistant explains notices in plain language and breaks common tasks into steps.',
  result:'People can review warning signs in a suspicious message, practice a task or set a reminder in their preferred language.',
  flow:['Choose language','Speak or type','Read explanation','Follow steps']}
];
function demoLink(p) {
  return p.demo ? `<a class="demo-link" href="${p.demo}" target="_blank" rel="noopener" aria-label="${p.demoLabel || `Try ${p.n} live`} (opens in a new tab)">${p.demoLabel || 'Try live demo'} ↗</a>` : '';
}
function projectImage(p) {
  return `<img class="project-shot" src="${p.screenshot}" alt="${p.alt}" width="1920" height="963" loading="lazy">`;
}
// Page 24 of the IBM SkillsBuild and CSRBOX internship report.
function weatherChart(scores) {
  return `<span class="weather-chart">
    <span class="weather-label">India · Weather observations</span>
    <strong>Weather classification accuracy</strong>
    ${scores.map(([name,score])=>`<span class="weather-row">
      <span>${name}</span><b>${score.toFixed(2)}%</b>
      <span class="weather-track"><span data-score="${score}"></span></span>
    </span>`).join('')}
    <small>0–100% scale · Random split of 80% training and 20% test data</small>
  </span>`;
}

function projectResources(p) {
  if (!p.resources) return '';
  return `<div class="project-resources">${p.resources.map(([label,url]) =>
    `<a href="${url}" target="_blank" rel="noopener" aria-label="${label} (PDF, opens in a new tab)">${label} <span>PDF ↗</span></a>`
  ).join('')}</div>`;
}
// Both views use the same project order. Keep the original crop analysis presentation in the city.
function projectAt(i, inCity) {
  const p=projects[i], d=projectDetails[i];
  return inCity && p.city ? [p.city,d.city] : [p,d];
}
function projectGallery(inCity=false){
  return `<div class="filter-bar" aria-label="Filter projects">${[['all','All projects'],['ai','AI / ML'],['data','Data analytics'],['web','Web development']].map(([k,t])=>`<button data-project-filter="${k}" aria-pressed="${k==='all'}">${t}</button>`).join('')}<span class="filter-count" aria-live="polite">${projects.length} projects</span></div><div class="project-grid">${projects.map((_,i)=>{const [p,d]=projectAt(i,inCity);return `<article ${p.id ? `id="${p.id}" ` : ''}class="project-card${p.scores ? ' chart-project' : ''}" data-category="${d.key}"><button class="${p.screenshot || p.scores ? 'project-preview' : 'project-art '+d.color}" data-project="${i}" aria-label="Read ${p.n} case study">${p.scores ? weatherChart(p.scores) : p.screenshot ? projectImage(p) : `<span class="mock-tag">ILLUSTRATIVE UI CONCEPT</span>${d.fig}`}</button><div class="project-info"><div class="eyebrow">${d.label}</div><h3>${p.n}</h3><p>${p.demo || p.scores ? p.desc : d.headline}</p><div class="project-metric">${p.metric}</div>${chips(p.tags.slice(0,4))}${projectResources(p)}<div class="project-links">${demoLink(p)}<button class="case-link" data-project="${i}">Explore case study <span>↗</span></button></div></div></article>`}).join('')}</div>`;}
function projectCase(i){const [p,d]=projectAt(i,mode==='city');return `<div class="case-hero ${d.color}"><div class="eyebrow">${d.label}</div><h3>${d.headline}</h3><div class="case-metric">${p.metric}</div></div><div class="case-content">${projectResources(p)}${p.demo ? `<div class="demo-summary"><p>${p.desc}</p>${demoLink(p)}</div>` : ''}${p.screenshot ? projectImage(p) : ''}<h3>Challenge</h3><p>${d.challenge}</p><h3>Approach</h3><p>${d.approach}</p><div class="flow-steps">${d.flow.map((s,i)=>`<div><small>0${i+1}</small>${s}</div>`).join('')}</div>${p.scores ? weatherChart(p.scores) : ''}<h3>Outcome</h3><p>${d.result}</p>${d.extension ? `<h3>Crop yield experiment</h3><p>${d.extension}</p>` : ''}<h3>Technology stack</h3>${chips(p.tags)}${p.demo || p.scores ? '' : '<p class="small muted">Case study based on the supplied resumes. No repository, original screenshot or deployed demo was provided.</p>'}</div>`}
const skillNotes={PowerPoint:'Presentation and communication tool included in the data analyst resume.', 'Power BI':'Business intelligence and dashboarding tool listed in the resumes.',Tableau:'Visual analytics and dashboarding tool listed in the resumes.', 'Data validation':'Retail and consumer data quality checks at NielsenIQ.', Excel:'PivotTables, VLOOKUP and structured quality checks in retail and consumer data.',Python:'Data analysis, machine learning and Flask application development.',HTML:'Structure for responsive web applications.',CSS:'Styling and responsive layouts for web interfaces.',JavaScript:'Interactive web interfaces and client-side behavior.',Flask:'Back-end web applications serving models and data dashboards.',Pandas:'Data preparation, exploratory analysis and processing.',NumPy:'Numerical processing for analytical workflows.','Scikit-learn':'Random Forest and applied machine learning.',MySQL:'Relational storage and PHP-backed form workflows.',LSTM:'Sequence-based text classification in FactShield.',ResNet18:'Image-based deepfake detection in FactShield.','Random Forest':'Stock-direction prediction in StockMinds.','Data validation':'Product coding and retail data quality checks at NielsenIQ.'};
const skillIcons={
 'Excel (PivotTables, VLOOKUP)':['#107c41','<rect x="10" y="5" width="19" height="23" rx="2" fill="#21a366"/><path d="M15 10h11m-11 5h11m-11 5h11m-6-10v15" stroke="#fff" opacity=".7"/><rect x="2" y="9" width="17" height="17" rx="2" fill="#107c41"/><path d="m7 13 7 9m0-9-7 9" stroke="white" stroke-width="2.5"/>'],
 'HTML':['#e34f26','<path d="M5 3h22l-2 24-9 3-9-3z" fill="#e44d26"/><path d="M16 5h9l-2 20-7 3z" fill="#f16529"/><path d="M10 9h13l-.4 3H13l.4 4h9l-1 8-5.4 2-5-2-.4-4h3l.2 2 2.2.7 2.6-.8.3-3H10.7z" fill="white"/>'],
 'CSS':['#1572b6','<path d="M5 3h22l-2 24-9 3-9-3z" fill="#1572b6"/><path d="M16 5h9l-2 20-7 3z" fill="#33a9dc"/><path d="M10 9h13l-1 4-8 3h7l-1 8-4 2-5-2-.4-4h3l.2 2 2.2.7 2-.8.4-3H11l-.4-3 8-4H10z" fill="white"/>'],
 'JavaScript':['#f7df1e','<rect x="2" y="2" width="28" height="28" rx="3" fill="#f7df1e"/><text x="28" y="25" font-size="16" text-anchor="end" font-family="Arial" font-weight="bold" fill="#282828">JS</text>'],
 'Python':['#3776ab','<path d="M16 2q-10 0-10 7v4h12v2H5q-4 0-4 7t7 7h4v-8q0-5 5-5h9V9q0-7-10-7z" fill="#3776ab"/><path d="M16 30q10 0 10-7v-4H14v-2h13q4 0 4-7t-7-7h-4v8q0 5-5 5H6v7q0 7 10 7z" fill="#ffd343" transform="rotate(180 16 16) translate(0 -1)" opacity="0"/><path d="M16 30q10 0 10-7v-4H14v-2h13q4 0 4-7V9h-4v5q0 4-5 4h-9q-5 0-5 5 0 7 8 7z" fill="#ffd343"/><circle cx="12" cy="7" r="1.5" fill="white"/><circle cx="20" cy="25" r="1.5" fill="#63582d"/>'],
 'Java':['#b07219','<path d="M7 19h17v3q0 6-8 6t-9-6zM24 20h3q4 4-3 5" fill="none" stroke="#5382a1" stroke-width="2"/><path d="M12 17q-5-4 3-9t1-7M18 17q-4-4 3-8" fill="none" stroke="#e76f00" stroke-width="2"/>'],
 'PHP':['#777bb4','<ellipse cx="16" cy="16" rx="15" ry="10" fill="#777bb4"/><text x="16" y="20" text-anchor="middle" font-size="11" font-style="italic" font-weight="bold" fill="white">php</text>'],
 'Power BI':['#e5aa09','<rect x="4" y="16" width="7" height="13" rx="2" fill="#f8d44a"/><rect x="12" y="10" width="7" height="19" rx="2" fill="#f5ba22"/><rect x="20" y="3" width="7" height="26" rx="2" fill="#e5aa09"/>'],
 'Tableau':['#e97627','<g stroke-width="2.5" stroke-linecap="round"><path d="M16 8v16M8 16h16" stroke="#e97627"/><path d="M5 3v8M1 7h8M27 3v8M23 7h8M5 21v8M1 25h8M27 21v8M23 25h8" stroke="#386a95"/><path d="M16 1v4M14 3h4M16 27v4M14 29h4" stroke="#d6a749"/></g>'],
 'Git':['#f05032','<rect x="5" y="5" width="22" height="22" rx="3" transform="rotate(45 16 16)" fill="#f05032"/><path d="m10 9 12 12M15 14v9" stroke="white" stroke-width="2"/><g fill="white"><circle cx="10" cy="9" r="2.5"/><circle cx="22" cy="21" r="2.5"/><circle cx="15" cy="23" r="2.5"/></g>'],
 'VS Code':['#007acc','<path d="M23 2 11 13 5 8 1 12l7 5-7 5 4 4 6-5 12 10 8-4V6zM23 10v12l-8-6z" fill="#007acc"/>'],
 'Pandas':['#150458','<g fill="#150458"><rect x="4" y="4" width="5" height="19"/><rect x="12" y="10" width="5" height="19"/><rect x="20" y="2" width="5" height="19"/></g><path d="M4 27h5M12 5h5M20 25h5" stroke="#e70488" stroke-width="3"/>'],
 'NumPy':['#4d77a9','<path d="m16 2 14 7v15l-14 7L2 24V9z" fill="#4d77a9"/><path d="m16 2 14 7-14 7L2 9z" fill="#68b0cf"/><path d="M16 16v15M2 9l14 7 14-7" stroke="white" opacity=".5"/><text x="9" y="24" fill="white" font-size="10" font-weight="bold">N</text>'],
 'Scikit-learn':['#f89939','<ellipse cx="12" cy="18" rx="11" ry="8" fill="#3499cd"/><ellipse cx="21" cy="11" rx="10" ry="8" fill="#f89939"/><text x="17" y="17" text-anchor="middle" font-size="8" font-weight="bold" fill="white">sk</text>'],
 'Flask':['#262626','<path d="M12 3h8m-6 0v11L5 27q-1 2 3 2h16q4 0 3-2l-9-13V3M10 21h12" stroke="#262626" stroke-width="2" fill="none"/>'],
 'MySQL':['#00758f','<path d="M3 18q9-13 17-7 3 3 3 6l6 4-8-1-6 4 2-5q-8 2-14-1z" fill="#00758f"/><circle cx="20" cy="14" r="1" fill="white"/>'],
 'Google Colab':['#f9ab00','<g fill="none" stroke-width="5"><path d="M13 9a8 8 0 1 0 0 14" stroke="#f9ab00"/><path d="M19 9a8 8 0 1 1 0 14" stroke="#e8710a"/><path d="m11 21 10-10" stroke="#f9ab00"/></g>'],
 'Google Analytics':['#e37400','<rect x="23" y="2" width="7" height="28" rx="3.5" fill="#e37400"/><rect x="13" y="11" width="7" height="19" rx="3.5" fill="#f9ab00"/><circle cx="5" cy="26" r="4" fill="#f9ab00"/>'],
 'WordPress':['#21759b','<circle cx="16" cy="16" r="14" fill="#21759b"/><circle cx="16" cy="16" r="12" fill="none" stroke="white"/><text x="16" y="23" text-anchor="middle" font-family="Georgia" font-size="20" fill="white">W</text>'],
 'Canva':['#00b8c9','<circle cx="16" cy="16" r="14" fill="#00b8c9"/><text x="16" y="22" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="20" fill="white">C</text>'],
 'Meta Business Suite':['#0866ff','<path d="M3 22Q2 6 9 7t9 13q5 10 10 3T27 9q-6-7-11 8t-9 8q-5 0-4-3z" fill="none" stroke="#0866ff" stroke-width="3" stroke-linecap="round"/>'],
 'cPanel':['#ff6c2c','<rect x="2" y="5" width="28" height="22" rx="5" fill="#ff6c2c"/><text x="16" y="21" text-anchor="middle" font-size="13" font-style="italic" font-weight="bold" fill="white">cP</text>'],
 'Matplotlib':['#11557c','<circle cx="16" cy="16" r="12" fill="none" stroke="#b0c8d3"/><path d="M4 16h24M16 4v24" stroke="#b0c8d3"/><path d="M5 21Q12 2 16 16T27 11" stroke="#11557c" fill="none" stroke-width="2.5"/>'],
 'Seaborn':['#3779a6','<path d="M2 23q8-22 14-5t14-9M2 17q8-12 14 0t14-1" fill="none" stroke="#3779a6" stroke-width="2.5"/>']
};
// Concepts use semantic pictograms rather than invented company logos.
const conceptIcons={
 'Data validation':'<path d="M7 3h18v26H7zM11 10l2 2 4-5m-6 12 2 2 4-5M19 11h3m-3 9h3"/>',
 'EDA':'<circle cx="13" cy="13" r="8"/><path d="m19 19 9 9M9 14l3-3 4 4"/>',
 'Trend analysis':'<path d="M3 25V5m0 20h26M6 20l7-7 5 3 10-10m-7 0h7v7"/>',
 'Segmentation':'<circle cx="16" cy="16" r="12"/><path d="M16 4v12h12M16 16l-8 9"/>',
 'Statistics':'<path d="M3 25h26M5 23q7 0 9-14 2-6 4 0 2 14 9 14"/>',
 'Random Forest':'<path d="m9 4-6 10h4l-4 7h12l-4-7h4zM9 21v7M23 7l-5 9h3l-4 7h12l-4-7h3zM23 23v5"/>',
 'LSTM':'<rect x="3" y="8" width="7" height="16" rx="2"/><rect x="13" y="8" width="7" height="16" rx="2"/><rect x="23" y="8" width="7" height="16" rx="2"/><path d="M10 16h3m7 0h3M5 5h22"/>',
 'ResNet18':'<rect x="3" y="5" width="10" height="9" rx="2"/><rect x="19" y="18" width="10" height="9" rx="2"/><path d="M13 10h11v8M8 14v9h11M17 20l2 3-2 3"/>',
 'NLP':'<path d="M4 5h24v17H15l-7 6v-6H4zM9 10h14M9 15h11"/>',
 'Computer vision':'<path d="M2 16q14-20 28 0Q16 36 2 16z"/><circle cx="16" cy="16" r="5"/>',
 'Responsive design':'<rect x="2" y="4" width="25" height="18" rx="2"/><rect x="20" y="12" width="10" height="17" rx="2" fill="#f3eff9"/><path d="M10 27h6"/>',
 'API integration':'<path d="M12 5v9M20 5v9M9 14h14v4q0 7-7 7v4"/>',
 'Communication':'<path d="M3 4h19v15H11l-6 5v-5H3zM25 10h4v16h-6l-4 3v-6"/>',
 'Project management':'<rect x="4" y="4" width="24" height="24" rx="3"/><path d="M9 10h14M9 16h7m-7 6h11"/>',
 'Teamwork':'<circle cx="16" cy="9" r="4"/><circle cx="6" cy="13" r="3"/><circle cx="26" cy="13" r="3"/><path d="M9 27v-4q7-10 14 0v4M2 24v-3q2-5 6-3m22 6v-3q-2-5-6-3"/>',
 'Problem solving':'<path d="M10 22v-3q-5-4-5-9a11 11 0 0 1 22 0q0 5-5 9v3zM11 26h10m-8 4h6"/>',
 'Analytical thinking':'<circle cx="16" cy="16" r="12"/><path d="M16 4v6m12 6h-6M16 28v-6M4 16h6m4-2 4 4 4-8"/>',
 'Attention to detail':'<circle cx="13" cy="13" r="8"/><path d="m19 19 9 9M10 13l2 2 5-6"/>',
};
skillIcons.PowerPoint=['#d24726','<rect x="10" y="3" width="20" height="26" rx="3" fill="#e76c47"/><circle cx="20" cy="14" r="7" fill="#f6b18c"/><path d="M20 7v7h7" fill="#a9361b"/><rect x="2" y="9" width="17" height="17" rx="2" fill="#d24726"/><text x="10.5" y="22" font-size="14" fill="white" font-weight="bold" text-anchor="middle">P</text>'];
const genericIcon=s=>['#67529c',`<g fill="none" stroke="#67529c" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">${conceptIcons[s]||'<ellipse cx="16" cy="7" rx="10" ry="4"/><path d="M6 7v18q10 8 20 0V7M6 16q10 8 20 0"/>'}</g>`];
function skillIcon(s){let [color,shape]=skillIcons[s]||genericIcon(s);return `<span class="skill-mark" data-logo="${color}"><svg viewBox="0 0 32 32" aria-hidden="true">${shape}</svg></span>`}
function skillGallery(){return `<div class="skill-controls"><div class="filter-bar" aria-label="Filter skills"><button data-skill-filter="all" aria-pressed="true">All skills</button>${skills.map(([n],i)=>`<button data-skill-filter="${i}" aria-pressed="false">${['Analytics','AI / ML','Development','Tools & people'][i]}</button>`).join('')}</div><label class="skill-search"><span aria-hidden="true">⌕</span><input type="search" placeholder="Find a skill…" aria-label="Search skills"></label></div><div class="skill-groups">${skills.map(([n,a],i)=>`<section class="skill-group" data-skill-group="${i}"><div class="skill-group-head"><h3>${n}</h3><span>${a.length} skills</span></div><div class="skill-grid">${a.map(s=>`<button class="skill-item" data-skill="${s}" data-search="${s.toLowerCase()}">${skillIcon(s)}<span>${s}</span></button>`).join('')}</div></section>`).join('')}</div><p class="empty-skills" hidden>No matching skills. Try a different search.</p><div class="skill-detail" aria-live="polite"><span>✳</span><p>Select a skill to explore its role in my toolkit.</p></div>`}
function timeline(a){return a.map((j,i)=>`<article class="job"><div class="job-date"><span class="timeline-dot"></span><time>${j.date}</time></div><div class="job-body"><div class="job-org"><span class="org-mark">${j.org.startsWith('Nielsen')?'NIQ':j.org.startsWith('IBM')?'IBM':j.org.startsWith('Salo')?'SO':'ED'}</span><span>${j.org}</span>${i===0&&j.org.startsWith('Nielsen')?'<span class="current">CURRENT</span>':''}</div><h3>${j.name}</h3><ul>${j.items.map(x=>`<li>${x}</li>`).join('')}</ul></div></article>`).join('')}
// Keep the visual values in the DOM without requiring inline styles in the CSP.
function styleGallery(root) {
  root.querySelectorAll('[data-logo]').forEach(el=>el.style.setProperty('--logo',el.dataset.logo));
  root.querySelectorAll('[data-shade]').forEach(el=>el.style.setProperty('--shade',el.dataset.shade));
  root.querySelectorAll('[data-score]').forEach(el=>el.style.width=Number(el.dataset.score)+'%');
}
$('projects-content').innerHTML=projectGallery();$('skills-content').innerHTML=skillGallery();$('experience-content').innerHTML=timeline(jobs);$('education-content').innerHTML=timeline(education);
styleGallery(document);
$('achievements-content').innerHTML=`<div class="recognition-grid"><article class="award-feature"><span class="award-icon">✷</span><div class="eyebrow">Professional recognition</div><h3>NIQ Thumbs Up Award</h3><p>Recognized for critical product-coding and MDQC activities, productivity and quality.</p></article><article class="award-feature secondary"><span class="award-icon">✦</span><div class="eyebrow">Academic distinction</div><h3>Top 1% · Top 5%</h3><p>NPTEL Human-Computer Interaction and Joy of Computing with Python, respectively.</p></article></div><h3 class="cert-title">Learning milestones <span>09 certificates</span></h3><div class="cert-grid">${certs.map(([n,o,m])=>`<article class="cert"><span class="cert-mark">${o.includes('Google')?'G':o.includes('IBM')?'IBM':'✧'}</span><div><strong>${n}</strong><p>${o}</p>${m?`<span class="distinction">${m}</span>`:''}</div></article>`).join('')}</div>`;
const names={about:'About Harsheen',resumes:'General resume',themes:'Make it your own',...Object.fromEntries(buildings.map(b=>[b.id,b.title]))};
const modal=$('modal');let lastFocus,modalContext=null,mode='portfolio';
function renderModal(title,html,footer=''){modal.classList.toggle('world-modal',mode==='city');modal.querySelector('[data-light]').hidden=mode!=='city';if(!modal.open){lastFocus=document.activeElement;modal.showModal()}$('modal-title').textContent=title;$('modal-body').classList.remove('cards');$('modal-body').innerHTML=html;styleGallery($('modal-body'));$('modal-footer').innerHTML=footer;$('modal-footer').hidden=!footer;modal.scrollTop=0;modal.querySelector('.close').focus()}
function showModal(id){
  const place = mode==='city' && buildings.find(b=>b.id===id);
  const source = $(id+'-content');
  if(!source && !place) return;
  modalContext=id;
  const body = id==='skills' ? skillGallery() : id==='projects' ? projectGallery(!!place) : source?.innerHTML;
  const content=place ? world.detail(place,body) : body;
  const footer=place ? destinationFooter(id) : mode==='city' && id==='resumes'
    ? '<button class="btn" data-open="contact">← Contact Café</button><button class="btn" data-close>Back to neighbourhood</button>' : '';
  renderModal(names[id]||id,content,footer);
  if(place && id==='home')world.positionRooms();
  if(id==='skills')resetSkillView($('modal-body'));
  if(id==='projects')resetProjectView($('modal-body'));
}
function destinationFooter(id){
  const next=world.nextStop()||buildings[(buildings.findIndex(b=>b.id===id)+1)%buildings.length];
  return `<button class="btn" data-close>← Back to neighbourhood</button><button class="btn solid" data-destination="${next.id}">Next: ${next.title} →</button>`;
}
function openProject(i){
  const back=mode==='city';
  const [p]=projectAt(i,back);
  modalContext=back?'project-from-city':'project';
  renderModal(p.n,projectCase(i),`<button class="btn" ${back?'data-open="projects"':'data-close'}>← All projects</button><button class="btn solid" data-project="${(i+1)%projects.length}">Next project →</button>`);
}
function setMode(m){mode=m;document.querySelector('.skip').href=m==='city'?'#neighbourhood':'#main';if(m==='city')document.dispatchEvent(new Event('enter-city'));$('professional').classList.toggle('hidden',m==='city');$('city').classList.toggle('active',m==='city');if(modal.open)modal.close();window.scrollTo(0,0);let f=m==='city'?$('city').querySelector('h1'):$('main');f.setAttribute('tabindex','-1');f.focus({preventScroll:true})}
function navigate(m){history.pushState(null,'',m==='city'?'#city':'#portfolio');setMode(m)}
let visited=new Set();try{visited=new Set(JSON.parse(store.get('hk-visited','[]')))}catch{};
function updateTour(){let count=buildings.filter(b=>visited.has(b.id)).length;$('city-count').textContent=`${count} of 7 explored${count===7?' · Tour complete!':''}`;$('city-progress').value=count;document.querySelectorAll('[data-destination]').forEach(b=>{if(b.closest('#city-legend'))b.classList.toggle('visited',visited.has(b.dataset.destination))});document.querySelectorAll('[data-building]').forEach(b=>b.classList.toggle('visited',visited.has(b.dataset.building)));store.set('hk-visited',JSON.stringify([...visited]));document.dispatchEvent(new Event('tour-progress'))}
function openDestination(id){visited.add(id);updateTour();showModal(id)}
let timeOfDay=store.get('hk-city-time','day');let zoom=1;
function setDay(t){timeOfDay=t==='day'?'day':'night';$('city').classList.toggle('day',timeOfDay==='day');document.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.time===timeOfDay)));store.set('hk-city-time',timeOfDay);document.dispatchEvent(new Event('city-light'))}
function setTheme(t){if(!['editorial','sage','midnight'].includes(t))t='editorial';document.documentElement.dataset.theme=t;store.set('hk-theme',t)}
function filterProjects(root,key){
  root.querySelectorAll('[data-project-filter]').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.dataset.projectFilter===key));
  });
  let count = 0;
  root.querySelectorAll('.project-card').forEach(card=>{
    card.hidden = key!=='all' && !card.dataset.category.split(' ').includes(key);
    if(!card.hidden) count++;
  });
  root.querySelector('.filter-count').textContent = count+(count===1?' project':' projects');
}
function resetProjectView(root){filterProjects(root,'all')}
function filterSkills(root){let active=root.querySelector('[data-skill-filter][aria-pressed=true]')?.dataset.skillFilter||'all';let q=root.querySelector('input[type=search]').value.trim().toLowerCase(),total=0;root.querySelectorAll('.skill-group').forEach(g=>{let n=0;g.querySelectorAll('.skill-item').forEach(b=>{let show=(active==='all'||active===g.dataset.skillGroup)&&b.dataset.search.includes(q);b.hidden=!show;if(show)n++});g.hidden=!n;g.querySelector('.skill-group-head span').textContent=n+' skills';total+=n});root.querySelector('.empty-skills').hidden=!!total}
function resetSkillView(root){let detail=root.querySelector('.skill-detail');if(detail)root.append(detail);root.querySelectorAll('[data-skill-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skillFilter==='all')));root.querySelector('input[type=search]').value='';filterSkills(root)}
function skillInfo(root,s){root.querySelectorAll('[data-skill]').forEach(b=>b.classList.toggle('selected',b.dataset.skill===s));let note=skillNotes[s]||skillNotes[s.split(' (')[0]]||`${s} is included in my technical and professional toolkit in the supplied resumes.`;let detail=root.querySelector('.skill-detail');let selected=Array.from(root.querySelectorAll('[data-skill]')).find(b=>b.dataset.skill===s);if(selected)selected.closest('.skill-group').after(detail);detail.innerHTML=`${skillIcon(s)}<div><strong>${s}</strong><p>${note}</p></div>`;styleGallery(detail)}
let toastTimer;function toast(t){let el=$('toast');el.textContent=t;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2500)}
function rootFor(b,id){return b.closest('#modal-body')||$(id+'-content')}
modal.querySelector('.close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});modal.addEventListener('close',()=>{if(lastFocus?.isConnected&&lastFocus.getClientRects().length)lastFocus.focus({preventScroll:true});modalContext=null});
document.addEventListener('click',async e=>{let b=e.target.closest('button,a');if(!b)return;if(b.hasAttribute('data-city')){e.preventDefault();navigate('city')}else if(b.hasAttribute('data-back')){e.preventDefault();navigate('portfolio')}else if(b.dataset.destination){openDestination(b.dataset.destination)}else if(b.dataset.open){e.preventDefault();showModal(b.dataset.open)}else if(b.dataset.project!==undefined){openProject(Number(b.dataset.project))}else if(b.dataset.projectFilter){filterProjects(rootFor(b,'projects'),b.dataset.projectFilter)}else if(b.dataset.skillFilter){let root=rootFor(b,'skills');root.querySelectorAll('[data-skill-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filterSkills(root)}else if(b.dataset.skill){skillInfo(rootFor(b,'skills'),b.dataset.skill)}else if(b.dataset.time){setDay(b.dataset.time)}else if(b.dataset.zoom){world.setZoom(b.dataset.zoom==='reset'?1:zoom+(b.dataset.zoom==='in'?.25:-.25))}else if(b.hasAttribute('data-reset-tour')){visited.clear();updateTour()}else if(b.hasAttribute('data-theme-menu')){showModal('themes')}else if(b.dataset.theme){setTheme(b.dataset.theme);modal.close();toast('Colour theme updated')}else if(b.hasAttribute('data-close')){modal.close()}else if(b.hasAttribute('data-copy-email')){try{await navigator.clipboard.writeText('harsheen1105@gmail.com');toast('Email copied')}catch{window.prompt('Copy email address:','harsheen1105@gmail.com')}}});
document.addEventListener('input',e=>{if(e.target.matches('.skill-search input'))filterSkills(rootFor(e.target,'skills'))});
window.addEventListener('popstate',e=>{
  if(!world.restoreRoomState(e.state)) setMode(['#city','#neighbourhood'].includes(location.hash)?'city':'portfolio');
});
setTheme(store.get('hk-theme','editorial'));setDay(timeOfDay);if(['#city','#neighbourhood'].includes(location.hash))setMode('city');
