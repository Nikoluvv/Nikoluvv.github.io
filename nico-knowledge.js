// Verified bilingual answers. No model output is used as a statement about Nico.
window.NicoKnowledge = (() => {
  const projects = [
    ['OpsAgent Studio','opsagent',/\b(?:ops ?agent|agenti operativi|procedure operative)\b/,
      'Consulta procedure locali, analizza misure e prepara una bozza di ticket con le fonti. Una persona decide se procedere. Usa Python, SQLite e ricerca testuale, senza LLM.',
      'It searches local procedures, analyzes measurements and drafts a ticket with sources for human review. It uses Python, SQLite and text retrieval, without an LLM.',
      'Estrai il sorgente v0.1, leggi README.md e avvia python server.py con Python 3.10+. Usa il server solo in locale. Testato su Linux, non ancora su Windows.',
      'Extract the v0.1 source, read README.md and run python server.py with Python 3.10+. Keep the server local. Tested on Linux, not yet on Windows.',
      'Ha superato 22 test su 22. La demo usa dati sintetici e non invia richieste a terzi.',
      'All 22 tests passed. The demo uses synthetic data and does not send requests to third parties.'],
    ['SupportPilot','supportpilot',/\b(?:support ?pilot|service desk|diagnosi guidata|gestione ticket)\b/,
      'Organizza ticket IT, guida la diagnosi e archivia le soluzioni. Integra C#, ASP.NET Core, SQLite, React, TypeScript e Python.',
      'It organizes IT tickets, guides troubleshooting and archives solutions. It combines C#, ASP.NET Core, SQLite, React, TypeScript and Python.',
      'Estrai lo ZIP v0.2.0 e segui README.md. Servono SDK .NET 10 e Python 3. Il primo ripristino NuGet richiede internet. Testato su Linux, non ancora su Windows.',
      'Extract v0.2.0 and follow README.md. You need .NET 10 SDK and Python 3. The first NuGet restore requires internet. Tested on Linux, not yet on Windows.',
      'Ha superato 32 controlli HTTP di integrazione. I quattro ticket della demo sono fittizi. Non è un sistema in produzione.',
      'It passed 32 HTTP integration checks. The four demo tickets are fictional. It is not a production system.'],
    ['Industrial QA Lab','industrial-qa-lab',/\b(?:industrial(?: qa)?|qa ?lab|csv|anomalie|anomalies|controllo qualita)\b/,
      'Analizza misure CSV, segnala anomalie e valuta modelli predittivi con Python, NumPy e scikit-learn.',
      'It analyzes CSV measurements, flags anomalies and evaluates predictive models with Python, NumPy and scikit-learn.',
      'Estrai il sorgente v1.0.1, segui README.md e installa NumPy e scikit-learn con pip per Python 3.12.',
      'Extract the v1.0.1 source, follow README.md and install NumPy and scikit-learn with pip for Python 3.12.',
      '25 test di logica e API e 8 verifiche nel browser. Il campione ha 240 righe sintetiche. Un’anomalia non dimostra un difetto.',
      '25 logic and API tests and 8 browser checks. The sample contains 240 synthetic rows. An anomaly does not prove a defect.'],
    ['ArenaAI Studio','arenaai',/\b(?:arena ?ai|arena|addestramento|checkpoint|game agents)\b/,
      'È un laboratorio Windows in sviluppo per addestrare agenti in simulatori di gioco locali. Usa Python e C++ e consente di confrontare strategie tramite partite di valutazione.',
      'This Windows research prototype trains agents in local game simulators. It uses Python and C++ and compares strategies in evaluation matches.',
      'Per la versione 0.10.1 UI1 servono Windows x64, .NET Framework 4.8 e WebView2. Estrai lo ZIP e leggi README-DESKTOP.txt prima di usare Configura ambiente.cmd. Il setup non è firmato.',
      'Version 0.10.1 UI1 requires Windows x64, .NET Framework 4.8 and WebView2. Extract the ZIP and read README-DESKTOP.txt before using Configura ambiente.cmd. Setup is unsigned.',
      'Il portfolio documenta quattro giochi e 25 test UI1 superati. Il prototipo usa simulatori indipendenti, senza automatizzare il client ufficiale.',
      'The portfolio documents four games and 25 passing UI1 tests. It uses independent simulators without automating the official client.'],
    ['DevPulse','devpulse',/\b(?:dev ?pulse|repository|repositories|repo|community|github api|progetti (?:open source )?su github|github projects|cercare (?:su )?github)\b/,
      'Aiuta a trovare e confrontare fino a tre repository GitHub con dati delle API pubbliche. Usa React, TypeScript e Node.js. La community è una demo locale.',
      'It helps find and compare up to three GitHub repositories with public API data. It uses React, TypeScript and Node.js. Community is a local demo.',
      'Su Windows installa Node.js 22.12 o successivo, estrai lo ZIP 0.4.0 e apri Avvia-DevPulse.bat nella cartella devpulse.',
      'On Windows, install Node.js 22.12 or later, extract the 0.4.0 ZIP and launch Avvia-DevPulse.bat in the devpulse folder.',
      'Usa dati reali di GitHub. I dati dei commit hanno limiti di campionamento e la community funziona in locale.',
      'It uses real GitHub data. Commit statistics have sampling limits and Community runs locally.'],
    ['SensePort','senseport',/\b(?:sense ?port|dualsense|controller|xinput|gamepad|joystick|ps5)\b/,
      'È un’utilità Windows in C# che traduce i comandi del DualSense in quelli di un controller Xbox 360 virtuale tramite XInput. Supporta USB e Bluetooth.',
      'This C# utility for Windows maps DualSense inputs to a virtual Xbox 360 controller through XInput. It supports USB and Bluetooth.',
      'La versione 1.5.0.1 richiede Windows 10 o 11 x64. Estrai lo ZIP e consulta Guida.txt. L’eseguibile non è firmato e i driver vanno installati a parte.',
      'Version 1.5.0.1 requires Windows 10 or 11 x64. Extract the ZIP and read Guida.txt. The executable is unsigned and drivers are separate.',
      'Per questa versione non sono documentati test su hardware reale. Le schermate mostrano l’interfaccia, senza garanzia per ogni gioco.',
      'There are no documented hardware tests for this release. Screenshots show the UI and do not guarantee compatibility with every game.'],
    ['Duello in camera','duello',/\b(?:duello|duel|scarafaggio|cockroach|corto|video|anime|mascotte|mascot)\b/,
      'È il corto anime di 44 secondi ambientato nella stanza di Nico. Il protagonista affronta uno scarafaggio. Ha ispirato la mascotte del sito. Puoi guardarlo nella pagina dedicata.',
      'Bedroom Duel is a 44-second anime short set in Nico’s room. His encounter with a cockroach inspired the site mascot. You can watch the film on its page.']
  ];
  const facts = {
    about:['Nicusor Cheles, detto Nico, vive in provincia di Catania. Ha svolto attività di help desk e cerca un ruolo junior stabile nell’IT. Realizza progetti personali con sviluppo assistito dall’IA.',
      'Nicusor Cheles, or Nico, is based in the province of Catania. He has help desk experience and is seeking a stable junior IT role. He builds personal projects with AI-assisted development.'],
    study:['Nico ha frequentato per due anni l’Università di Catania nell’area Matematica e Informatica, sostenendo alcuni esami. Il profilo non indica una laurea.',
      'Nico attended the University of Catania for two years in Mathematics and Computer Science and took several exams. His profile does not list a degree.'],
    experience:['Nico ha svolto attività di help desk. In SupportPilot ha sperimentato la gestione dei ticket e la diagnosi guidata con esempi fittizi. I progetti del portfolio sono personali.',
      'Nico has help desk experience. In SupportPilot he explored ticket management and guided troubleshooting with fictional examples. The portfolio projects are personal work.'],
    work:['Nico cerca un’opportunità junior stabile in supporto IT, QA, sviluppo software, web o IA. Puoi scrivergli a chelesnicu03@gmail.com per discutere un ruolo.',
      'Nico is looking for a stable junior role in IT support, QA, software, web development or AI. Contact him at chelesnicu03@gmail.com to discuss an opportunity.'],
    skills:['I progetti personali del portfolio usano Python per dati e IA, C# per SensePort e SupportPilot, React e TypeScript per DevPulse e SupportPilot, C++ per ArenaAI e SQLite per OpsAgent e SupportPilot.',
      'The personal portfolio projects use Python for data and AI, C# for SensePort and SupportPilot, React and TypeScript for DevPulse and SupportPilot, C++ for ArenaAI and SQLite for OpsAgent and SupportPilot.'],
    contact:['Puoi scrivere a Nico all’indirizzo pubblico chelesnicu03@gmail.com.','You can reach Nico at his public email address, chelesnicu03@gmail.com.'],
    age:['Nel profilo Nico indica 23 anni.','Nico lists his age as 23 in his profile.'],
    location:['Nico vive in provincia di Catania, in Sicilia.','Nico is based in the province of Catania, Sicily.'],
    aiProjects:['Per gli agenti che imparano a giocare guarda ArenaAI. OpsAgent usa classificazione e ricerca testuale, Industrial QA Lab valuta modelli predittivi e SupportPilot classifica ticket IT.',
      'ArenaAI trains game agents. OpsAgent uses classification and text search, Industrial QA Lab evaluates prediction models and SupportPilot classifies IT tickets.'],
    projects:['Ci sono sei progetti tecnici scaricabili e un corto. Per il supporto IT guarda SupportPilot, per i dati Industrial QA Lab, per gli agenti OpsAgent e ArenaAI, per il web DevPulse e per il DualSense SensePort.',
      'There are six downloadable technical projects and one short film. Try SupportPilot for IT support, Industrial QA Lab for data, OpsAgent and ArenaAI for agents, DevPulse for the web and SensePort for DualSense.'],
    downloads:['Ogni scheda tecnica include uno ZIP. Scegli il progetto per leggere requisiti e istruzioni. Duello in camera si guarda online.',
      'Each technical project includes a ZIP. Pick a project for requirements and instructions. Bedroom Duel is available to watch online.'],
    hello:['Ciao! Posso parlarti di Nico e dei suoi progetti. Prova a chiedermi “Quali tecnologie usa?” oppure “Come installo SensePort?”.',
      'Hi! I can tell you about Nico and his work. Try “What technologies does he use?” or “How do I install SensePort?”'],
    thanks:['Prego! Se vuoi approfondire un progetto, chiedimi come funziona o quali test sono stati fatti.','You’re welcome! Ask me how a project works or which tests were run.'],
    unknown:['Posso rispondere solo con informazioni pubblicate su Nico e sul portfolio. Prova con il nome di un progetto, gli studi, le competenze o i contatti.',
      'I can only answer from published information about Nico and his portfolio. Try a project name, education, skills or contact information.']
  };
  const examples = {
    study:['Che percorso di studi ha fatto Nico?','Qual è la sua formazione universitaria?','What is his educational background?'],
    work:['Che carriera vorrebbe intraprendere?','What positions is Nico open to?','Quali sono i suoi obiettivi professionali?'],
    skills:['Che cosa sa fare Nico?','Qual è il suo bagaglio tecnico?','Which programming languages does he know?'],
    experience:['Quali mansioni ha svolto in passato?','What professional experience does Nico have?'],
    contact:['Come posso mettermi in comunicazione con lui?','How can I reach him?'],
    about:['Mi racconti qualcosa di Nicusor?','Tell me about Nico'],
    location:['Di dove è originario Nico?','Where is Nico based?'],
    projects:['Che cosa ha realizzato Nico?','Show me his work'],
    downloads:['Dove trovo i pacchetti da provare?','Where do I download the applications?'],
    p0:['Quale app consulta procedure e prepara richieste operative?','Search procedures and draft tickets'],
    p1:['Quale app organizza le richieste di assistenza informatica?','Which project helps manage IT support requests?'],
    p2:['C’è uno strumento per trovare valori fuori norma nelle misurazioni?','Which project identifies unusual measurements?'],
    p3:['Quale progetto insegna ai bot a giocare?','Where can I train game agents?'],
    p4:['Quale app aiuta a trovare progetti open source su GitHub?','Which tool compares GitHub projects?'],
    p5:['Come uso il pad della PlayStation su PC?','Which project lets me play on a PC with a PlayStation controller?'],
    p6:['Dove vedo il filmato di Nico?','Where can I watch the short film?'],
    age:['Quanti anni ha Nico?','How old is Nico?'],
    aiProjects:['Quali progetti usano intelligenza artificiale?','Which projects explore artificial intelligence?'],
    p0i:['Come installo OpsAgent Studio?','How do I run OpsAgent Studio?'],p0t:['Quali verifiche ha superato OpsAgent?','What are the tested results and limits of OpsAgent?'],
    p1i:['Come avvio SupportPilot?','What are SupportPilot installation requirements?'],p1t:['Quali test e limiti ha SupportPilot?','What are SupportPilot test results and limitations?'],
    p2i:['Come si installa Industrial QA Lab?','How do I run Industrial QA Lab?'],p2t:['Quali risultati ha il campione QA?','What evaluation results and limitations are documented for QA Lab?'],
    p3i:['Come installo ArenaAI Studio?','What does ArenaAI require on Windows?'],p3t:['Quali simulatori e verifiche usa ArenaAI?','What tests and limitations does ArenaAI have?'],
    p4i:['Come avvio DevPulse?','How do I install and launch DevPulse?'],p4t:['Quali limiti dei dati GitHub e community ha DevPulse?','What are the DevPulse data and community limitations?'],
    p5i:['Come installo il software del controller DualSense?','How do I install SensePort on Windows?'],p5t:['SensePort è testato su un controller reale?','What hardware compatibility tests are documented for SensePort?']
  };
  const prompts=Object.entries(examples).flatMap(([key,list])=>list.map(text=>({key,text})));
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9+#]+/g,' ').trim();
  // Only explicit local requests for approved detailed topics. No stale project context.
  function direct(text){
    const s=normalize(text);
    const ids=projects.map((p,i)=>p[2].test(s)?i:-1).filter(i=>i>=0);
    const install=/\b(install\w*|avvi\w*|download\w*|scaric\w*|zip|requisit\w*|requirements?|run|setup|driver\w*|linux|windows|version\w*)\b/.test(s);
    const tests=/\b(test\w*|prove|verific\w*|limiti|limitazioni|limitations|results|risultat\w*|compatibil\w*|affidabile|funziona davvero)\b/.test(s);
    const compare=/\b(confront\w*|differenz\w*|compar\w*|versus|vs|difference\w*)\b/.test(s);
    const generalDownloads=/\b(tutti|tutte|all|lista|list|elenco)\b/.test(s)&&install;
    if(generalDownloads)return null;
    if(ids.length>1&&compare)return'compare:'+ids.slice(0,2).join(',');
    if(ids.length===1){const id=ids[0];if(id===6)return'p6';if(install)return'p'+id+'i';if(tests)return'p'+id+'t';return'p'+id}
    if(/\b(competenz\w*|linguagg\w*|tecnologi\w*|stack|skills?|programming\s+languages?|technolog\w*)\b/.test(s)&&!/\b(password|secret|private)\b/.test(s))return'skills';
    if(/\b(provincia|catania|sicilia|sicily|location|based|di dove|dove cerca|where.*based)\b/.test(s))return'location';
    if(/\b(progett\w*|projects?|app)\b/.test(s)&&/\b(ai|ia|intelligenza artificiale|machine learning)\b/.test(s))return'aiProjects';
    if(/^(grazie|thanks|thank you)\b/.test(s))return'thanks';
    return null;
  }
  function match(scores){
    if(!Array.isArray(scores)||scores.length!==prompts.length||scores.some(s=>!Number.isFinite(s)||s< -1.01||s>1.01))return'unknown';
    const best={};scores.forEach((value,i)=>{const key=prompts[i].key;best[key]=Math.max(best[key]??-1,value)});
    const sorted=Object.entries(best).sort((a,b)=>b[1]-a[1]);const [key,score]=sorted[0]||['unknown',-1],second=sorted[1]?.[1]??-1;
    return score>=.60&&score-second>=.055?key:'unknown';
  }  function answer(key,en){
    const i=Number(en),links=[];
    function project(id,kind){
      const p=projects[id],start=kind==='i'?5:kind==='t'?7:3;
      links.push([p[0]+(kind==='i'?' · Download':''),p[1]+'.html',kind==='i'?'download':'']);
      return p[0]+' — '+p[start+i];
    }
    let text;
    if(/^p\d/.test(key))text=project(+key[1],key[2]);
    else if(key.startsWith('compare:'))text=key.slice(8).split(',').map(id=>project(+id)).join('\n\n');
    else {
      text=(facts[key]||facts.unknown)[i];
      if(key==='downloads')projects.slice(0,6).forEach(p=>links.push([p[0],p[1]+'.html','download']));
      if(key==='aiProjects')[3,0,2,1].forEach(id=>links.push([projects[id][0],projects[id][1]+'.html']));
      if(key==='projects'||key==='skills')links.push([en?'See projects':'Vai ai progetti','index.html','progetti']);
      if(['experience','study','location','age','about'].includes(key))links.push(['About Me','index.html','about']);
      if(['work','contact'].includes(key)){links.push(['chelesnicu03@gmail.com','mailto:chelesnicu03@gmail.com']);links.push(['GitHub · Nikoluvv','https://github.com/Nikoluvv'])}
    }
    return {text,links};
  }
  return Object.freeze({answer,direct,match,prompts:Object.freeze(prompts)});
})();
