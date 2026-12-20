const $=s=>document.querySelector(s), todayKey=()=>new Date().toLocaleDateString('sv-SE');
const KEY='itil-quiz-v1';let state;try{state=JSON.parse(localStorage.getItem(KEY))||{mastered:[],daily:{}}}catch{state={mastered:[],daily:{}}}if(!state.daily)state.daily={};
state.mastered=(state.mastered||[]).map(k=>k.includes('::')?k:(QUESTIONS.find(q=>q.term===k)?QUESTIONS.find(q=>q.term===k).term+'::'+QUESTIONS.find(q=>q.term===k).definition:k));
const norm=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const tagsFor=x=>{const s=norm(x.term+' '+x.definition),tags=[];const groups={experience:['doswiad','ux','cx','dex','epizod','sygnal','antycypac','percepc','ewaluac','emocj'],incident:['incydent','problem','blad','awaria','obejscie','znany blad','zdarzen','zgloszen','wniosek o usluge'],change:['zmian','wdrozen','wydan','rfc','zatwierdzajac','harmonogram zmian','konfigurac'],configuration:['konfigurac','cmdb','cms','element konfiguracji','zapis konfiguracji'],service:['uslug','service desk','swiadczen','konsument uslug','oferta uslug','s poziom'],measurement:['metryk','kpi','miara','wydajnosc','cel','wartosc docelowa','dashboard','pomiar'],data:['dane','informacj','baza','telemetri','sygnal numerycz','sygnal narracyj'],continuity:['ciaglosc','odzyskiwan','rto','rpo','dostepnosc','odpornosc','katastrof'],delivery:['strumien wartosc','dostarcz','proces','wdrozen','wydan','praktyk'],experience_data:['doswiad','sygnal','epizod','przechwytywan','interpretac'],technology:['cyfrow','technolog','ai','oprogramow','system','chmur','infrastruktur','kod'],governance:['zarzadz','strateg','polityk','ryzyk','nadzor','zgodnosc','wymiar'],testing:['testowan','walidac','weryfikac','kryteria akceptac','jakosc']};for(const [k,words] of Object.entries(groups))if(words.some(w=>s.includes(w)))tags.push(k);return tags};
const stop=new Set('oraz który która które jako przez tego tej tych tym dla jest są być może można takie tego jego jej ich się lub oraz aby jak co do na od po w z za pod nad bez przy oraz nie to ten ta te ich lub'.split(' '));
const stem=t=>t.length>6?t.replace(/(owego|owej|owej|owych|owymi|ami|ach|enie|enia|enie|owej|owo|emu|ego|ej|om|ów|ie|ia|em|ą|ę|y|a|e|i|u)$/,''):t;
const words=s=>new Set(norm(s).replace(/[^a-z0-9 ]/g,' ').split(/\s+/).map(stem).filter(t=>t.length>3&&!stop.has(t)));
const tagged=QUESTIONS.map(q=>({...q,tags:tagsFor(q),termWords:words(q.term),allWords:words(q.term+' '+q.definition)}));
const idf=new Map();for(const q of tagged)for(const w of q.allWords)idf.set(w,(idf.get(w)||0)+1);for(const [w,n] of idf)idf.set(w,Math.log(1+tagged.length/(1+n)));
const overlap=(a,b)=>{let hit=0,aa=0,bb=0;for(const w of a){let v=idf.get(w)||.3;aa+=v*v;if(b.has(w))hit+=v*v}for(const w of b){let v=idf.get(w)||.3;bb+=v*v}return aa&&bb?hit/Math.sqrt(aa*bb):0};
let order=[],cursor=0,current=null,answered=false,round=0;
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function beginRound(){order=shuffle([...Array(QUESTIONS.length).keys()]);cursor=0;round++}
beginRound();
function distractors(q){const pool=tagged.filter(x=>x.definition!==q.definition&&x.term!==q.term);const ranked=pool.map(x=>{const term=overlap(q.termWords,x.termWords),all=overlap(q.allWords,x.allWords),shared=q.tags.filter(t=>x.tags.includes(t)).length;return{x,score:term*5+all*2.4+shared*.55}}).filter(v=>v.score>.12).sort((a,b)=>b.score-a.score);let chosen=[];const tiers=[ranked.slice(0,5),ranked.slice(5,16),ranked.slice(16,34)];for(const tier of tiers){const available=tier.filter(v=>!chosen.some(c=>c.term===v.x.term));if(available.length){const top=available.slice(0,Math.min(available.length,6));chosen.push(top[Math.floor(Math.random()*top.length)].x)}}while(chosen.length<3){const candidates=pool.filter(x=>!chosen.some(y=>y.term===x.term)&&x.tags.some(t=>q.tags.includes(t)));if(!candidates.length)break;chosen.push(candidates[Math.floor(Math.random()*candidates.length)])}while(chosen.length<3){const candidates=pool.filter(x=>!chosen.some(y=>y.term===x.term));chosen.push(candidates[Math.floor(Math.random()*candidates.length)])}return chosen}
function show(){if(cursor>=order.length){beginRound()}current=tagged[order[cursor]];answered=false;$('#term').textContent=current.term;$('#questionNo').textContent=String(cursor+1).padStart(2,'0')+' / '+QUESTIONS.length;$('#cycleText').textContent=`Losowa kolejność · runda ${round}`;$('#feedback').textContent='';$('#feedback').className='feedback';$('#next').hidden=true;let opts=shuffle([{definition:current.definition,correct:true},...distractors(current).map(x=>({definition:x.definition,correct:false}))]);let letters=['A','B','C','D'];let el=$('#answers');el.innerHTML='';opts.forEach((o,i)=>{let b=document.createElement('button');b.className='answer';b.dataset.correct=o.correct?'true':'false';b.innerHTML=`<span class="letter">${letters[i]}</span><span></span>`;b.querySelector('span:last-child').textContent=o.definition;b.onclick=()=>choose(b,opts);el.appendChild(b)})}
function choose(btn,opts){
 if(answered)return;
 answered=true;
 const ok=btn.dataset.correct==='true';
 const buttons=[...$('#answers').children];
 buttons.forEach((b,i)=>{b.disabled=true;if(opts[i].correct)b.classList.add('correct')});
 if(!ok)btn.classList.add('wrong');
 $('#next').hidden=false;
 const masterKey=current.term+'::'+current.definition;
 if(ok){if(!state.mastered.includes(masterKey))state.mastered.push(masterKey)}
 else{state.mastered=state.mastered.filter(key=>key!==masterKey)}
 const k=todayKey();state.daily[k]=(state.daily[k]||0)+1;
 localStorage.setItem(KEY,JSON.stringify(state));renderStats();
}

function renderStats(){let master=state.mastered.length;$('#totalLabel').textContent=`· ${QUESTIONS.length} haseł`;$('#mastered').textContent=master;$('#remaining').textContent=Math.max(0,QUESTIONS.length-master);$('#masteryPercent').textContent=Math.round(100*master/QUESTIONS.length)+'%';let today=state.daily[todayKey()]||0;$('#today').textContent=today;let now=new Date(),dow=(now.getDay()+6)%7,mon=new Date(now);mon.setDate(now.getDate()-dow);let dayNames=['Pn','Wt','Śr','Cz','Pt','So','Nd'];let week=0,days=[];for(let i=0;i<7;i++){let d=new Date(mon);d.setDate(mon.getDate()+i);let key=d.toLocaleDateString('sv-SE'),v=state.daily[key]||0;week+=v;days.push({name:dayNames[i],v,today:key===todayKey()})}$('#weekTotal').textContent=week+' w tym tygodniu';let max=Math.max(5,...days.map(d=>d.v));$('#week').innerHTML=days.map(d=>`<div class="day"><div class="bar-wrap"><div class="bar ${d.v?'has':''} ${d.today?'todaybar':''}" style="height:${Math.max(3,38*d.v/max)}px"></div></div><div class="day-count">${d.v||''}</div><div class="day-name ${d.today?'todayname':''}">${d.name}</div></div>`).join('');let last7=0,prev7=0;for(let i=0;i<14;i++){let d=new Date();d.setDate(d.getDate()-i);let v=state.daily[d.toLocaleDateString('sv-SE')]||0;if(i<7)last7+=v;else prev7+=v}$('#trendTitle').textContent=last7?'Ostatnie 7 dni: '+last7+' odpowiedzi':'Twój rytm nauki';$('#trendDetail').textContent=last7?`Poprzednie 7 dni: ${prev7} odpowiedzi. ${last7>prev7?'Trend wzrostowy — więcej odpowiedzi niż w poprzednim tygodniu.':last7<prev7?'Mniej odpowiedzi niż w poprzednim tygodniu.':'Wynik taki sam jak w poprzednim tygodniu.'}`:'Odpowiedz na kilka pytań, aby zobaczyć trend.';$('#trend').textContent='odpowiedzi dziś'}
function renderStats(){
 const master=state.mastered.length;
 $('#totalLabel').textContent=`· ${QUESTIONS.length} haseł`;
 $('#mastered').textContent=master;
 $('#remaining').textContent=Math.max(0,QUESTIONS.length-master);
 $('#remainingCopy').textContent=Math.max(0,QUESTIONS.length-master);
 $('#masteryPercent').textContent=Math.round(100*master/QUESTIONS.length)+'%';
 const today=state.daily[todayKey()]||0;$('#today').textContent=today;$('#trend').textContent='odpowiedzi';
 const now=new Date(),dow=(now.getDay()+6)%7,mon=new Date(now);mon.setDate(now.getDate()-dow);
 const names=['Pn','Wt','Śr','Cz','Pt','So','Nd'];let week=0,days=[];
 for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const key=d.toLocaleDateString('sv-SE'),v=state.daily[key]||0;week+=v;days.push({name:names[i],v,today:key===todayKey()})}
 $('#weekTotal').textContent=week+' w tym tygodniu';const max=Math.max(5,...days.map(d=>d.v));
 $('#week').innerHTML=days.map(d=>`<div class="day"><div class="bar-wrap"><div class="bar ${d.v?'has':''} ${d.today?'todaybar':''}" style="height:${Math.max(3,38*d.v/max)}px"></div></div><div class="day-count">${d.v||''}</div><div class="day-name ${d.today?'todayname':''}">${d.name}</div></div>`).join('');
 let recent=0,previous=0;for(let i=0;i<14;i++){const d=new Date();d.setDate(d.getDate()-i);const v=state.daily[d.toLocaleDateString('sv-SE')]||0;if(i<7)recent+=v;else previous+=v}
 $('#trendTitle').textContent='Ostatnie 7 dni';$('#trendDetail').textContent=recent?`W poprzednich 7 dniach: ${previous}. ${recent>previous?'Trend wzrostowy.':recent<previous?'Mniej odpowiedzi niż tydzień wcześniej.':'Wynik taki sam jak tydzień wcześniej.'}`:'Odpowiedz na kilka pytań, aby zobaczyć trend.';
}
$('#next').onclick=()=>{if(!answered)return;cursor++;if(cursor>=order.length)beginRound();show()};
$('#next').onclick=()=>{if(!answered)return;cursor++;if(cursor>=order.length)beginRound();show()};const lockScreen=$('#lockScreen'),unlockForm=$('#unlockForm'),shell=document.querySelector('.shell');
if(sessionStorage.getItem('itil-unlocked')==='yes')lockScreen.classList.add('hidden');else shell.classList.add('locked');
unlockForm.onsubmit=e=>{e.preventDefault();if($('#passwordInput').value==='pawel'){sessionStorage.setItem('itil-unlocked','yes');lockScreen.classList.add('hidden');shell.classList.remove('locked');$('#passwordInput').value='';$('#lockError').textContent=''}else{$('#lockError').textContent='Nieprawidłowe hasło';$('#passwordInput').select()}};
renderStats();show();

















