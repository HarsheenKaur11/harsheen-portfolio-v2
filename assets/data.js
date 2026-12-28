
const projects=[{n:'FactShield',type:'AI / ML · Full-stack',desc:'I built FactShield to help readers check a story before sharing it. It analyzes writing patterns, finds related news coverage, and checks images for signs of AI generation.',demo:'https://factshield-harsheen.vercel.app/',screenshot:'assets/factshield.webp',alt:'FactShield news checker with a headline input and tabs for classifying news and finding sources',metric:'85% reported accuracy · 15+ users tested',tags:['Python','Flask','LSTM','ResNet18','NLP','JavaScript','NewsAPI','Google Trends','Scikit-learn']},{n:'StockMinds',type:'Machine learning · Data visualization',desc:'StockMinds lets users track Indian and U.S. stocks, compare price trends, and read company news. A Random Forest model estimates closing prices 5, 10, or 15 trading days ahead.',demo:'https://stockminds.vercel.app/',screenshot:'assets/stockminds.webp',alt:'StockMinds showing a three-month Apple price chart alongside a watchlist of Indian and U.S. stocks',metric:'78% reported directional accuracy · 15+ stocks',tags:['Python','Random Forest','Scikit-learn','Pandas','yFinance','Matplotlib','Flask','HTML/CSS']},
  {n:'AgroSense',id:'agrosense',city:{n:'Crop Failure Risk Analysis',type:'Data analytics · Agriculture',desc:'Exploratory analysis of crop data to identify seasonal failure patterns and regional risks, visualize yield correlations and present recommendations with a five-member team.',metric:'5-member team',tags:['Python','Pandas','NumPy','Matplotlib','Seaborn','Excel']},
   type:'Machine learning · Agriculture',
   desc:'As part of a five-person team in the IBM SkillsBuild internship with CSRBOX, I studied crop failure risks across India, compared four weather classifiers and explored crop yield prediction.',
   metric:'98.25% test accuracy for weather classification',
   tags:['Python','Scikit-learn','Pandas','XGBoost','NumPy','SciPy','Matplotlib','Seaborn','Excel'],
   resources:[['Internship certificate','assets/agrosense/internship-certificate.pdf'],['Project images','assets/agrosense/project-images.pdf']],
   scores:[['Random Forest',98.25],['Decision Tree',97.95],['Naive Bayes',67.88],['KNN',57.92]]}
,{n:'The Eleventh Hour',type:'Web development · Mock e-commerce',desc:'I built a mock storefront for last-minute needs, from printing an assignment to finding a midnight snack. You can browse all four categories as a guest or create an account.',demo:'https://eleventh-hour-lime.vercel.app/',screenshot:'assets/eleventh-hour.webp',alt:'The Eleventh Hour storefront with cards for stationery, printing, midnight snacks, and medical supplies',metric:'Responsive full-stack website',tags:['HTML','CSS','JavaScript','PHP','MySQL']},
 {n:'Mini Games',
  type:'Python · Web development',
  desc:'I turned exercises from my Python course into eight browser games. Try a hand of Blackjack, guess a word in Hangman or challenge the computer to Rock Paper Scissors.',
  demo:'games/index.html',
  demoLabel:'Play mini games',
  screenshot:'assets/mini-games.webp',
  alt:'Mini Games gallery with illustrated cards for Blackjack, Hangman, Rock Paper Scissors and Treasure Map',
  metric:'8 playable games · Original Python notebooks',
  tags:['Python','JavaScript','HTML','CSS','Jupyter Notebook']},
 {n:'BreatheWise AI',
  type:'AI · Air quality',
  desc:'BreatheWise AI compares hourly air quality and weather forecasts so people can choose when to walk, commute or exercise outdoors.',
  demo:'https://breathewise-ai-eta.vercel.app/',
  screenshot:'assets/breathewise-ai.webp',
  alt:'BreatheWise AI dashboard for New Delhi with an air quality gauge, weather readings and an hourly comparison',
  metric:'Hourly air quality and weather forecasts',
  tags:['Next.js','TypeScript','Open-Meteo','Recharts','React','Gemini','Supabase']},
 {n:'Planora AI',
  type:'AI · Event planning',
  desc:'Planora AI turns an event description into an editable plan. Organizers can track spending against a budget, manage vendors and see which tasks are due next.',
  demo:'https://planora-ai-lyart.vercel.app/',
  screenshot:'assets/planora-ai.webp',
  alt:'Planora AI wedding dashboard with the event budget, spending and pending tasks',
  metric:'Budget, vendors and timeline in one workspace',
  tags:['Next.js','TypeScript','Gemini','Prisma','React','Tailwind CSS','Recharts']},
 {n:'SeniorSaathi',
  type:'AI · Accessibility',
  desc:'Older adults can ask SeniorSaathi by voice or text to explain a confusing message, flag possible scams or walk them through a digital task.',
  demo:'https://seniorsaathi-taupe.vercel.app/',
  screenshot:'assets/seniorsaathi.webp',
  alt:'SeniorSaathi home screen with voice and text input, accessibility settings and reminders',
  metric:'English, Hindi and Punjabi',
  tags:['Next.js','React','TypeScript','Gemini','Tailwind CSS','Zod']}
];
const jobs=[{date:'Dec 2025 – Present',name:'Data Operations Analyst',org:'NielsenIQ (NIQ)',items:['Validate retail and consumer datasets using Excel PivotTables, VLOOKUP, structured quality checks and internal data tools.','Perform time-sensitive product coding and attribute classification.','Took ownership of end-to-end deadline management for an entire sector within six months of joining.','Received the NIQ Thumbs Up Award for critical product-coding and MDQC work.']},{date:'Aug – Oct 2025',name:'Digital Marketing Associate · Intern',org:'Salo Orthotics',items:['Managed website content, social media and SEO; created campaign content in Canva.','Tracked performance in Meta Business Suite, contributing to organic growth of 450+ Facebook followers.']},{date:'Jun – Aug 2024',name:'Data Analytics Summer Intern',org:'IBM SkillsBuild · Virtual',items:['Analyzed market trends for client segmentation using Python and Excel.','Built dashboards and presented findings in a five-member team.']}];
const education=[{date:'Oct 2022 – Jun 2025',name:'Bachelor of Computer Applications',org:'Vivekananda Institute of Professional Studies, Delhi',items:['CGPA: 9.48']},{date:'Apr 2021 – Mar 2022',name:'CBSE Senior Secondary · Science (Non-Medical)',org:'Jaspal Kaur Public School, Delhi',items:['86.8%']},{date:'Apr 2019 – Mar 2020',name:'CBSE Secondary Education',org:'Jaspal Kaur Public School, Delhi',items:['93.6%']}];
const skills=[['Data & analytics',['Data validation','EDA','Trend analysis','Segmentation','Statistics','Excel (PivotTables, VLOOKUP)','Power BI','Tableau','Pandas','NumPy','Matplotlib','Seaborn']],['AI & machine learning',['Scikit-learn','Random Forest','LSTM','ResNet18','NLP','Computer vision']],['Software development',['Python','JavaScript','Java','SQL','PHP','Flask','HTML','CSS','MySQL','Responsive design','API integration']],['Tools & professional skills',['Git','VS Code','Google Colab','WordPress','cPanel','Google Analytics','Meta Business Suite','Canva','PowerPoint','Communication','Project management','Teamwork','Problem solving','Analytical thinking','Attention to detail']]];
const certs=[['Human-Computer Interaction','NPTEL · IIIT Delhi','Top 1%'],['Joy of Computing with Python','NPTEL · IIT Madras','Top 5%'],['Privacy & Security in Online Media','NPTEL · IIIT Hyderabad','Elite + Silver'],['Computer Vision and Image Processing','NPTEL · IIT Guwahati','Elite'],['Gen AI Exchange Program','Google Cloud',''],['AI Bootcamp (Machine Learning)','IBM SkillsBuild',''],['Natural Language Processing','NPTEL · IIT Kharagpur',''],['Ethical Hacking','NPTEL · IIT Kharagpur',''],['Google Analytics','Google','']];
// Each silhouette and plaque [centre x, centre y, width, height] shares the 1536 × 1024 map viewBox.
const buildings = [
  {id:'projects',title:'Project Innovation Lab',detail:projects.length+' project case studies',image:'project-innovation-lab',
   plate:[514,310,144,52], points:'317,292 317,220 339,219 339,166 353,163 353,141 400,134 400,123 589,94 626,121 718,132 718,240 670,269 612,307 587,330 440,319 370,285'},
  {id:'experience',title:'Career Tower',detail:'Work experience',image:'career-tower',
   plate:[1070,319,154,47], points:'945,305 945,52 991,49 991,22 1053,14 1123,20 1123,72 1189,78 1189,123 1253,130 1253,181 1290,183 1290,298 1160,341 990,340'},
  {id:'education',title:'University Campus',detail:'Education and academic results',image:'university-campus',
   plate:[260,545,144,54], points:'75,524 68,379 104,358 104,339 141,304 159,305 157,236 172,230 178,205 204,159 235,203 255,236 251,306 372,285 439,315 435,353 505,364 535,385 529,464 461,479 391,464 328,511 187,549'},
  {id:'achievements',title:'Hall of Fame',detail:'Awards and certifications',image:'hall-of-fame',
   plate:[778,552,173,47], points:'564,471 564,347 608,326 608,302 651,285 679,254 735,228 755,217 755,208 798,208 798,220 867,250 903,281 945,305 945,326 988,347 988,473 863,503 844,530 703,530 694,500'},
  {id:'skills',title:'Skills Studio',detail:'Technical and professional skills',image:'skills-studio',
   plate:[1228,533,158,45], points:'1082,486 1082,372 1272,305 1286,327 1334,316 1353,344 1400,329 1419,356 1462,347 1492,386 1492,511 1360,556 1300,539 1150,507'},
  {id:'home',title:'My Home',detail:'Six rooms of personal interests',image:'my-home-six-rooms',
   plate:[591,817,152,52], points:'320,749 320,603 309,594 334,572 334,515 373,515 373,544 458,503 497,508 527,546 597,548 634,588 620,593 620,652 660,668 654,770 576,793 426,787'},
  {id:'contact',title:'Contact Café',detail:'Contact and general resume',image:'contact-cafe',
   plate:[1032,808,178,52], points:'989,628 1011,596 1012,565 1094,530 1150,538 1170,555 1286,573 1291,738 1198,781 1135,778 980,816 881,793 881,745 1004,707 1004,640'}
];

// Window rectangles [x, y, width, height] on the 1199 × 1312 cutaway.
// The crop stays 3:2. 'overlap' sets how far the panel can rise over each scene.
const rooms = [
  {
    label:'01 / Bookshelf', title:'Reading',
    description:'Making room for new ideas and different perspectives.',
    rect:[280,267,382,218], art:'01-reading', overlap:11,
    note:'A book lets me spend time with someone else’s way of thinking. Sometimes a single sentence changes how I look at an everyday situation.'
  },
  {
    label:'02 / Writing desk', title:'Creative writing',
    description:'A place for imagination, expression and storytelling.',
    rect:[686,267,359,218], art:'02-creative-writing', overlap:15,
    note:'A small observation can become a scene, a character or a question. I like exploring how a story changes when someone else gets to tell it.'
  },
  {
    label:'03 / Record player', title:'Music',
    description:'A soundtrack for everyday life.',
    rect:[280,510,382,210], art:'03-music', overlap:12,
    note:'Music can change the pace of a moment. It can bring energy to a familiar routine or leave a little space to pause and think.'
  },
  {
    label:'04 / Travel wall', title:'Travelling',
    description:'Exploring places and collecting new perspectives.',
    rect:[686,510,359,210], art:'04-travelling', overlap:10,
    note:'What catches my attention in a new place is often an everyday detail, like the shape of a doorway or the sounds of a street waking up.'
  },
  {
    label:'05 / Studio', title:'Design',
    description:'Finding beauty in thoughtful, useful experiences.',
    rect:[280,744,382,211], art:'05-design', overlap:14,
    note:'Where does the eye go first? I use spacing, colour and labels to make a busy dashboard easier to read.',
    links:projects.filter(p=>p.demo && ['BreatheWise AI','Planora AI'].includes(p.n)).map(p=>({name:p.n,url:p.demo}))
  },
  {
    label:'06 / Learning corner', title:'Learning',
    description:'Staying curious and discovering something new.',
    rect:[686,744,359,211], art:'06-learning', overlap:12,
    note:'I test new ideas in small projects. My Python notebooks show how loops reveal letters in Hangman and functions score a hand of Blackjack.',
    links:[{name:'Python notebooks',url:'https://github.com/HarsheenKaur11/100-projects-course'}]
  }
];
