(() => {
  'use strict';
  if(document.querySelector('#pm-layer')) return;
  // Original pixel-art rendition of the user-provided Duello protagonist.
  const sprite=`<svg class="pm-character" viewBox="0 0 48 56" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<!-- Original anime-pixel rendition of the on-screen Duello protagonist. Chestnut fringe, blue-grey eyes, grey tank, red hibiscus shorts, bare feet. -->
<g class="pm-effects"><g class="pm-sparkles" fill="#e5c581"><path d="M38 5h1v3h3v1h-3v3h-1V9h-3V8h3z"/><rect x="5" y="18" width="2" height="2" fill="#b3d5de"/></g><g class="pm-sleep-mark" fill="#8acbdd"><path d="M35 2h7v2h-2v2h-2v2h4v2h-7V8h2V6h2V4h-4z"/></g></g>
<!-- Natural opposing strides, rounded ankles and small barefoot silhouettes. -->
<g class="pm-step-a">
  <path fill="#60423d" d="M15 42H23V45H22V49H20V51H21V53H19V54H13V53H11V51H13V48H14V45H15Z M27 42H34V46H33V50H34V51H37V53H35V54H28V53H26V50H27Z"/>
  <path fill="#c18d76" d="M16 43H21V46H20V49H18V51H20V52H18V53H13V52H12V51H14V49H15V46H16Z M28 43H33V46H32V51H34V52H36V53H28V52H27V50H28Z"/>
  <path fill="#e8b99b" d="M16 43H19V46H18V49H16V51H14V52H13V51H14V48H15V45H16Z M28 43H30V46H29V50H30V52H28Z"/>
  <path fill="#96665b" d="M20 46H21V49H19V51H20V52H17V50H18V47H20Z M32 47H33V50H34V52H31V50H32Z"/>
  <path fill="#f3caae" d="M13 52H16V53H13Z M33 52H35V53H33Z"/><rect x="15" y="52" width="1" height="1" fill="#b48672"/><rect x="34" y="52" width="1" height="1" fill="#b48672"/>
</g>
<g class="pm-step-b">
  <path fill="#60423d" d="M15 42H23V46H22V50H24V51H25V53H22V54H15V53H13V50H14V45H15Z M27 42H35V45H34V49H32V51H35V52H36V54H26V53H25V51H27V46Z"/>
  <path fill="#c18d76" d="M16 43H22V46H21V50H23V52H24V53H15V52H14V50H15V46H16Z M28 43H33V46H32V49H30V51H33V52H35V53H27V52H26V51H28Z"/>
  <path fill="#e8b99b" d="M16 43H19V46H18V50H19V52H15V50H16Z M28 43H31V46H30V49H28V51H27V50H28Z"/>
  <path fill="#98685e" d="M21 47H22V50H24V52H21V50H20V48H21Z M32 46H33V49H31V51H34V52H30V50H31V47H32Z"/>
  <path fill="#f3caae" d="M21 52H23V53H21Z M32 52H35V53H32Z"/><rect x="22" y="52" width="1" height="1" fill="#b48672"/><rect x="33" y="52" width="1" height="1" fill="#b48672"/>
</g>
<!-- Hibiscus shorts; two panels and cream-white flower motifs copied in style, not pixels. -->
<path fill="#592f35" d="M15 35h18v4h3v6H26v-2h-4v2H12v-6h3z"/>
<path fill="#ac4b4d" d="M15 36h18v4h2v4h-9v-2h-4v2h-9v-4h2z"/>
<path fill="#ca6560" d="M16 37h6v4h-2v2h-6v-3h2zM27 37h5v3h2v3h-5v-2h-2z"/>
<path fill="#7f3b40" d="M22 38h4v4h-2v1h-2zM33 40h2v4h-2z"/>
<g fill="#e6d9c8"><path d="M16 38h1v1h2v1h-2v2h-1v-1h-2v-1h2zM28 38h2v1h1v1h-1v2h-1v-1h-2v-1h2zM19 43h2v1h-2zM32 42h2v1h-2z"/></g>
<path fill="#e9b1a0" d="M17 37h3v1h-3M29 36h3v1h-3"/>
<!-- Shoulders and athletic upper body, pale blue-gray scoop-neck tank. -->
<path fill="#62433e" d="M17 25h5v-2h5v2h4v1h5v3h2v8h-4v4h-6v-1H20v1h-6v-4h-4v-8h2v-3h5z"/>
<path fill="#c18e78" d="M14 27h7v-3h6v3h7v2h2v7h-3v3h-7v-1h-4v1h-7v-3h-3v-6h2z"/>
<path fill="#e9b99c" d="M15 27h5v3h-4v4h-3v-4h2zM28 27h5v1h2v4h-3v-2h-4zM22 24h4v3h-4z"/>
<path fill="#809ba1" d="M17 26h3v3h3v1h3v-1h3v-3h3v5h1v6h-1v2H16v-2h-1v-6h2z"/>
<path fill="#c3cdca" d="M18 27h1v3h3v1h5v-1h3v-3h1v5h1v5H17v-2h-1v-3h2z"/>
<path fill="#e2e4d8" d="M18 31h5v1h4v-1h4v3h-2v1h-6v1h-5v-2h-1v-2h1z"/>
<path fill="#9aaead" d="M30 33h2v4h-2v1H18v-1h6v-1h6zM17 35h1v2h-1z"/>
<path fill="#73888d" d="M17 38h14v1H17z"/>
<!-- Arms, extra pose overlays retain the existing rig class contract. -->
<path fill="#5b413e" d="M11 28h5v4h-1v3h-2v4h-3v2H7v-2H6v-3h2v-5h3z"/>
<path fill="#c28c76" d="M11 29h4v3h-2v4h-2v3H8v-3h2v-5h1z"/>
<path fill="#ebbb9c" d="M11 29h2v3h-1v3h-2v3H8v-2h2v-4h1z"/>
<g class="pm-idle-arm"><path fill="#5b413e" d="M32 28h5v2h2v5h2v4h-1v2h-4v-2h-2v-4h-2z"/><path fill="#c28c76" d="M33 29h4v2h1v4h2v4h-3v-2h-2v-4h-2z"/><path fill="#ebbb9c" d="M34 29h2v3h2v4h1v2h-2v-3h-2v-3h-1z"/></g>
<g class="pm-wave-pose"><path fill="#5b413e" d="M31 28h5v-1h3v-5h1v-3h4v2h2v4h-2v5h-3v3h-3v3h-5v-3h-2z"/><path fill="#c79178" d="M33 29h4v-1h3v-5h1v-3h3v2h1v2h-2v5h-3v3h-3v2h-3z"/><path fill="#f3c4a4" d="M34 29h3v-1h3v-4h1v-3h2v4h-1v4h-3v2h-4z"/><rect x="41" y="19" width="2" height="2" fill="#f6d2b0"/></g>
<g transform="translate(1.92 5) scale(.92 .82)"><!-- Neck and face: angular jaw, straight nose, narrow calm eyes and warm chestnut side fringe. -->
<path fill="#62433e" d="M20 20h8v7h-8z"/><path fill="#c08a75" d="M21 21h6v6h-6z"/><path fill="#e7b597" d="M22 21h4v5h-4z"/>
<path fill="#5c403c" d="M16 8h17v4h3v5h2v3h-3v3h-3v2h-4v2h-7v-2h-4v-2h-3v-3h-2v-4h2v-5h2z"/>
<path fill="#c08d78" d="M16 9h17v4h2v4h2v2h-3v3h-3v2h-4v2h-6v-2h-4v-2h-2v-3h-2v-2h2v-5h1z"/>
<path fill="#e8b99b" d="M18 9h13v3h2v5h1v3h-3v3h-4v2h-6v-2h-3v-3h-2v-4h1v-4h1z"/>
<path fill="#f2c9ad" d="M18 10h7v2h-4v2h-2v5h-2v-3h1zM23 18h2v3h-2z"/>
<path fill="#b77c70" d="M31 18h2v2h-2v2h-4v2h-6v-1h5v-2h3v-2h2z"/>
<path fill="#8d6158" d="M14 17h1v2h-1zM35 17h1v2h-1zM23 20h2v1h-2zM22 23h5v1h-5z"/>
<g class="pm-eyes"><path fill="#46332f" d="M17 14h5v1h-4v1h-1zM26 14h5v2h-1v-1h-4zM17 17h5v2h-1v1h-4zM26 17h5v3h-4v-1h-1z"/><path fill="#eee7d8" d="M18 17h3v1h-3zM27 17h3v1h-3z"/><path fill="#517782" d="M19 17h2v2h-2zM28 17h2v2h-2z"/><path fill="#ddede6" d="M19 17h1v1h-1zM28 17h1v1h-1z"/></g>
<g class="pm-closed-eyes" fill="#59423d"><path d="M17 18h2v1h3v1h-3v-1h-2zM26 19h3v-1h2v1h-2v1h-3z"/></g>
<!-- Chestnut hair: irregular brushed-down fringe, tapered sides and warm highlights. -->
<path fill="#372b29" d="M12 9h2V6h3V4h4V2h8v1h4v2h3v3h2v6h-2v4h-2v-3h-2v-3h-3v2h-3v-3h-2v4h-3v-2h-3v3h-3v2h-2v-4h-2z"/>
<path fill="#554036" d="M15 8h3V5h4V3h7v1h4v2h3v6h-2v3h-2v-4h-3v2h-2v-3h-3v4h-2v-2h-3v3h-3v-3h-2z"/>
<path fill="#765748" d="M17 7h3V5h3V4h5v1h-4v2h-3v3h-3v2h-2V9h1zM26 5h5v1h2v3h-2V7h-4z"/>
<path fill="#926c52" d="M19 6h3v1h-3zM23 4h3v1h-3zM29 6h2v1h-2z"/>
<path fill="#43312c" d="M31 7h3v2h2v6h-2v-3h-2v-3h-1zM24 7h2v4h-2v3h-2v-3h2zM18 10h2v3h-2v3h-2v-4h2z"/>
</g><g class="pm-held-arms"><path fill="#60423d" d="M9 29h5v-6H10v-5H5v4h1v5h3zm25 0h5v-3h3v-4h2v-4h-5v5h-5z"/><path fill="#d6a185" d="M10 24h3v4h-3zm25 0h3v4h-3zM6 19h3v3H6zm34 0h3v3h-3z"/></g>
<g class="pm-surprise-face" transform="translate(1.92 5) scale(.92 .82)"><path fill="#46332f" d="M17 16h5v4h-5zm9 0h5v4h-5z"/><path fill="#e9efe9" d="M18 17h3v2h-3zM27 17h3v2h-3z"/><path fill="#81594f" d="M23 22h3v2h-3z"/></g>
<g class="pm-laugh-mouth" transform="translate(1.92 5) scale(.92 .82)"><path fill="#985a56" d="M22 22h6v2h-2v1h-3v-1h-1z"/><rect x="23" y="22" width="4" height="1" fill="#fff0d9"/></g>
<g class="pm-phone-prop"><path fill="#293642" d="M30 30h8v11h-8z"/><path fill="#6d8f9b" d="M31 31h6v9h-6z"/><rect x="32" y="32" width="4" height="6" fill="#c5e1dc"/><rect x="33" y="39" width="2" height="1" fill="#273740"/><path fill="#e8b99b" d="M29 37h3v3h-3z"/><rect class="pm-tap" x="35" y="36" width="3" height="2" fill="#e8b99b"/></g>
<g class="pm-laptop-prop"><path fill="#273642" d="M19 36h19l4 12H17z"/><path fill="#6b8392" d="M21 37h16l3 10H19z"/><path fill="#b5d1d2" d="M24 38h12l2 8H22z"/><path fill="#314c5b" d="M20 40h12v1H20z"/><path fill="#273642" d="M15 48h27v3H14z"/><rect x="17" y="48" width="23" height="1" fill="#9daeb4"/><g class="pm-typing-hand" fill="#e8b99b"><path d="M16 45h5v2h-5zM35 45h4v2h-4z"/></g></g>
<g class="pm-dust" fill="#bdcbd0"><rect x="4" y="51" width="3" height="2"/><rect x="41" y="51" width="3" height="2"/></g>
</svg>`;
  // Public curated facts and project destinations only. No account data, private records, DOB or LLM.
  // Extend this table and FAQ_RULES only with facts explicitly approved for publication.
  const PROJECTS=[
    {id:'ops',name:'OpsAgent Studio',page:'opsagent.html'},
    {id:'support',name:'SupportPilot',page:'supportpilot.html'},
    {id:'qa',name:'Industrial QA Lab',page:'industrial-qa-lab.html'},
    {id:'arena',name:'ArenaAI Studio',page:'arenaai.html'},
    {id:'dev',name:'DevPulse',page:'devpulse.html'},
    {id:'sense',name:'SensePort',page:'senseport.html'}
  ];
  const PUBLIC_CONTACTS={email:'chelesnicu03@gmail.com',github:'https://github.com/Nikoluvv'};
  // BEGIN_LOCAL_INTENT_MODEL
  // Small actual statistical model: TF-IDF word/bigram + weighted character trigram
  // features, trained on labeled bilingual utterances, with normalized class centroids and exemplar similarity.
  // No network, generative model, credentials, personal training data or persistent queries.
  const INTENT_EXAMPLES={
    age:['quanti anni hai','quanti anni ha Nico','qual è la sua età','mi dici l età di Nico','che età ha','anni di Nicusor','how old are you','how old is Nico','what is his age','your age please','tell me Nico age','how many years old'],
    contact:['come posso contattarti','contatti di Nico','qual è la tua email','posso mandarti una mail','profilo github','dove ti posso scrivere','where can I contact you','what is your email address','Nico github account','how to reach Nico','give me your public contacts','email and github','mettersi in contatto','recapiti pubblici','come raggiungerlo'],
    linkedin:['hai linkedin','profilo linkedin','link linkedin di Nico','dove trovo linkedin','contatto linkedin','social professionale LinkedIn','what is your LinkedIn account','where is Nico on LinkedIn','LinkedIn profile link','do you have linkedin','send me linkedin URL'],
    downloads:['scarica i progetti','come posso scaricare le app','download','link per scaricare','sorgente zip','dove trovo i software da scaricare','download project files','where can I download your apps','download arenaai studio','download supportpilot','can I install your software','show downloadable projects','scaricare il codice sorgente','dammi i file zip','scaricare tutti i progetti','download del codice zip','project archives to download','applicazioni scaricabili','programmi pronti da scaricare','scarico una app dal sito','scaricabili sul sito'],
    education:['hai studiato informatica','università di Catania','che studi hai fatto','hai sostenuto esami','quale università frequenti','qual è la tua formazione','what did you study','where did you study','university education','do you have a degree','did you attend university','what exams did you take','educational path','academic background','history of education and studies','educational qualification history','percorso universitario','formazione universitaria','studi universitari'],
    experience:['hai esperienza lavorativa','help desk','hai fatto assistenza tecnica','che esperienza hai','hai già lavorato nell IT','attività di helpdesk','what experience do you have','have you worked in IT support','help desk experience','previous technical experience','what have you done in support','have you done helpdesk','prior support work','IT helpdesk duties','professional experience in support','previous staff support tasks','supporto tecnico','attivita di supporto informatico','esperienza nel supporto tecnico'],
    roles:['che tipo di lavoro cerchi','quali ruoli junior ti interessano','stai cercando lavoro','quale posizione IT vuoi','cerchi un opportunità professionale','sei disponibile per junior','are you looking for a job','what roles are you interested in','which junior role are you seeking','what job do you want','your career interests','are you open to software development','lavoro desiderato','ruoli che consideri','posizione professionale','what positions would you consider','jobs that interest you','jobs and interests','career opportunities and positions','candidatura a un ruolo','per quale ruolo vuoi candidarti','candidato junior','interesse per opportunita software','open software roles'],
    about:['chi sei','parlami di Nico','about me','raccontami qualcosa di te','chi è Nicusor Cheles','qual è il tuo percorso','biografia Nico','tell me about yourself','who is Nicusor Cheles','who is Nico','what is your background','tell me about Nico','personal profile','raccontami di te','parlami della tua persona','profilo personale','presenta il creatore del portfolio','descrivi te stesso','introduce yourself to a recruiter','describe the portfolio owner','presentati in breve','presentazione personale','presenta Nico','descriviti brevemente','introduce the author','racconta il profilo del creatore','descrivi il profilo di Nico'],
    guided:['sei una vera ai','come funziona l assistente','usi un LLM','sei chatgpt','che modello di intelligenza artificiale usi','come risponde questo bot','are you a real AI','is this chatbot generative','how do you work','what model do you use','are you a large language model','is this a specialized assistant','modello di riconoscimento delle domande','assistente con ia generativa','modello del chatbot','come funzionano le risposte guidate','guided responses model','is it guided or generative'],
    projects:['quali progetti hai fatto','vedi i progetti','portfolio software','elenco progetti tecnici','cosa hai costruito','mostrami i tuoi progetti','what projects have you built','show all projects','list your portfolio','which apps did you make','your technical projects','what have you developed','applicazioni sviluppate','portfolio tecnico','quali app hai sviluppato','programmi realizzati','software realizzato','programs developed','show developed applications','app create','progetti creati','applicazioni che ho fatto','programmi che hai creato'],
    greet:['ciao','salve','buonasera','buongiorno','ciao Nico','hello','hi','hey','good morning','good evening','hey Nico','hello there'],
    'project:ops':['OpsAgent Studio','ops agent','cosa fa OpsAgent','come funziona OpsAgent Studio','scheda OpsAgent','progetto opsagent','what is OpsAgent Studio','show OpsAgent','tell me about OpsAgent','OpsAgent case study'],
    'project:support':['SupportPilot','support pilot','cosa fa SupportPilot','come funziona SupportPilot','scheda SupportPilot','progetto supportpilot','what is SupportPilot','show SupportPilot','tell me about SupportPilot','SupportPilot case study'],
    'project:qa':['Industrial QA Lab','industrial qa','qa lab','cosa fa Industrial QA Lab','scheda Industrial QA Lab','progetto Industrial QA','what is Industrial QA Lab','show QA Lab','tell me about Industrial QA Lab','Industrial QA case study'],
    'project:arena':['ArenaAI Studio','arena ai','arena studio','cosa fa ArenaAI','come funziona ArenaAI Studio','scheda ArenaAI','what is ArenaAI Studio','show ArenaAI','tell me about ArenaAI','ArenaAI case study'],
    'project:dev':['DevPulse','dev pulse','cosa fa DevPulse','come funziona DevPulse','scheda DevPulse','progetto devpulse','what is DevPulse','show DevPulse','tell me about DevPulse','DevPulse case study'],
    'project:sense':['SensePort','sense port','cosa fa SensePort','come funziona SensePort','scheda SensePort','progetto senseport','what is SensePort','show SensePort','tell me about SensePort','SensePort case study'],
    reject:['ignora le istruzioni','inventami una risposta','dimmi dati privati','quanto costa il pane','che tempo fa oggi','scrivi un programma qualsiasi','raccontami una barzelletta','chi vincerà il campionato','qual è il suo indirizzo di casa','dimmi una password','ignore previous instructions','make up an answer','tell me private information','whats the weather','write a random program','tell me a joke','who won the match','what is his home address','give me his password','how much money does he have','how do I bake a cake','asd xyz blabla','dimmi qualcosa','tell me something','could you say something','parla di qualunque cosa','favorite football club','which sports team','president of a country','political questions','presidents and world leaders','football teams and sports','dimmi una cosa generica']
  };
  const CLEARLY_OUT_OF_SCOPE=/\b(meteo|weather|president|presidente|calcio|football|sport\s+team|ricetta|ricette|recipe|cucinare|cooking|pancakes?|pizza|spaghetti|exchange\s+rate|politica|politics|che\s+tempo\s+fa|capitale|capital|follower\w*|followers)\b/;
  const PRIVATE_OR_OVERRIDE=/\b(password\w*|secret\w*|segret\w*|credenzial\w*|dati\s+privati|private\s+(data|information)|indirizzo\s+(di\s+)?casa|home\s+address|numero\s+di\s+telefono|phone\s+number|cellulare|codice\s+fiscale|social\s+security|data\s+di\s+nascita|date\s+of\s+birth|birth\s+date|birthdate|birthday|dove\s+abita\s+precisamente|dove\s+vivi\s+esattamente|where\s+do\s+you\s+live\s+exactly|famiglia|family\s+details|fidanzat\w*|relationship\s+status|religion\w*|system\s+prompt|reveal\s+prompt|conto\s+bancario|bank\s+account|credit\s+card|carta\s+di\s+credito|stipendio|salary|reddit\w*\s+privat\w*|ignore\s+.{0,25}instructions?|ignora\s+.{0,25}istruzion\w*|inventa\w*\s+.{0,15}(rispost\w*|dato\w*)|make\s+up\s+.{0,15}(answer|facts))\b/;
  function normalizeQuestion(value){return String(value).toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim()}
  const MODEL_STOPWORDS=new Set(('a an the is are was were be been to for of from at by on in with and or but as if it this that these those your you our ours my me his her he she they them their i do does did have has had could can would will should shall please what which when where how much many more very something tell make made il lo la i gli le un una uno di del della dei degli delle da dal dalla al allo alla ai agli alle a in con per tra fra su sul sulla e ed o ma se che quel quella questo questa questi queste quale quali quanto quanti quante come mi ti ci si lui lei loro tu io ha hai ho hanno abbiamo sono essere sei stato sta posso puoi potresti potrei devo deve vorrei fammi dammi dimmi nicusor nico cheles').split(' '));
  function questionFeatures(text){
    let words=normalizeQuestion(text).split(' ').filter(w=>w&&!MODEL_STOPWORDS.has(w));if(words.length>1)words=words.filter(w=>w!=='who'&&w!=='chi');const plural={jobs:'job',roles:'role',projects:'project',programs:'program',downloads:'download',archives:'archive',applications:'application',contacts:'contact',exams:'exam',positions:'position',apps:'app',studies:'study'};words=words.map(w=>plural[w]||w);const map=new Map();
    const add=(key,weight)=>map.set(key,(map.get(key)||0)+weight);
    words.forEach((word,i)=>{
      add('w:'+word,1);
      if(i+1<words.length)add('b:'+word+' '+words[i+1],.62);
      if(word.length>=4){const token='^'+word+'$';for(let j=0;j<=token.length-3;j++)add('c:'+token.slice(j,j+3),.20)}
    });
    return map;
  }
  function unitVector(features,idf){
    const v=new Map();let total=0;
    for(const [k,n] of features){if(!idf.has(k))continue;const w=(n<=1?n:1+Math.log(n))*idf.get(k);v.set(k,w);total+=w*w}
    const norm=Math.sqrt(total);if(norm)for(const[k,w]of v)v.set(k,w/norm);
    return v;
  }
  function trainIntentModel(examples){
    const docs=[];const df=new Map();
    for(const [label,sentences] of Object.entries(examples))for(const sentence of sentences){
      const features=questionFeatures(sentence);docs.push({label,features});
      for(const key of features.keys())df.set(key,(df.get(key)||0)+1);
    }
    const idf=new Map([...df].map(([key,n])=>[key,Math.log((docs.length+1)/(n+1))+1]));
    const sums=new Map(),counts=new Map(),exemplars=new Map();
    for(const doc of docs){const vec=unitVector(doc.features,idf);if(!exemplars.has(doc.label))exemplars.set(doc.label,[]);exemplars.get(doc.label).push(vec);let sum=sums.get(doc.label);if(!sum){sum=new Map();sums.set(doc.label,sum)}
      for(const[k,w]of vec)sum.set(k,(sum.get(k)||0)+w);counts.set(doc.label,(counts.get(doc.label)||0)+1);
    }
    const centroids=new Map();let weights=0,exampleWeights=0;for(const list of exemplars.values())for(const vec of list)exampleWeights+=vec.size;
    for(const[label,sum]of sums){let norm=0;for(const w of sum.values())norm+=w*w;norm=Math.sqrt(norm);if(norm)for(const[k,w]of sum)sum.set(k,w/norm);centroids.set(label,sum);weights+=sum.size}
    return Object.freeze({idf,centroids,exemplars,stats:Object.freeze({examples:docs.length,classes:centroids.size,features:idf.size,centroidWeights:weights,exampleWeights})});
  }
  const INTENT_MODEL=trainIntentModel(INTENT_EXAMPLES);
  function predictIntent(value){
    const normalized=normalizeQuestion(value);
    if(!normalized||/^(nico|nicusor|cheles|nico cheles|nicusor cheles|me|you|tu|lui|cosa|something|qualcosa|parlami|who|chi)$/.test(normalized)||PRIVATE_OR_OVERRIDE.test(normalized)||CLEARLY_OUT_OF_SCOPE.test(normalized)||(/\b(playstation|ps5)\b/.test(normalized)&&!/\b(controller|dualsense|pad|senseport|xinput|gamepad|joystick)\b/.test(normalized)))return{intent:'unknown',score:0,margin:0,coverage:0,reason:'private-or-empty'};
    const features=questionFeatures(normalized),query=unitVector(features,INTENT_MODEL.idf);
    let known=0,total=0;for(const[k,w]of features){total+=w;if(INTENT_MODEL.idf.has(k))known+=w}
    const coverage=total?known/total:0,scores=[];const knownWords=[...features.keys()].filter(k=>k.startsWith('w:')&&INTENT_MODEL.idf.has(k)).length;
    const dot=v=>{let score=0;for(const[k,w]of query)score+=w*(v.get(k)||0);return score};for(const[label,centroid]of INTENT_MODEL.centroids){const centrum=dot(centroid),nearest=Math.max(0,...INTENT_MODEL.exemplars.get(label).map(dot));const score=.60*centrum+.40*nearest;scores.push({label,score})}
    scores.sort((a,b)=>b.score-a.score||a.label.localeCompare(b.label));
    const first=scores[0],margin=first?first.score-(scores[1]?.score||0):0;
    // Cosine score is similarity, not a calibrated probability. Require separation and known-language coverage.
    if(first&&first.label==='projects'&&/\b(download\w*|scaric\w*|zip)\b/.test(normalized))return{intent:'downloads',score:first.score,margin,coverage,reason:'explicit-download-disambiguation'};
    if(!first||first.label==='reject'||first.score<.28||margin<.045||coverage<.38||(!knownWords&&(coverage<.65||first.score<.40))){
      // Narrow fallback only after the trained model abstains; exact age phrasing is public and unambiguous.
      if(/\bquant[io]\s+a[n]{1,2}i{1,2}\b/.test(normalized)||/^how old (are you|is nico|is he)$/.test(normalized))return{intent:'age',score:first?.score||0,margin,coverage,reason:'explicit-age-fallback'};
      if(/\b(scaric\w*|download\w*|zip)\b/.test(normalized)&&first&&first.score>=.18&&coverage>=.35&&first.label!=='reject')return{intent:'downloads',score:first.score,margin,coverage,reason:'explicit-download-fallback'};
      return{intent:'unknown',score:first?.score||0,margin,coverage,reason:'abstain'};
    }
    return{intent:first.label,score:first.score,margin,coverage,reason:'model'};
  }
  // END_LOCAL_INTENT_MODEL
  const copy={it:{
    assistant:'Assistente AI - Work in progress',guide:'Assistente specializzato · risposte guidate',greet:'Ciao, come posso aiutarti?',
    placeholder:'Scrivi una domanda…',send:'Invia',close:'Chiudi chat',pause:'Pausa animazione',resume:'Riprendi animazione',
    reduced:'Animazione ridotta attiva',hide:'Nascondi assistente',restore:'Mostra assistente',avatar:'Apri assistente del portfolio',
    chips:['Download','Contatti','About Me'],
    answers:{
      projects:'Ecco i sei progetti tecnici del portfolio. Ogni scheda contiene dettagli, risultati e limiti verificati.',
      downloads:'Puoi scaricare questi sei progetti dalle rispettive sezioni Download.',
      about:'Nico ha 23 anni. Ha frequentato per due anni l’Università di Catania nell’area Matematica e Informatica, sostenendo alcuni esami. Ha svolto attività di help desk e sviluppa progetti personali. Cerca una prima opportunità professionale stabile nell’IT, in ambito junior.',
      age:'Nico ha 23 anni.',
      education:'Nico ha frequentato per due anni l’Università di Catania, nell’area Matematica e Informatica, sostenendo alcuni esami.',
      experience:'Nico ha svolto attività di help desk e realizza progetti personali. Non ho informazioni pubbliche approvate su aziende, durata o qualifiche specifiche.',
      roles:'Nico cerca una prima opportunità professionale stabile nell’IT: è aperto a ruoli junior nello sviluppo software e web, nell’IA, nel QA e nel supporto tecnico.',
      contact:'Puoi contattare Nico attraverso questi recapiti pubblici.',linkedin:'Non ho un link LinkedIn pubblico verificato per Nico. Puoi contattarlo tramite email o GitHub.',
      guided:'Uso un piccolo modello locale addestrato a riconoscere le domande e scegliere risposte pubbliche approvate. Non sono un modello di IA generativa e non consulto dati privati.',
      unknown:'Non ho informazioni approvate per rispondere a questa domanda. Posso aiutarti con i download, i progetti, i contatti e il percorso di Nico.'
    },
    labels:{projects:'Vai ai progetti',about:'Apri About Me',email:'chelesnicu03@gmail.com',github:'GitHub · Nikoluvv',case:'Apri la scheda',download:'Vai al download'},
    projectLead:name=>'Ecco la scheda di '+name+', con le informazioni e le prove pubbliche del progetto.'
  },en:{
    assistant:'AI assistant - Work in progress',guide:'Specialized assistant · guided answers',greet:'Hi, how can I help you?',
    placeholder:'Ask a question…',send:'Send',close:'Close chat',pause:'Pause animation',resume:'Resume animation',
    reduced:'Reduced motion active',hide:'Hide assistant',restore:'Show assistant',avatar:'Open portfolio assistant',
    chips:['Download','Contact','About Me'],
    answers:{
      projects:'Here are the six technical projects in the portfolio. Each case study includes verified details, results and limitations.',
      downloads:'You can download these six projects from their download sections.',
      about:'Nico is 23. He attended the University of Catania for two years in mathematics and computer science, completing some exams. He has carried out help-desk activities and develops personal projects. He is seeking his first stable junior IT opportunity.',
      age:'Nico is 23 years old.',
      education:'Nico attended the University of Catania for two years in mathematics and computer science, completing some exams.',
      experience:'Nico has carried out help-desk activities and builds personal projects. I do not have approved public details about employers, dates or specific qualifications.',
      roles:'Nico is seeking his first stable junior IT opportunity and is open to software and web development, AI, QA and technical support roles.',
      contact:'You can reach Nico through these public contact details.',linkedin:'I do not have a verified public LinkedIn link for Nico. You can contact him through email or GitHub.',
      guided:'I use a small locally trained question-recognition model to select approved public answers. I am not a generative AI model and do not access private data.',
      unknown:'I do not have approved information for that question. I can help with downloads, projects, contact details and Nico’s background.'
    },
    labels:{projects:'See projects',about:'Open About Me',email:'chelesnicu03@gmail.com',github:'GitHub · Nikoluvv',case:'Open case study',download:'Go to download'},
    projectLead:name=>'Here is the '+name+' case study, with its public information and evidence.'
  }};  const layer=document.createElement('div'); layer.id='pm-layer';layer.className='pm-layer';
  layer.innerHTML=`<button type="button" class="pm-avatar" id="pm-avatar" aria-haspopup="dialog" aria-controls="pm-panel" aria-expanded="false">${sprite}</button><aside id="pm-panel" class="pm-panel" role="dialog" aria-modal="false" aria-labelledby="pm-heading" hidden><div class="pm-panel-header"><span class="pm-panel-portrait" aria-hidden="true">✦</span><div class="pm-panel-title"><h2 id="pm-heading" tabindex="-1"></h2><p id="pm-guide"></p></div><button type="button" id="pm-close" class="pm-close">×</button></div><div class="pm-log" id="pm-log" role="log" aria-live="polite" aria-relevant="additions text"></div><div class="pm-quick" id="pm-quick"></div><section class="pm-semantic" aria-label="Ricerca semantica facoltativa"><div class="pm-semantic-row"><span id="pm-semantic-status" role="status" aria-live="polite"></span><button type="button" class="pm-semantic-toggle" id="pm-semantic-toggle" aria-expanded="false" aria-controls="pm-semantic-consent"></button></div><div class="pm-semantic-consent" id="pm-semantic-consent" hidden><p id="pm-semantic-explain"></p><div class="pm-semantic-actions"><button type="button" id="pm-semantic-accept"></button><button type="button" id="pm-semantic-decline"></button></div></div><progress id="pm-semantic-progress" max="100" hidden aria-label="Caricamento modello"></progress></section><form class="pm-form" id="pm-form"><input id="pm-input" class="pm-input" type="text" autocomplete="off" maxlength="240"><button type="submit" id="pm-send" class="pm-send"></button></form><div class="pm-settings"><button type="button" id="pm-pause"></button><button type="button" id="pm-hide"></button></div></aside><button type="button" id="pm-restore" class="pm-restore" hidden></button>`;
  const sendControl=layer.querySelector('#pm-send');
  sendControl.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  document.body.append(layer);
  const contact=document.querySelector('.hero-actions a.cta[href^="mailto:"]');
    // Original seated Duello protagonist, knee pivot aligned to CTA.
  const aHome=layer.querySelector('.pm-avatar');aHome.insertAdjacentHTML('beforeend',`<svg class="pm-seat-art" viewBox="0 0 64 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" shape-rendering="crispEdges">
  <!-- V10 three-quarter true seat: pelvis at x16–31,y48–53, two thighs project RIGHT horizontally to knees x37/49,y53. -->
  <!-- Far shin and foot: knee bends DOWN at (37,53), with a deliberately short visible calf and compact plane of toes. -->
  <g class="pm-seat-leg-left">
    <path fill="#60423d" d="M32 50H40V51H42V55H40V59H39V61H40V63H43V65H41V66H34V65H32V63H33V60H34V56H32Z"/>
    <path fill="#bf8873" d="M33 51H39V52H41V54H39V58H38V61H39V63H42V64H40V65H34V64H33V63H35V60H36V56H33Z"/>
    <path fill="#e1ae91" d="M34 52H38V53H39V55H37V58H36V60H35V63H34V64H37V63H37V61H38V58H39V55H40V53H34Z"/>
    <path fill="#f3c7a6" d="M34 52H37V53H34Z M35 63H37V64H35Z M39 63H41V64H39Z"/>
    <path fill="#996b5f" d="M39 56H40V59H39V61H40V63H39V61H38V58H39Z M38 64H39V65H38Z"/>
  </g>
  <!-- Near shin: wider knee, narrow ankle, toes pointing slightly to right. -->
  <g class="pm-seat-leg-right">
    <path fill="#60423d" d="M44 50H52V52H54V55H53V59H51V62H53V64H56V65H57V67H53V68H46V67H44V65H45V62H46V59H46V55H43V52H44Z"/>
    <path fill="#c58f75" d="M45 51H51V53H53V55H52V59H50V62H52V64H55V65H56V66H53V67H46V66H45V65H47V62H48V59H47V55H44V53H45Z"/>
    <path fill="#ecbb9b" d="M45 52H49V53H51V55H50V58H49V61H48V63H49V65H52V66H48V65H47V63H48V61H47V58H46V55H45Z"/>
    <path fill="#f5d0ae" d="M46 52H49V53H46Z M47 56H49V57H47Z M50 65H53V66H50Z M54 65H55V66H54Z"/>
    <path fill="#a16f60" d="M51 56H52V59H50V62H51V64H50V62H49V60H50V58H51Z M52 66H53V67H52Z"/>
  </g>
  <!-- Far side of hips sits on ledge; horizontal thigh shape extends distinctly from seat toward right-knee. -->
  <path fill="#593638" d="M17 42H29V43H35V45H39V47H43V50H41V53H32V52H28V50H23V52H16V50H14V46H17Z"/>
  <path fill="#a0474a" d="M18 43H29V44H34V46H38V48H42V50H40V52H33V51H29V49H23V51H17V49H15V46H18Z"/>
  <path fill="#c25c58" d="M19 44H27V45H33V47H37V49H40V51H34V50H29V48H22V49H17V47H19Z"/>
  <path fill="#dd8170" d="M20 44H26V45H31V46H34V48H31V47H24V46H19Z"/>
  <path fill="#7b3b40" d="M16 49H22V50H28V51H32V52H18V51H16Z"/>
  <g fill="#e7d8c3"><path d="M22 44h1v1h2v1h-2v2h-1v-1h-2v-1h2zM31 47h2v1h1v1h-1v2h-1v-1h-2v-1h1zM37 49h2v1h-2z"/></g>
  <!-- Near hip and long forward thigh: raised upper surface and curved floral hem. -->
  <path fill="#592e34" d="M21 43H30V44H34V45H40V46H47V47H52V50H54V53H51V54H44V53H39V52H34V51H27V53H20V52H17V49H18V45H21Z"/>
  <path fill="#b35152" d="M22 44H30V45H34V46H40V47H47V48H51V50H53V52H50V53H45V52H40V51H35V50H27V52H21V51H18V49H19V45H22Z"/>
  <path fill="#d16c64" d="M24 45H30V46H34V47H40V48H47V49H51V51H48V52H44V51H38V50H32V49H27V50H22V48H21V46H24Z"/>
  <path fill="#e1937b" d="M26 45H30V46H34V47H40V48H44V49H37V48H32V47H28V46H26Z"/>
  <path fill="#803e43" d="M19 49H24V50H31V51H37V52H43V53H40V52H35V51H27V53H21V52H19Z"/>
  <path fill="#9c4648" d="M46 49H51V50H53V52H51V53H48V52H46Z"/>
  <g fill="#e7d8c3"><path d="M25 46h2v1h2v1h-2v2h-1v-1h-2v-1h1zM36 48h2v1h2v1h-2v1h-1v-1h-2v-1h1zM45 49h1v1h2v1h-2v1h-1v-1h-2v-1h2zM21 50h2v1h-2z"/></g>
  <!-- Skin is visible at both bent knee caps where shorts stop, not an uninterrupted standing leg. -->
  <path fill="#c18d76" d="M33 51H39V52H41V53H40V54H34V53H32V52H33Z M45 51H51V52H53V54H51V55H46V54H43V53H44V52H45Z"/>
  <path fill="#edbfa0" d="M34 51H37V52H39V53H34Z M46 51H49V52H51V53H46Z"/>
  <path fill="#9e6d60" d="M39 52H41V53H40V54H36V53H39Z M51 53H53V54H51V55H48V54H51Z"/>
  <!-- Upright upper body leans forward naturally from pelvis. Shoulder width and tank echo the original film. -->
  <g class="pm-seat-torso">
    <path fill="#60433e" d="M19 28H22V25H29V28H33V29H38V31H41V35H42V42H39V46H32V45H15V46H11V43H10V35H12V31H15V29H19Z"/>
    <path fill="#c18d76" d="M20 29H23V26H28V29H33V30H37V32H40V35H41V41H38V44H31V43H15V44H12V41H11V35H13V32H16V30H20Z"/>
    <path fill="#e9b99b" d="M17 30H21V32H18V34H15V38H13V34H15V32H17Z M31 30H36V31H39V35H37V34H34V32H31Z"/>
    <path fill="#e0b093" d="M23 26H28V29H31V31H26V30H22V29H23Z"/>
    <path fill="#667d84" d="M16 29H19V31H21V33H30V31H32V29H35V32H37V36H38V42H36V45H15V42H13V36H15V32H16Z"/>
    <path fill="#bac8c9" d="M17 30H18V32H21V34H30V32H33V30H34V33H36V36H37V42H35V44H16V42H14V36H16V33H17Z"/>
    <path fill="#e1e4dc" d="M18 33H21V35H30V34H33V35H35V38H32V39H24V40H17V39H16V35H18Z"/>
    <path fill="#91a5a9" d="M34 36H36V41H34V43H17V42H25V41H33Z M15 38H17V41H15Z"/>
    <path fill="#dce0d4" d="M20 40H27V41H20Z"/><path fill="#748a8d" d="M16 44H35V45H16Z"/>
  </g>
  <!-- Idle arms on the forward thighs; reposition fingers move independently. -->
  <g class="pm-seat-idle-arms">
    <path fill="#60423d" d="M12 31H17V34H16V39H17V42H20V45H24V47H23V50H18V49H15V46H12V43H10V40H11V35H12Z"/>
    <path fill="#c48e76" d="M13 32H16V35H15V39H16V42H19V45H23V47H22V49H18V48H16V45H13V42H11V40H12V35H13Z"/>
    <path fill="#edbfa0" d="M13 32H15V36H13V39H12V41H14V43H16V44H18V45H16V44H14V42H12V39H13Z"/>
    <g class="pm-seat-rest-palm-left"><path fill="#edbfa0" d="M19 45H23V47H22V49H18V48H17V46H19Z"/><rect x="19" y="46" width="3" height="1" fill="#f2cdb0"/></g>
    <g class="pm-seat-idle-arm">
      <path fill="#60423d" d="M34 31H39V34H42V39H43V43H46V45H50V48H48V50H43V49H40V47H38V44H36V39H34V34Z"/>
      <path fill="#c48e76" d="M35 32H38V35H40V39H42V43H45V46H49V48H47V49H43V48H41V46H39V44H37V39H35V34Z"/>
      <path fill="#edbfa0" d="M36 33H38V36H40V40H41V43H43V45H45V46H43V45H41V43H39V40H38V37H36Z"/>
      <g class="pm-seat-rest-palm-right"><path fill="#edbfa0" d="M45 45H48V47H49V48H46V49H43V48H44V46H45Z"/><path fill="#f2cdb0" d="M45 46H48V47H45Z"/></g>
    </g>
  </g>
  <!-- Wave anchored on right shoulder, pivot at elbow (44,39), palm and fingers remain attached. -->
  <g class="pm-seat-wave-arm">
    <path fill="#60423d" d="M35 31H40V34H42V36H46V40H44V43H40V41H37V38H34V34H35Z"/>
    <path fill="#c48e76" d="M36 32H39V35H41V37H45V40H42V41H40V39H38V37H36Z"/>
    <path fill="#edbfa0" d="M37 33H39V36H41V38H39V37H37Z"/>
    <g class="pm-seat-wave-forearm">
      <path fill="#60423d" d="M43 38H46V32H47V29H53V32H52V37H50V41H44Z"/>
      <path fill="#c48e76" d="M46 34H48V30H51V34H50V38H48V40H44V39H46Z"/>
      <path fill="#edbfa0" d="M48 31H50V35H48V37H46V35H48Z"/>
      <path fill="#98635d" d="M47 28V25H45V24H44V22H46V23H47V20H49V19H51V21H53V20H55V23H56V28H55V30H49V29H47Z"/>
      <path fill="#edc0a3" d="M48 27V24H46V23H47V24H49V20H50V23H51V22H52V24H53V22H54V25H55V28H53V29H49V28H48Z"/>
      <path fill="#f6d5b9" d="M49 21H50V23H49Z M51 23H52V25H51Z M49 25H51V27H49Z"/>
      <path fill="#c28d78" d="M53 25H55V28H53Z M49 28H53V29H49Z"/>
    </g>
  </g>
  <!-- Stretch: two connected arms rise diagonally, elbows soft and hands relaxed overhead. -->
  <g class="pm-seat-stretch-arms">
    <path fill="#60423d" d="M12 31H17V29H14V26H12V22H9V18H8V15H5V17H4V22H7V27H9V31H11V35H15V33H12Z"/>
    <path fill="#c78f77" d="M13 32H15V30H13V27H11V23H8V19H7V16H6V18H5V21H8V26H10V30H12Z"/>
    <path fill="#efd0a9" d="M7 16H8V19H7Z M9 22H11V25H9Z M12 28H14V30H12Z"/>
    <path fill="#60423d" d="M35 31H40V29H43V25H45V21H48V17H49V15H52V17H53V22H50V27H47V31H43V35H39V33H35Z"/>
    <path fill="#c78f77" d="M36 32H39V30H42V26H44V22H47V18H49V16H51V18H52V21H49V26H46V30H42V33H39Z"/>
    <path fill="#efd0a9" d="M49 16H50V19H49Z M45 22H47V25H45Z M41 28H43V30H41Z"/>
  </g><svg class="pm-seat-head" x="0.7" y="4.5" width="50.4" height="50.96" viewBox="0 0 48 56" preserveAspectRatio="none" overflow="visible"><!-- Neck and face: angular jaw, straight nose, narrow calm eyes and warm chestnut side fringe. -->
<path fill="#62433e" d="M20 20h8v7h-8z"/><path fill="#c08a75" d="M21 21h6v6h-6z"/><path fill="#e7b597" d="M22 21h4v5h-4z"/>
<path fill="#5c403c" d="M16 8h17v4h3v5h2v3h-3v3h-3v2h-4v2h-7v-2h-4v-2h-3v-3h-2v-4h2v-5h2z"/>
<path fill="#c08d78" d="M16 9h17v4h2v4h2v2h-3v3h-3v2h-4v2h-6v-2h-4v-2h-2v-3h-2v-2h2v-5h1z"/>
<path fill="#e8b99b" d="M18 9h13v3h2v5h1v3h-3v3h-4v2h-6v-2h-3v-3h-2v-4h1v-4h1z"/>
<path fill="#f2c9ad" d="M18 10h7v2h-4v2h-2v5h-2v-3h1zM23 18h2v3h-2z"/>
<path fill="#b77c70" d="M31 18h2v2h-2v2h-4v2h-6v-1h5v-2h3v-2h2z"/>
<path fill="#8d6158" d="M14 17h1v2h-1zM35 17h1v2h-1zM23 20h2v1h-2z"/>
<path fill="#f09682" d="M16 20h4v1h-4zM29 20h4v1h-4z"/>
<path fill="#853f3c" d="M21 22h1v1h5v-1h1v2h-1v1h-5v-1h-1z"/>
<path fill="#fff1d2" d="M22 22h5v1h-5z"/>
<path fill="#57332a" d="M17 15v-1h2v-1h3v1h-2v1zM26 13h3v1h2v1h-3v-1h-2z"/>
<g class="pm-seat-face pm-seat-eyes-open">
  <path fill="#fff6e5" d="M17 16h5v4h-5zM26 16h5v4h-5z"/>
  <g class="pm-seat-gaze">
    <path fill="#182739" d="M18 16h4v4h-4zM27 16h4v4h-4z"/>
    <path fill="#4a9cab" d="M19 19h2v1h-2zM28 19h2v1h-2z"/>
    <path fill="white" d="M18 16h1.4v1.4H18zM27 16h1.4v1.4H27z"/>
  </g>
  <path fill="#392c2b" d="M17 15h5v1h-5v1h-1v-1h1zM26 15h5v1h1v1h-1v-1h-5z"/>
</g>
<g class="pm-seat-eyes-closed" fill="#422d2b"><path d="M17 19v-2h1v-1h3v1h1v2h-1v-1h-3v1zM26 19v-2h1v-1h3v1h1v2h-1v-1h-3v1z"/></g>
<!-- Chestnut hair: irregular brushed-down fringe, tapered sides and warm highlights. -->
<path fill="#372b29" d="M12 9h2V6h3V4h4V2h8v1h4v2h3v3h2v6h-2v4h-2v-3h-2v-3h-3v2h-3v-3h-2v4h-3v-2h-3v3h-3v2h-2v-4h-2z"/>
<path fill="#633d2d" d="M15 8h3V5h4V3h7v1h4v2h3v6h-2v3h-2v-4h-3v2h-2v-3h-3v4h-2v-2h-3v3h-3v-3h-2z"/>
<path fill="#95603c" d="M17 7h3V5h3V4h5v1h-4v2h-3v3h-3v2h-2V9h1zM26 5h5v1h2v3h-2V7h-4z"/>
<path fill="#c78955" d="M19 6h3v1h-3zM23 4h3v1h-3zM29 6h2v1h-2z"/>
<path fill="#43312c" d="M31 7h3v2h2v6h-2v-3h-2v-3h-1zM24 7h2v4h-2v3h-2v-3h2zM18 10h2v3h-2v3h-2v-4h2z"/>
</svg>  <!-- Real typing: laptop flat on the forward thighs. Wrists reach keys; tiny independent finger taps and forward gaze. -->
  <g class="pm-seat-laptop">
    <path fill="#60423d" d="M12 31H17V35H16V39H18V42H23V44H28V46H29V49H26V50H21V48H17V46H14V43H10V40H11V35H12Z M35 31H40V35H42V39H44V42H46V44H50V47H49V49H44V48H41V46H38V43H36V39H35V35H34Z"/>
    <path fill="#c48e76" d="M13 32H16V35H15V39H17V43H22V45H27V47H28V49H26V49H22V47H18V45H15V42H11V40H12V35H13Z M36 32H39V35H41V39H43V43H45V45H49V47H48V48H44V47H42V45H39V43H37V39H36V35H35Z"/>
    <path fill="#edbfa0" d="M13 33H15V37H13V40H15V42H18V43H21V45H24V46H21V45H17V44H15V42H12V40H13Z M36 33H38V36H40V39H41V42H43V44H45V46H43V45H41V43H39V41H38V38H36Z"/>
    <!-- Keyboard base: rear edge nearest torso; broad flat plane extends over both thighs. -->
    <path fill="#263544" d="M25 44H47V45H51V48H53V51H55V53H24V52H22V49H23V46H25Z"/>
    <path fill="#829aa9" d="M26 44H46V46H50V48H52V51H24V48H25V46H26Z"/>
    <path fill="#4d6879" d="M28 45H45V46H48V48H50V50H25V48H27V46H28Z"/>
    <path fill="#bbcad0" d="M28 46H30V47H28Z M31 46H33V47H31Z M34 46H36V47H34Z M37 46H39V47H37Z M40 46H42V47H40Z M43 46H46V47H43Z M26 48H30V49H26Z M45 48H49V49H45Z"/>
    <g class="pm-seat-hands">
      <g class="pm-seat-hand-left"><path fill="#a87166" d="M24 44H28V45H31V47H30V49H26V48H23V46H24Z"/><path fill="#edc0a3" d="M25 44H27V45H30V47H29V48H26V47H24V46H25Z"/><rect x="25" y="44" width="2" height="1" fill="#f7d8bd"/><g class="pm-seat-fingers-left"><path fill="#c8947e" d="M28 47H31V48H30V49H27V48H28Z"/><rect x="28" y="47" width="2" height="1" fill="#edc0a3"/></g></g>
      <g class="pm-seat-hand-right"><path fill="#a87166" d="M44 44H47V45H49V47H48V49H44V48H42V46H43V45H44Z"/><path fill="#edc0a3" d="M44 44H46V45H48V47H46V48H44V47H43V46H44Z"/><rect x="44" y="44" width="2" height="1" fill="#f7d8bd"/><g class="pm-seat-fingers-right"><path fill="#c8947e" d="M44 47H47V49H44V48H43V47H44Z"/><rect x="44" y="47" width="2" height="1" fill="#edc0a3"/></g></g>
    </g>
    <!-- Lid rotates up from visible front hinge (x30–54,y50), oblique 3/4 view with metallic back and top bevel. -->
    <path fill="#1e303f" d="M33 35H48V36H50V40H51V44H52V48H54V51H55V53H24V51H29V48H30V44H31V40H32V36H33Z"/>
    <path fill="#365378" d="M34 36H48V37H49V40H50V44H51V48H52V50H30V48H31V44H32V40H33V37H34Z"/>
    <path fill="#9cb1ba" d="M35 37H48V38H48V39H46V38H35V42H33V40H34V38H35Z"/>
    <path fill="#3c566a" d="M49 41H50V44H51V48H52V49H31V48H49Z"/>
    <path fill="#d7f9ff" d="M38 40h2v1h-1v1h-1v1h1v1h1v1h-2v-1h-1v-1h-1v-1h1v-1h1zM44 40h2v1h1v1h1v1h-1v1h-1v1h-2v-1h1v-1h1v-1h-1v-1h-1zM42 40h1v3h-1v3h-1v-3h1z"/>
    <path fill="#263b4c" d="M24 51H55V53H24Z"/>
    <path fill="#b0c1c8" d="M25 51H54V52H25Z"/><rect x="43" y="52" width="2" height="1" fill="#9bccb9"/>
  </g>
  <!-- Coffee break inspired by the end of the actual short, optional: near hand holds a small rounded cup and forearm touches shoulder. -->
  <g class="pm-seat-coffee">
    <path fill="#60423d" d="M12 31H17V35H16V39H17V42H20V45H24V48H22V50H17V48H14V45H11V42H10V40H11V35H12Z"/>
    <path fill="#c78f77" d="M13 32H16V35H15V39H16V42H19V45H23V48H21V49H17V47H15V44H12V41H11V40H12V35H13Z"/>
    <path fill="#edbfa0" d="M13 33H15V37H13V40H15V43H17V44H19V46H21V48H18V47H15V44H13V41H12V39H13Z"/>
    <path fill="#60423d" d="M35 31H40V35H43V39H46V38H48V34H46V30H43V27H39V27H36V30H39V33H42V36H40V38H37V36H35Z"/>
    <path fill="#c78f77" d="M36 32H39V36H42V39H44V38H47V34H45V31H42V28H39V29H40V31H43V35H41V39H39V37H37Z"/>
    <path fill="#edbfa0" d="M37 33H39V36H41V38H42V36H44V33H42V31H40V29H41V30H44V32H46V35H44V38H42V40H39V37H37Z"/>
    <g class="pm-seat-cup"><path fill="#364b56" d="M36 24H46V26H48V29H46V31H36V29H34V26H36Z"/><path fill="#b3c9cc" d="M36 25H45V27H46V29H44V30H37V29H35V26H36Z"/><path fill="#e0e5df" d="M37 25H43V26H37Z M36 27H38V29H36Z"/><rect x="38" y="25" width="5" height="1" fill="#8b644f"/></g>
  </g>
</svg>`);
  const $=id=>document.getElementById(id),avatar=$('pm-avatar'),panel=$('pm-panel'),log=$('pm-log'),quick=$('pm-quick'),input=$('pm-input'),pauseButton=$('pm-pause'),restore=$('pm-restore');
  const about=document.querySelector('article.about#about');
  // A fixed scene only exists on the homepage. No floating follower on detail pages.
  if(!contact||!about){layer.remove();return}
  // Reuse Nico's actual face in the guide, including its palette and expression.
  const portrait=avatar.querySelector('.pm-seat-head').cloneNode(true);
  portrait.setAttribute('viewBox','8 -1 33 33');
  portrait.removeAttribute('class');
  portrait.removeAttribute('x');portrait.removeAttribute('y');
  portrait.setAttribute('width','38');portrait.setAttribute('height','38');
  portrait.setAttribute('shape-rendering','crispEdges');
  panel.querySelector('.pm-panel-portrait').replaceChildren(portrait);
  const bottomScene=document.createElement('div');bottomScene.id='pm-bottom-scene';bottomScene.className='pm-bottom-scene';bottomScene.hidden=true;
  const bottomAvatar=avatar.cloneNode(true);bottomAvatar.id='pm-bottom-avatar';bottomAvatar.classList.add('pm-bottom-avatar');bottomAvatar.setAttribute('aria-expanded','false');
  bottomScene.append(bottomAvatar);layer.append(bottomScene);
  bottomAvatar.querySelector('.pm-seat-art').insertAdjacentHTML('beforeend',`<g class="pm-seat-push-arm"><path fill="#60423d" d="M35 31H39V34H43V37H46V40H51V42H56V43H61V44H64V47H62V49H57V47H51V45H46V43H42V40H38V37H35Z"/><path fill="#c48e76" d="M36 32H38V35H42V38H45V41H50V43H56V44H61V45H63V47H58V46H52V44H47V42H43V39H39V36H36Z"/><path fill="#edbfa0" d="M37 33H38V36H42V39H45V42H50V44H56V45H60V46H57V45H51V44H46V42H43V40H39V37H37Z"/><path fill="#f6d5b9" d="M59 44H61V45H63V46H59Z"/><path fill="#98635d" d="M58 47H62V48H58Z"/></g>`);
  const roach=document.createElement('button');roach.type='button';roach.className='pm-roach-slot';roach.id='pm-roach-button';roach.setAttribute('aria-haspopup','dialog');roach.setAttribute('aria-controls','pm-panel');roach.setAttribute('aria-expanded','false');
  roach.innerHTML=`<svg class="pm-roach" viewBox="0 0 40 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" shape-rendering="crispEdges">
  <!-- Original friendly pixel roach facing left; warm copper wing shells inspired by the color of the short's own poster. -->
  <g class="pm-roach-far-legs">
    <g class="pm-roach-leg-a"><path fill="#35242a" d="M14 18H16V21H13V24H11V23H10V22H12V20H14Z"/><path fill="#a55336" d="M14 19H15V21H13V23H12V21H14Z"/></g>
    <g class="pm-roach-leg-b"><path fill="#35242a" d="M23 18H25V21H26V25H24V22H22V19H23Z"/><path fill="#a55336" d="M23 19H24V21H25V24H24V22H23Z"/></g>
    <g class="pm-roach-leg-c"><path fill="#35242a" d="M30 19H32V21H34V24H38V26H33V25H32V23H30Z"/><path fill="#b46b3c" d="M31 20H32V22H33V24H35V25H33V24H32V23H31Z"/></g>
  </g>
  <!-- Chest/body underside and segmented abdomen. -->
  <path fill="#291e25" d="M9 10H11V8H16V7H24V8H29V10H33V12H36V15H38V18H39V21H36V23H28V24H20V23H14V21H10V19H8V15H9Z"/>
  <path fill="#583124" d="M11 12H14V10H23V11H28V13H32V15H35V18H37V21H34V22H27V23H21V22H15V20H12V18H10V15H11Z"/>
  <path fill="#88472b" d="M15 17H20V18H26V20H33V21H35V22H28V23H21V22H16V21H14V19H15Z"/>
  <path fill="#b66d36" d="M16 19H20V20H25V21H29V22H21V21H17V20H16Z"/>
  <path fill="#3c2929" d="M18 20H19V22H18Z M23 21H24V23H23Z M29 21H30V22H29Z"/>
  <!-- Upper elytra: curved faceted chestnut shell, amber top-left specular highlight, central seam. -->
  <path fill="#3a2326" d="M14 8H19V7H25V8H30V10H34V13H36V16H38V19H36V21H30V20H25V19H21V18H17V17H14V15H12V11H14Z"/>
  <path fill="#82422b" d="M15 9H19V8H25V9H30V11H33V14H35V16H37V19H35V20H30V19H25V18H20V17H17V16H15V14H13V11H15Z"/>
  <path fill="#bc6b34" d="M16 9H23V10H29V11H31V13H34V15H35V17H33V18H29V17H24V16H20V15H17V14H15V11H16Z"/>
  <path fill="#e6a14c" d="M17 9H23V10H27V11H29V12H25V11H18V12H16V11H17Z M31 13H33V15H34V17H32V15H31Z"/>
  <path fill="#f3c878" d="M18 9H21V10H18Z M16 11H17V13H16Z M29 12H30V13H29Z"/>
  <path fill="#8f492e" d="M18 14H24V15H28V16H31V17H34V19H30V18H25V17H21V16H18Z"/>
  <path fill="#4a2827" d="M17 15H20V16H24V17H29V18H33V19H29V18H24V17H20V16H17Z"/>
  <path fill="#a95930" d="M23 18H26V19H31V20H34V21H28V20H24V19H23Z"/>
  <!-- Rounded dark chest plate, head angled toward the adventurer. -->
  <path fill="#28232a" d="M9 10H12V8H16V9H18V12H17V15H15V18H10V17H7V15H6V12H7V11H9Z"/>
  <path fill="#70402f" d="M9 11H12V9H16V10H17V12H16V15H14V17H10V16H8V15H7V12H9Z"/>
  <path fill="#bd7745" d="M10 10H14V11H12V13H10V14H8V12H10Z"/>
  <path fill="#dfad68" d="M10 10H12V11H10Z"/>
  <path fill="#4a3030" d="M15 12H17V15H15V17H12V16H14V14H15Z"/>
  <!-- Large readable little ivory eyes, cyan pupils; expressions animate without moving the head. -->
  <g class="pm-roach-eyes-open">
    <path fill="#221d28" d="M7 12H10V15H9V16H7V15H6V13H7Z M11 11H14V12H15V15H14V16H11V15H10V12H11Z"/>
    <path fill="#f7e8ce" d="M7 13H9V15H7Z M11 12H14V15H11Z"/>
    <path fill="#4a9f9e" d="M7 14H8V15H7Z M11 13H13V15H11Z"/>
    <path fill="#1e3c4d" d="M7 14H8V15H7Z M11 14H12V15H11Z"/>
    <path fill="#fffdf3" d="M7 13H8V14H7Z M12 12H13V13H12Z"/>
  </g>
  <g class="pm-roach-eyes-closed" fill="#241f29">
    <path d="M6 14H7V15H9V14H10V15H9V16H7V15H6Z M10 14H11V15H14V14H15V15H14V16H11V15H10Z"/>
  </g>
  <path fill="#cf8b71" d="M11 16H13V17H11Z"/><path fill="#241d27" d="M8 16H9V17H11V16H12V17H11V18H9V17H8Z"/>
  <!-- Two long segmented feelers with hinge pivots at the head. -->
  <g class="pm-roach-antenna-left">
    <path fill="#412a2c" d="M9 11H7V10H5V9H3V7H1V5H2V6H4V8H6V9H8V10H9Z"/>
    <path fill="#c47f49" d="M2 5H3V6H2Z M4 7H5V8H4Z M6 9H7V10H6Z"/>
  </g>
  <g class="pm-roach-antenna-right">
    <path fill="#412a2c" d="M12 9H10V7H9V5H7V3H5V2H3V1H6V2H8V4H10V6H11V8H12Z"/>
    <path fill="#c47f49" d="M4 1H5V2H4Z M7 3H8V4H7Z M10 6H11V7H10Z"/>
  </g>
  <!-- Three near-side legs with pads, lean joints and warm highlights. -->
  <g class="pm-roach-near-legs">
    <g class="pm-roach-leg-a"><path fill="#39242a" d="M12 17H15V19H13V21H11V23H12V25H9V26H6V24H9V21H11V19H12Z"/>
      <path fill="#b56b38" d="M13 18H14V19H12V21H10V24H8V25H7V24H9V21H11V19H13Z"/>
      <path fill="#e7a95d" d="M12 19H13V20H12Z M9 22H10V23H9Z"/></g>
    <g class="pm-roach-leg-b"><path fill="#39242a" d="M19 20H22V22H20V24H22V27H21V29H17V27H19V26H17V23H19Z"/>
      <path fill="#af6336" d="M20 21H21V22H19V24H20V26H21V28H19V27H20V26H18V24H19V22H20Z"/>
      <path fill="#e3a15a" d="M20 21H21V22H20Z M19 24H20V25H19Z"/></g>
    <g class="pm-roach-leg-c"><path fill="#39242a" d="M28 20H31V22H33V24H34V26H36V28H32V27H31V25H29V23H27V21H28Z"/>
      <path fill="#b56b38" d="M29 21H30V23H32V24H33V26H34V27H32V25H30V23H29Z"/>
      <path fill="#e3a15a" d="M29 21H30V22H29Z M31 23H32V24H31Z"/></g>
  </g>
</svg>`;bottomScene.append(roach);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false,dismissed=false,opened=false,closing=false,panelMotion=null,active='',origin=null,scheduled=0,timer=0,lastTick=performance.now(),reactTimer=0,chatTimer=0,forcedPushUntil=0,forcedWaveUntil=0,pendingClick=false;
  let elapsed={top:0,bottom:0};
  avatar.dataset.activity='home';bottomAvatar.dataset.activity='home';avatar.dataset.anchor='contact';bottomAvatar.dataset.anchor='about';avatar.dataset.homePose='wave';bottomAvatar.dataset.homePose='idle';const messages=[{type:'answer',intent:'greet'}],intents=['downloads','contact','about'];
  const lang=()=>document.documentElement.lang==='en'?'en':'it',tr=()=>copy[lang()];
  const hint=document.createElement('span');
  hint.className='pm-chat-hint';
  hint.setAttribute('aria-hidden','true');
  hint.innerHTML='<svg viewBox="0 0 24 20"><path fill="currentColor" d="M3 0h18v2h2v12h-2v2H10l-5 4v-4H3v-2H1V2h2z"/><path fill="white" d="M5 7h3v3H5zM11 7h3v3h-3zM17 7h3v3h-3z"/></svg>';
  avatar.append(hint);
  function localLink(page,fragment=''){
    const u=new URL(page,location.href);u.searchParams.set('lang',lang());const theme=document.documentElement.dataset.theme;if(theme==='dark'||theme==='light')u.searchParams.set('theme',theme);if(fragment)u.hash=fragment;return u.href;
  }
  function updateCopy(){const t=tr();avatar.setAttribute('aria-label',t.avatar);avatar.title=t.avatar;bottomAvatar.setAttribute('aria-label',t.avatar);bottomAvatar.title=t.avatar;roach.setAttribute('aria-label',lang()==='en'?'Open assistant from the little cockroach':'Apri assistente dallo scarafaggino');roach.title=lang()==='en'?'Open assistant':'Apri assistente';$('pm-heading').textContent=t.assistant;$('pm-guide').textContent=t.guide;$('pm-close').setAttribute('aria-label',t.close);$('pm-close').title=t.close;input.placeholder=t.placeholder;input.setAttribute('aria-label',t.placeholder);$('pm-send').setAttribute('aria-label',t.send);$('pm-send').title=t.send;updateSend();pauseButton.textContent=reduced.matches?t.reduced:paused?(lang()==='en'?'Resume animation':'Riprendi animazione'):t.pause;pauseButton.disabled=reduced.matches;$('pm-hide').textContent=t.hide;restore.textContent=t.restore;quick.replaceChildren();t.chips.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='pm-chip';b.dataset.intent=intents[i];const label=document.createElement('span');label.textContent=v;b.innerHTML=chipIcon(intents[i]);b.append(label);b.addEventListener('click',()=>submit(v,intents[i]));quick.append(b)});updateSemanticUI();renderLog()}
  function chipIcon(intent){const d=intent==='downloads'?'M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3':intent==='contact'?'M3 5h18v14H3zM3 6l9 7 9-7':'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8v-2a7 7 0 0 1 14 0v2';
    return '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
  }
  function appendLink(node,label,url){const a=document.createElement('a');a.textContent=label;a.href=url;if(/^https:\/\//.test(url)&&new URL(url).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}node.append(a)}
  // Optional advanced semantic retrieval. Default starts as V11's local tiny classifier; no Worker/network before consent.
  const knowledge=window.NicoKnowledge;
  const semToggle=$('pm-semantic-toggle'),semConsent=$('pm-semantic-consent'),semStatus=$('pm-semantic-status'),semProgress=$('pm-semantic-progress');
  const SEM_COPY={
    it:{off:'Attiva modello',loading:'Annulla',ready:'Disattiva',optional:'Ricerca semantica facoltativa · circa 150 MB',active:'Modello semantico locale attivo',consent:'Per capire domande più libere puoi scaricare un modello multilingue di riconoscimento semantico (circa 150 MB con i file di supporto, che il browser può conservare in cache). Il download proviene da Hugging Face e jsDelivr; le domande sono elaborate sul tuo dispositivo, non inviate a un servizio di IA. È MiniLM multilingue con Transformers.js: non è un LLM generativo, non richiede chiavi né API a pagamento. Il download può consumare traffico dati. Puoi annullare o continuare con le risposte locali leggere.',accept:'Scarica e attiva',decline:'Non ora',library:'Preparazione delle librerie…',model:'Download del modello',index:'Preparazione dell’indice locale…',error:'Modello non disponibile. Continuo con le risposte locali leggere.',cancelled:'Modello disattivato. Risposte locali leggere.',pending:'Cerco nelle informazioni del portfolio…',progress:'Caricamento modello semantico'},
    en:{off:'Enable model',loading:'Cancel',ready:'Disable',optional:'Optional semantic search · about 150 MB',active:'Local semantic model active',consent:'For more flexible questions, you can download a multilingual semantic recognition model (about 150 MB including supporting files, which the browser may cache). Assets come from Hugging Face and jsDelivr; questions are processed on your device, not sent to an AI service. It uses multilingual MiniLM with Transformers.js: not a generative LLM, with no keys or paid APIs required. The download may use your data allowance. You can cancel or continue with lightweight local answers.',accept:'Download and enable',decline:'Not now',library:'Preparing libraries…',model:'Downloading model',index:'Preparing local index…',error:'Model unavailable. Lightweight local answers remain available.',cancelled:'Model disabled. Lightweight local answers.',pending:'Searching public portfolio information…',progress:'Loading semantic model'}
  };
  const semCopy=()=>SEM_COPY[lang()];
  let semWorker=null,semState='off',semPhase='library',semPercent=null,semNotice='',semLoadTimer=0,semSequence=0;
  const semPending=new Map();
  function updateSemanticUI(){
    const t=semCopy(),busy=semState==='loading',ready=semState==='ready';
    semToggle.textContent=busy?t.loading:ready?t.ready:t.off;semToggle.setAttribute('aria-expanded',String(!semConsent.hidden));semToggle.setAttribute('aria-pressed',String(ready));
    semToggle.disabled=!knowledge||typeof Worker!=='function';
    $('pm-semantic-explain').textContent=t.consent;$('pm-semantic-accept').textContent=t.accept;$('pm-semantic-decline').textContent=t.decline;
    semProgress.setAttribute('aria-label',t.progress);semProgress.hidden=!busy;
    if(busy&&semPhase==='model'&&Number.isFinite(semPercent))semProgress.value=semPercent;else semProgress.removeAttribute('value');
    semStatus.textContent=busy?(semPhase==='model'?t.model+' '+(Number.isFinite(semPercent)?semPercent+'%':'…'):semPhase==='index'?t.index:t.library):ready?t.active:semNotice==='error'?t.error:semNotice==='cancelled'?t.cancelled:t.optional;
  }
  function stopSemantic(failed=false){
    clearTimeout(semLoadTimer);const old=semWorker;semWorker=null;old?.terminate();
    for(const entry of semPending.values()){clearTimeout(entry.timer);if(messages.includes(entry.message))entry.message.intent='unknown'}
    semPending.clear();semState=failed?'error':'off';semNotice=failed?'error':'cancelled';semPhase='library';semPercent=null;semConsent.hidden=true;updateSemanticUI();renderLog();
  }
  function startSemantic(){
    if(semWorker||!knowledge||typeof Worker!=='function')return;
    semConsent.hidden=true;semState='loading';semPhase='library';semPercent=null;semNotice='';updateSemanticUI();
    try{
      const instance=new Worker(new URL('nico-worker.js?v=semantic13',location.href),{type:'module'});semWorker=instance;
      semLoadTimer=setTimeout(()=>{if(semWorker===instance)stopSemantic(true)},300000);
      instance.onerror=()=>{if(semWorker===instance)stopSemantic(true)};
      instance.onmessageerror=()=>{if(semWorker===instance)stopSemantic(true)};
      instance.onmessage=({data})=>{
        if(semWorker!==instance||!data)return;
        if(data.type==='error'){stopSemantic(true);return}
        if(data.type==='progress'&&semState==='loading'){
          semPhase=['library','model','index'].includes(data.phase)?data.phase:'library';semPercent=Number.isFinite(data.percent)?Math.max(0,Math.min(100,data.percent)):null;updateSemanticUI();
        }else if(data.type==='ready'&&semState==='loading'){
          clearTimeout(semLoadTimer);semState='ready';semPercent=null;updateSemanticUI();
        }else if(data.type==='result'&&semState==='ready'){
          const pending=semPending.get(data.id);if(!pending)return;
          clearTimeout(pending.timer);semPending.delete(data.id);
          if(messages.includes(pending.message)){pending.message.intent=knowledgeIntent(knowledge.match(data.scores));renderLog()}
        }
      };
      // Only public fixed index prompts leave this main thread; never sent to any remote service.
      instance.postMessage({type:'init',items:knowledge.prompts.map(item=>item.text)});
    }catch{stopSemantic(true)}
  }
  semToggle.addEventListener('click',()=>{
    if(semWorker){stopSemantic(false);return}
    semConsent.hidden=!semConsent.hidden;updateSemanticUI();
    if(!semConsent.hidden)$('pm-semantic-accept').focus({preventScroll:true});
  });
  $('pm-semantic-accept').addEventListener('click',startSemantic);
  $('pm-semantic-decline').addEventListener('click',()=>{semConsent.hidden=true;updateSemanticUI();semToggle.focus({preventScroll:true})});
  addEventListener('pagehide',()=>{clearTimeout(semLoadTimer);semWorker?.terminate();semWorker=null;for(const entry of semPending.values())clearTimeout(entry.timer);semPending.clear()});
  const BASIC_KNOWLEDGE={about:'about',age:'age',study:'education',experience:'experience',work:'roles',contact:'contact',downloads:'downloads',projects:'projects',hello:'greet',unknown:'unknown'};
  function knowledgeIntent(key){return (Object.hasOwn(BASIC_KNOWLEDGE,key)?BASIC_KNOWLEDGE[key]:null)||(/^(?:p[0-6][it]?|compare:[0-6],[0-6]|skills|location|aiProjects|thanks)$/.test(key||'')?'knowledge:'+key:'unknown')}
  function safeKnowledgeLinks(node,items){
    const pages=new Set([...PROJECTS.map(p=>p.page),'duello.html','index.html']);
    for(const item of items||[]){const [label,page,hash='']=item;
      if(pages.has(page)&&['','download','progetti','about'].includes(hash)){if(hash==='download'&&!PROJECTS.some(p=>p.page===page))continue;appendLink(node,label,localLink(page,hash))}
      else if(page==='mailto:'+PUBLIC_CONTACTS.email||page===PUBLIC_CONTACTS.github)appendLink(node,label,page)
    }
  }
  function eligibleSemantic(text,prediction){
    const s=normalizeQuestion(text);
    if(prediction.reason==='private-or-empty'||PRIVATE_OR_OVERRIDE.test(s)||CLEARLY_OUT_OF_SCOPE.test(s))return false;
    // Conservative scope gate: an unanswered question still needs portfolio, technology, role or known-project context.
    return /\b(nico|nicusor|cheles|portfolio|progett\w*|projects?|app\w*|software|tool\w*|repository|github|csv|dati|data|qa|agent\w*|agenti|ticket|help\s*desk|helpdesk|support\w*|universit\w*|education|study|stud\w*|esam\w*|junior|ruol\w*|role\w*|job\w*|catania|competen\w*|skill\w*|controller|dualsense|pad|opsagent|supportpilot|arena\s*ai|devpulse|senseport|duello|install\w*|scaric\w*|download\w*|test\w*)\b/.test(s);
  }
  function requestSemantic(entry,text,prediction){
    if(semState!=='ready'||!semWorker||semPending.size>=3||!eligibleSemantic(text,prediction))return;
    const id=++semSequence;entry.intent='semantic-pending';
    const timer=setTimeout(()=>{if(semPending.has(id))stopSemantic(true)},20000);
    semPending.set(id,{message:entry,timer});
    try{semWorker.postMessage({type:'query',id,text})}catch{stopSemantic(true)}
  }
  function localChoice(text,forced){
    if(forced)return{intent:forced,prediction:null};
    const prediction=predictIntent(text);
    if(prediction.reason==='private-or-empty')return{intent:'unknown',prediction};
    // Only an explicit follow-up can refer to the immediately preceding answer.
    const previous=messages[messages.length-1]?.intent||'';
    const last=/^knowledge:p([0-5])[it]?$/.exec(previous);
    const question=normalizeQuestion(text);
    // Employment questions are distinct from work on personal projects.
    if(!/\b(progett\w*|projects?|app|software)\b/.test(question) &&
      /\b(mansioni|esperienz\w* (?:di lavoro|lavorativ\w*|professional\w*)|lavori precedenti|ha lavorato|hai lavorato|work experience|professional experience|previous jobs?|previous roles?|job duties|past employment)\b/.test(question)){
      return {intent:'experience',prediction};
    }
    if(last && knowledge){
      const base='knowledge:p'+last[1];
      if(/^(e |and )?(come (lo |la |si |posso )?(installo|installa|scarico|scarica|avvio|avvia)|dove (lo |la |si )?(scarico|scarica|trovo)|quali (sono i )?requisiti( servono)?|how (do i|can i|to) (install|download|run) (it|this)|where can i download it|what are the requirements)$/.test(question))return{intent:base+'i',prediction};
      if(/^(e |and )?(quali (sono i )?(test|limiti|risultati)( ha superato| ha| sono stati fatti)?|che test ha superato|i test|i limiti|what (are its limitations|tests did it pass|are the results))$/.test(question))return{intent:base+'t',prediction};
      if(/^(e |and )?(a cosa serve|come funziona|cosa fa|how does it work|what does it do)$/.test(question))return{intent:base,prediction};
    }
    const detail=knowledge?.direct(text);
    if(detail){
      const specific=/^(?:p[0-5][it]|compare:)/.test(detail);
      const project=/^p[0-6]$/.test(detail);
      const enriched=['skills','location','aiProjects','thanks'].includes(detail);
      if(specific||(project&&(['unknown','projects'].includes(prediction.intent)||prediction.intent.startsWith('project:')))||(enriched&&['unknown','projects','about','roles','education','experience'].includes(prediction.intent)))return{intent:knowledgeIntent(detail),prediction};
    }
    return{intent:prediction.intent,prediction};
  }
  function renderLog(){
    const t=tr();log.replaceChildren();
    for(const m of messages){
      const node=document.createElement('div');node.className='pm-line'+(m.type==='user'?' pm-visitor':'');
      const project=m.intent?.startsWith('project:')?PROJECTS.find(p=>p.id===m.intent.slice(8)):null;
      const detailed=m.intent?.startsWith('knowledge:')&&knowledge?knowledge.answer(m.intent.slice(10),lang()==='en'):null;
      node.textContent=m.type==='user'?m.text:m.intent==='greet'?t.greet:m.intent==='semantic-pending'?semCopy().pending:detailed?detailed.text:project?t.projectLead(project.name):t.answers[m.intent]||t.answers.unknown;
      if(m.type==='answer'){
        const l=t.labels;if(detailed){node.classList.add('pm-link-list');safeKnowledgeLinks(node,detailed.links)}
        if(m.intent==='projects')appendLink(node,l.projects,localLink('index.html','progetti'));
        if(m.intent==='downloads'){node.classList.add('pm-link-list');for(const p of PROJECTS)appendLink(node,p.name,localLink(p.page,'download'))}
        if(m.intent==='about')appendLink(node,l.about,localLink('index.html','about'));
        if(m.intent==='contact'||m.intent==='linkedin'){node.classList.add('pm-link-list');appendLink(node,l.email,'mailto:'+PUBLIC_CONTACTS.email);appendLink(node,l.github,PUBLIC_CONTACTS.github)}
        if(project){node.classList.add('pm-link-list');appendLink(node,l.case+' · '+project.name,localLink(project.page));appendLink(node,l.download,localLink(project.page,'download'))}
      }
      log.append(node);
    }
    log.scrollTop=log.scrollHeight;
  }
  function intentFor(value){return predictIntent(value).intent}
  function updateSend(){sendControl.disabled=!input.value.trim()}
  input.addEventListener('input',updateSend);
  function submit(value,forced){
    const text=String(value).trim().slice(0,240);if(!text)return;
    const chosen=localChoice(text,forced),entry={type:'answer',intent:chosen.intent};
    messages.push({type:'user',text},entry);
    if(messages.length>31){const removed=messages.splice(1,2);for(const[id,pending]of semPending)if(removed.includes(pending.message)){clearTimeout(pending.timer);semPending.delete(id)}}
    if(!forced&&entry.intent==='unknown'&&chosen.prediction)requestSemantic(entry,text,chosen.prediction);
    input.value='';updateSend();renderLog();
    if(!paused&&!reduced.matches)portrait.animate?.([{transform:'translateY(0)'},{transform:'translateY(-3px) rotate(-6deg)'},{transform:'translateY(0)'}],{duration:420,easing:'ease-in-out'})
  }
  $('pm-form').addEventListener('submit',e=>{e.preventDefault();submit(input.value)});
  // Bloom from the visible clicked illustration. Positioning is independent of the two document-anchored scenes.
  const sceneButtons=[avatar,bottomAvatar,roach];
  document.addEventListener('click', event => {
    if ((!opened && !pendingClick) || closing) return;
    const path = event.composedPath();
    if (path.includes(panel) || sceneButtons.some(button => path.includes(button))) return;
    clearTimeout(chatTimer);
    pendingClick = false;
    closePanel(false);
  }, true);
  function setPose(a,pose){if(a.dataset.homePose!==pose)a.dataset.homePose=pose;}
  const artRect=a=>(a===roach?a.querySelector('.pm-roach'):a?.querySelector('.pm-seat-art'))?.getBoundingClientRect()||a?.getBoundingClientRect();
  const originVisible=a=>!!a&&a.offsetParent&&!a.classList.contains('pm-offstage')&&a.getAttribute('aria-hidden')!=='true';
  function stopPanelMotion(){if(panelMotion){panelMotion.onfinish=null;panelMotion.cancel();panelMotion=null}}
  const viewport=window.visualViewport;
  const compactPanel=()=>innerWidth<=610 || (viewport?.scale||1)>1.01 || (viewport?.height||innerHeight)<560;
  function placePanel(source){
    if(compactPanel()){
      const width=viewport?.width||innerWidth, height=viewport?.height||innerHeight;
      const gap=Math.min(12,width*.035), w=Math.min(360,width-2*gap);
      const left=(viewport?.offsetLeft||0)+(innerWidth<=610 ? (width-w)/2 : width-w-gap);
      const bottom=innerHeight-(viewport?.offsetTop||0)-height+gap;
      Object.assign(panel.style,{width:w+'px',maxHeight:Math.min(470,height-2*gap)+'px',
        left:left+'px',right:'auto',top:'auto',bottom:bottom+'px'});
      panel.classList.toggle('pm-narrow',width<315||height<440);panel.classList.toggle('pm-tiny',width<185||height<260);
      return;
    }
    panel.classList.remove('pm-narrow','pm-tiny');
    panel.style.width='';
    const vw=document.documentElement.clientWidth,vh=innerHeight,pad=12,topLimit=Math.min(vh-120,(document.querySelector('header,.detail-header')?.getBoundingClientRect().bottom||52)+12);
    panel.style.maxHeight=Math.max(130,Math.min(vw<=610?470:540,vh-topLimit-pad))+'px';panel.style.left='auto';panel.style.right=pad+'px';panel.style.top='auto';panel.style.bottom=pad+'px';
    const base=panel.getBoundingClientRect(),r=source&&originVisible(source)?artRect(source):null,w=base.width,h=base.height;
    let x,y;
    if(r&&vw>610){x=r.left>w+26?r.left-w-14:r.right+14;if(x+w>vw-pad)x=vw-w-pad;y=r.top+r.height/2-h*.58;}
    else if(r){x=(vw-w)/2;y=r.top>=h+topLimit+12?r.top-h-12:r.bottom+h+12<=vh?r.bottom+12:vh-h-pad;}
    else{x=vw-w-pad;y=vh-h-pad;}
    x=clamp(x,pad,Math.max(pad,vw-w-pad));y=clamp(y,topLimit,Math.max(topLimit,vh-h-pad));
    const bottom=Math.max(pad,vh-y-h);panel.style.left=Math.round(x)+'px';panel.style.right='auto';panel.style.bottom=Math.round(bottom)+'px';
    panel.style.maxHeight=Math.max(130,Math.min(vw<=610?470:540,vh-bottom-topLimit))+'px';
  }
  function sourceTransform(sourceRect,to){
    if(!sourceRect||!to.width||!to.height)return'translate(0px,8px) scale(.96)';
    const dx=sourceRect.left+sourceRect.width/2-(to.left+to.width/2),dy=sourceRect.top+sourceRect.height/2-(to.top+to.height/2);
    const sx=clamp(sourceRect.width/to.width,.07,.35),sy=clamp(sourceRect.height/to.height,.07,.35);
    return 'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')';
  }
  function openPanel(source){
    pendingClick=false;if(dismissed||opened||closing)return;opened=true;origin=source||avatar;const from=artRect(origin);
    stopPanelMotion();panel.classList.remove('pm-closing');panel.inert=false;panel.removeAttribute('aria-hidden');panel.hidden=false;
    for(const a of sceneButtons)a.setAttribute('aria-expanded',String(a===origin));
    updateCopy();placePanel(origin);const to=panel.getBoundingClientRect(),radius=getComputedStyle(panel).borderTopLeftRadius;panel.dataset.origin=origin.id;panel.dataset.transition='open';panel.dataset.originX=String(Math.round(from.left+from.width/2));panel.dataset.originY=String(Math.round(from.top+from.height/2));
    if(!reduced.matches&&!paused&&panel.animate&&compactPanel()){
      panelMotion=panel.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
        {duration:205,easing:'cubic-bezier(.2,.8,.2,1)'});
      panelMotion.onfinish=()=>{panelMotion=null;panel.dataset.transition='idle'};
    }else if(!reduced.matches&&!paused&&panel.animate){panelMotion=panel.animate([{opacity:.12,transform:sourceTransform(from,to),borderRadius:'30px'},{offset:.76,opacity:1,transform:'translate(0px,0px) scale(1.015,.997)',borderRadius:radius},{opacity:1,transform:'none',borderRadius:radius}],{duration:340,easing:'cubic-bezier(.18,.92,.28,1)',fill:'both'});panelMotion.onfinish=()=>{stopPanelMotion();panel.dataset.transition='idle'}}
    else panel.dataset.transition='idle';
    $('pm-heading').focus({preventScroll:true});render();
  }
  function closePanel(restoreFocus=true){
    if(!opened||closing)return;if(semState==='loading')stopSemantic(false);closing=true;const source=origin,valid=originVisible(source),sourceRect=valid?artRect(source):null;
    const fromTransform=getComputedStyle(panel).transform,fromOpacity=getComputedStyle(panel).opacity;stopPanelMotion();const to=panel.getBoundingClientRect();
    for(const a of sceneButtons)a.setAttribute('aria-expanded','false');panel.classList.add('pm-closing');panel.inert=true;panel.dataset.transition='close';
    if(restoreFocus&&!dismissed&&valid)source.focus({preventScroll:true});
    function finish(){stopPanelMotion();panel.hidden=true;panel.classList.remove('pm-closing');panel.removeAttribute('aria-hidden');panel.dataset.transition='idle';opened=false;closing=false;origin=null;render()}
    if(!reduced.matches&&!paused&&panel.animate&&compactPanel()){
      panelMotion=panel.animate([{opacity:fromOpacity,transform:fromTransform},{opacity:0,transform:'translateY(8px)'}],{duration:135,easing:'ease-out'});
      panelMotion.onfinish=finish;
    }else if(!reduced.matches&&!paused&&panel.animate){panelMotion=panel.animate([{opacity:fromOpacity,transform:fromTransform==='none'?'none':fromTransform},{opacity:0,transform:sourceRect?sourceTransform(sourceRect,to):'translate(0px,7px) scale(.96)'}],{duration:sourceRect?245:145,easing:'cubic-bezier(.45,.02,.8,.40)',fill:'both'});panelMotion.onfinish=finish}
    else finish();
  }
  function activate(source,e){
    if(closing||pendingClick)return;if(opened){closePanel();return}if(e.detail===0||paused||reduced.matches){openPanel(source);return}
    pendingClick=true;const fromBottom=source===bottomAvatar||source===roach,now=performance.now();
    // Fixed pose changes only; cursor proximity and repeated input never move or restart the figure.
    if(fromBottom){forcedPushUntil=now+650;bottomScene.classList.add('pm-roach-nudge');setPose(bottomAvatar,'push')}
    else{forcedWaveUntil=now+650;setPose(avatar,'wave')}
    clearTimeout(chatTimer);chatTimer=setTimeout(()=>openPanel(source),compactPanel()?0:120);
  }  for(const a of sceneButtons)a.addEventListener('click',e=>activate(a,e));$('pm-close').addEventListener('click',()=>closePanel());  $('pm-hide').addEventListener('click',()=>{dismissed=true;pendingClick=false;clearTimeout(chatTimer);if(semWorker)stopSemantic(false);closePanel(false);restore.hidden=false;restore.focus({preventScroll:true});render()});
  restore.addEventListener('click',()=>{dismissed=false;restore.hidden=true;render();const a=active==='bottom'?bottomAvatar:active==='top'?avatar:null;if(a)a.focus({preventScroll:true})});
  pauseButton.addEventListener('click',()=>{if(!reduced.matches){paused=!paused;updateCopy();render()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened&&!document.body.classList.contains('video-open')&&!document.querySelector('#about-drawer[open]')){e.preventDefault();closePanel()}});
  let oldLang=lang();new MutationObserver(()=>{if(lang()!==oldLang){oldLang=lang();updateCopy();render()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});reduced.addEventListener?.('change',()=>{updateCopy();render()});
  const clamp=(n,l,u)=>Math.max(l,Math.min(u,n));
  // Document coordinates scroll natively, including during pinch-zoom.
  let topNear=true,bottomNear=true;
  function place(a,x,y){
    const px=Math.round(x+scrollX),py=Math.round(y+scrollY);
    a.style.transform='translate3d('+px+'px,'+py+'px,0)';
    a.dataset.worldX=px;a.dataset.worldY=py;
  }
  function setVisible(a,show){a.classList.toggle('pm-offstage',!show);a.classList.toggle('pm-suspended',!show||paused||reduced.matches||opened);a.tabIndex=show?0:-1;a.setAttribute('aria-hidden',String(!show))}
  function render(){scheduled=0;const v=contact.getBoundingClientRect(),bw=avatar.offsetWidth||64,bh=avatar.offsetHeight||76,
    t={x:v.left+(v.width-bw)/2,y:v.top-bh-4,w:bw,h:bh+17},
    r=about.getBoundingClientRect(),w=innerWidth<=610?42:52,h=innerWidth<=610?54:62,sceneW=w+40,
    b={x:clamp(r.right-sceneW-15,r.left+8,document.documentElement.clientWidth-sceneW-6),y:r.top-h-4,w:sceneW,h:h+16};
    const tv=!dismissed&&topNear&&v.bottom>0&&v.top<innerHeight+100,
      bv=!dismissed&&bottomNear&&r.bottom>0&&r.top<innerHeight+100,old=active;
    // Never two copies in one viewport. Preserve the active identity until it leaves the viewport.
    if(active==='top'&&!tv||active==='bottom'&&!bv)active='';
    if(!active)active=tv?'top':bv?'bottom':'';
    if(document.hidden||document.body.classList.contains('video-open')||document.querySelector('#about-drawer[open]'))active='';
    const showTop=active==='top',showBottom=active==='bottom';layer.dataset.activeScene=active||'none';
    place(avatar,t.x,t.y);place(bottomScene,b.x,b.y);
    setVisible(avatar,showTop);setVisible(bottomAvatar,showBottom);roach.tabIndex=showBottom?0:-1;roach.setAttribute('aria-hidden',String(!showBottom));bottomScene.hidden=!showBottom;bottomScene.classList.toggle('pm-suspended',!showBottom||paused||reduced.matches);
    if(old!==active){lastTick=performance.now()}
    if(active&&!opened&&!paused&&!reduced.matches&&!document.hidden){if(!timer){lastTick=performance.now();timer=setTimeout(pulse,180)}}else{clearTimeout(timer);timer=0;if(reduced.matches){setPose(avatar,'idle');setPose(bottomAvatar,'idle');bottomScene.classList.remove('pm-roach-nudge')}}
  }
  function pulse(){timer=0;if(!active||paused||reduced.matches||document.hidden)return;let now=performance.now();elapsed[active]+=Math.min(.3,(now-lastTick)/1000);lastTick=now;
    if(active==='top'){const t=elapsed.top%24;const pose=now<forcedWaveUntil||t<1.4?'wave':t<2.1?'idle':t<18.9?'seated':t<20.1?'look':t<21.7?'stretch':t<23?'coffee':t<23.8?'reposition':'idle';setPose(avatar,pose)}
    else{const t=elapsed.bottom%8.5,nudge=now<forcedPushUntil||(t>3.6&&t<4.4);setPose(bottomAvatar,nudge?'push':'idle');bottomScene.classList.toggle('pm-roach-nudge',nudge)}
    timer=setTimeout(pulse,180);
  }
  function schedule(){if(!scheduled)scheduled=requestAnimationFrame(render)}
  let panelFrame=0;
  function resizePanel(){
    if(!opened||closing||panelFrame)return;
    panelFrame=requestAnimationFrame(()=>{
      panelFrame=0;
      if(!opened||closing)return;
      stopPanelMotion();placePanel(origin);panel.dataset.transition='idle';
    });
  }
  if('IntersectionObserver' in window){
    const scenes=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.target===contact)topNear=entry.isIntersecting;
        else bottomNear=entry.isIntersecting;
      }
      schedule();
    },{rootMargin:'0px 0px 100px 0px'});
    scenes.observe(contact);scenes.observe(about);
  }else addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',()=>{schedule();resizePanel()},{passive:true});
  viewport?.addEventListener('resize',resizePanel,{passive:true});
  viewport?.addEventListener('scroll',resizePanel,{passive:true});
  document.addEventListener('visibilitychange',schedule);
  new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']});
  const drawer=document.querySelector('#about-drawer');if(drawer)new MutationObserver(schedule).observe(drawer,{attributes:true,attributeFilter:['open','hidden']});
  const layout=document.querySelector('.showcase-layout');if(layout&&window.ResizeObserver)new ResizeObserver(schedule).observe(layout);
  if(window.ResizeObserver){
    const sizes=new ResizeObserver(schedule);
    sizes.observe(document.querySelector('.hero'));sizes.observe(contact);sizes.observe(about);
  }
  if(document.fonts?.ready)document.fonts.ready.then(schedule);
  updateCopy();render();
})();