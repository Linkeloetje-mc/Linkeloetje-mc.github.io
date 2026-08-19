const STORAGE_KEY = 'mamasWorkoutV1';
const app = document.getElementById('app');

const state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
state.exercise = state.exercise || {};
state.settings = state.settings || {mode:'weight', repStep:2};
state.completed = state.completed || [];

const exercises = {
  goblet_squat:{name:'Goblet squat',group:'Benen',equip:'Dumbbell',type:'weight',step:.25,percent:.05,range:[10,12],tips:['Houd de dumbbell dicht bij je borst.','Zak rustig en houd knieën in de richting van je tenen.','Duw gecontroleerd terug omhoog.'],svg:'squat'},
  db_row:{name:'One-arm dumbbell row',group:'Rug',equip:'Dumbbell',type:'weight',step:.25,percent:.07,range:[10,12],tips:['Steun met één hand op de bank.','Trek de elleboog richting heup.','Laat de dumbbell rustig zakken.'],svg:'row'},
  incline_press:{name:'Incline dumbbell bench press',group:'Borst',equip:'Dumbbells',type:'weight',step:.25,percent:.05,range:[8,12],tips:['Schouderbladen licht naar achteren.','Laat de dumbbells rustig zakken.','Duw ze omhoog zonder te forceren.'],svg:'press'},
  rdl:{name:'Dumbbell Romanian deadlift',group:'Benen',equip:'Dumbbells',type:'weight',step:.25,percent:.05,range:[10,12],tips:['Duw je heupen naar achteren.','Houd rug en nek neutraal.','Kom omhoog door je billen aan te spannen.'],svg:'hinge'},
  glute_bridge:{name:'Glute bridge',group:'Billen',equip:'Bodyweight / dumbbell',type:'weight',step:.25,percent:.05,range:[12,15],tips:['Voeten ongeveer onder je knieën.','Duw je heupen omhoog.','Knijp bovenaan kort je billen samen.'],svg:'bridge'},
  bicep_curl:{name:'Dumbbell bicep curl',group:'Armen',equip:'Dumbbells',type:'weight',step:.25,percent:.07,range:[10,12],tips:['Houd je ellebogen dicht bij je lichaam.','Beweeg vooral vanuit de elleboog.','Laat langzaam zakken.'],svg:'curl'},
  hammer_curl:{name:'Hammer curl',group:'Armen',equip:'Dumbbells',type:'weight',step:.25,percent:.07,range:[10,12],tips:['Handpalmen naar elkaar gericht.','Houd je schouders ontspannen.','Geen zwaaien met je romp.'],svg:'curl'},
  tricep_pushdown:{name:'Cable tricep pushdown',group:'Armen',equip:'Kabel',type:'weight',step:.25,percent:.07,range:[10,15],tips:['Elleboog blijft naast je lichaam.','Duw naar beneden tot je armen bijna gestrekt zijn.','Kom rustig terug omhoog.'],svg:'pushdown'},
  overhead_extension:{name:'Overhead tricep extension',group:'Armen',equip:'Kabel / dumbbell',type:'weight',step:.25,percent:.07,range:[10,15],tips:['Houd je ribbenkast rustig.','Buig en strek vanuit de elleboog.','Kies een comfortabel bewegingsbereik.'],svg:'extension'},
  wrist_roller:{name:'Wrist roller',group:'Onderarmen',equip:'Wrist roller',type:'weight',step:.25,percent:.05,range:[1,2],tips:['Houd je armen stil.','Rol gecontroleerd op en neer.','Stop als je onderarmen volledig verzuren.'],svg:'wrist'},
  leg_raise:{name:'Leg raise',group:'Buik',equip:'Bodyweight',type:'reps',step:1,percent:0,range:[8,12],tips:['Beweeg rustig en voorkom zwaaien.','Houd je onderrug zo stabiel mogelijk.','Kleinere beweging is prima als dat beter gaat.'],svg:'legraise'},
  toe_touch:{name:'Enkel aanraken',group:'Buik',equip:'Bodyweight',type:'reps',step:1,percent:0,range:[16,20],tips:['Span je buik licht aan.','Beweeg rustig zijwaarts.','Hou je nek ontspannen.'],svg:'toe'},
  step_up:{name:'Step-up',group:'Benen',equip:'Bodyweight / dumbbells',type:'weight',step:.25,percent:.05,range:[8,10],tips:['Gebruik een lage, stabiele verhoging.','Duw vooral met het been dat boven staat.','Pak steun als balans lastig is.'],svg:'step'},
  hip_thrust:{name:'Hip thrust',group:'Billen',equip:'Bodyweight / dumbbell',type:'weight',step:.25,percent:.05,range:[10,15],tips:['Schouders op een stabiele bank.','Duw de heupen omhoog.','Overstrek je onderrug niet bovenaan.'],svg:'bridge'},
  split_squat:{name:'Supported split squat',group:'Benen',equip:'Bodyweight / dumbbells',type:'weight',step:.25,percent:.05,range:[8,10],tips:['Hou één hand aan de bank of muur.','Zak recht naar beneden.','Gebruik een kleinere diepte als dat prettiger is.'],svg:'split'},
  barbell_row:{name:'Barbell row',group:'Rug',equip:'Barbell',type:'weight',step:5,percent:.05,range:[8,12],tips:['Houd je rug neutraal.','Trek de stang richting je buik.','Gebruik een gewicht waarbij je controle houdt.'],svg:'barrow'},
  face_pull:{name:'Face pull',group:'Rug',equip:'Kabel',type:'weight',step:.25,percent:.07,range:[12,15],tips:['Trek het touw richting gezicht.','Houd ellebogen ongeveer op schouderhoogte.','Draai gecontroleerd terug.'],svg:'facepull'},
  incline_pushup:{name:'Incline push-up',group:'Borst',equip:'Bodyweight',type:'reps',step:1,percent:0,range:[8,15],tips:['Handen op een stabiele verhoging.','Maak je lichaam één rechte lijn.','Laat borst rustig naar de verhoging zakken.'],svg:'pushup'},
  dip_negative:{name:'Dip negative',group:'Borst / triceps',equip:'Bodyweight',type:'reps',step:1,percent:0,range:[3,5],tips:['Begin bovenaan met steun.','Zak langzaam en gecontroleerd.','Maak de beweging kleiner wanneer je schouders dit prettiger vinden.'],svg:'dip'},
  dumbbell_reverse_fly:{name:'Dumbbell reverse fly',group:'Rug',equip:'Dumbbells',type:'weight',step:.25,percent:.07,range:[10,15],tips:['Buig licht voorover.','Beweeg armen zijwaarts zonder te zwaaien.','Gebruik liever licht gewicht en controle.'],svg:'fly'},
  shoulder_press:{name:'Dumbbell shoulder press',group:'Schouders',equip:'Dumbbells',type:'weight',step:.25,percent:.05,range:[8,12],tips:['Begin met dumbbells bij schouders.','Duw rustig omhoog.','Stop voor pijn in schouder of nek.'],svg:'press'},
};

const workouts = [
 {id:'15a',time:15,title:'Full body rustig',desc:'Een eenvoudige allround training.',ex:['goblet_squat','db_row','incline_press','glute_bridge']},
 {id:'15b',time:15,title:'Armen + buik',desc:'Kort, eenvoudig en weinig technisch.',ex:['bicep_curl','tricep_pushdown','hammer_curl','toe_touch']},
 {id:'15c',time:15,title:'Benen + billen',desc:'Kracht voor benen en billen.',ex:['goblet_squat','rdl','step_up','glute_bridge']},
 {id:'15d',time:15,title:'Rug + schouders',desc:'Veel controle, weinig gedoe.',ex:['db_row','face_pull','shoulder_press','dumbbell_reverse_fly']},
 {id:'15e',time:15,title:'Leuke mix',desc:'Een beetje van alles.',ex:['goblet_squat','incline_pushup','hammer_curl','leg_raise']},
 {id:'30a',time:30,title:'Full body 1',desc:'Complete training met zes oefeningen.',ex:['goblet_squat','incline_press','db_row','rdl','tricep_pushdown','toe_touch']},
 {id:'30b',time:30,title:'Glutes + armen',desc:'Benen, billen en armen.',ex:['glute_bridge','split_squat','bicep_curl','hammer_curl','overhead_extension','leg_raise']},
 {id:'30c',time:30,title:'Rug + borst',desc:'Toegankelijke upper body training.',ex:['barbell_row','incline_press','face_pull','db_row','incline_pushup','dip_negative']},
 {id:'30d',time:30,title:'Benen + core',desc:'Rustig sterkere benen en een sterke romp.',ex:['goblet_squat','rdl','step_up','hip_thrust','leg_raise','toe_touch']},
 {id:'30e',time:30,title:'Upper body mix',desc:'Rug, borst en armen.',ex:['db_row','incline_press','bicep_curl','face_pull','tricep_pushdown','hammer_curl']},
 {id:'50a',time:50,title:'Complete full body',desc:'De volledige mix.',ex:['goblet_squat','incline_press','barbell_row','rdl','tricep_pushdown','bicep_curl','face_pull','leg_raise']},
 {id:'50b',time:50,title:'Lower body + glutes',desc:'De meest gerichte been/bil-workout.',ex:['goblet_squat','rdl','step_up','hip_thrust','split_squat','glute_bridge','toe_touch','leg_raise']},
 {id:'50c',time:50,title:'Back & arms',desc:'Rug en armen zonder pull-ups.',ex:['barbell_row','db_row','face_pull','bicep_curl','hammer_curl','tricep_pushdown','overhead_extension','wrist_roller']},
 {id:'50d',time:50,title:'Chest + legs + core',desc:'Borst, benen en core.',ex:['incline_press','goblet_squat','rdl','incline_pushup','hip_thrust','tricep_pushdown','leg_raise','toe_touch']},
 {id:'50e',time:50,title:'Kies je favorieten',desc:'Kies zelf 2 oefeningen uit vier groepen.',custom:true}
];

function save(){localStorage.setItem(STORAGE_KEY, JSON.stringify(state));}
function esc(s){return String(s).replace(/[&<>\"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\\':'&#92;'}[m]));}
function fmt(n){return Number.isInteger(n)?String(n):String(Math.round(n*100)/100).replace('.',',');}
function getRec(id){
  const e=exercises[id], d=state.exercise[id];
  return {weight:d?.weight ?? null,reps:d?.reps ?? e.range[0], lastEffort:d?.lastEffort ?? null, calibration:d?.calibration ?? 0};
}
function roundToStep(value, step){return Math.max(step, Math.round(value/step)*step);}
function nextPrescription(id, effort){
  const e=exercises[id], rec=getRec(id);
  let weight=rec.weight, reps=rec.reps;
  const step= e.type==='weight' ? e.step : 1;
  if(effort==='too' && rec.calibration>0){
    if(e.type==='weight' && weight!=null) weight=Math.max(step, roundToStep(weight*0.9,step));
    else reps=Math.max(1,reps-1);
  } else if(effort==='easy'){
    if(state.settings.mode==='weight' && e.type==='weight' && weight!=null){
      weight=roundToStep(weight*(1+e.percent),step);
    } else {
      reps=Math.min(e.range[1]+4,reps+Number(state.settings.repStep||2));
    }
  } else if(effort==='good'){
    // Good = consolidate, with a small rep bump when already near top of range.
    if(e.type==='reps' || state.settings.mode==='reps') reps=Math.min(e.range[1]+4,reps+1);
  }
  if(e.type==='reps') weight=null;
  return {weight,reps};
}
function recordExercise(id, payload){
  const e=exercises[id];
  const actualWeight=e.type==='weight' ? Number(payload.weight||0) : null;
  const actualReps=Math.max(1,Number(payload.reps||e.range[0]));
  const effort=payload.effort;
  const old=getRec(id);
  let base={weight:actualWeight,reps:actualReps, lastEffort:effort, calibration:old.calibration};
  // The first one or two ratings are the calibration phase. "Te zwaar" can adjust downward here.
  if(old.weight==null && e.type==='weight') base.calibration=2;
  if(effort==='too' && base.calibration>0) base.calibration=Math.max(0,base.calibration-1);
  const prevRec=getRec(id);
  const temp={...prevRec,weight:actualWeight,reps:actualReps,calibration:base.calibration};
  let next;
  const step=e.type==='weight'?e.step:1;
  let nw=temp.weight, nr=temp.reps;
  if(effort==='too' && temp.calibration>0){
    if(e.type==='weight') nw=Math.max(step,roundToStep(actualWeight*0.9,step));
    else nr=Math.max(1,actualReps-1);
  } else if(effort==='easy'){
    if(state.settings.mode==='weight' && e.type==='weight') nw=roundToStep(actualWeight*(1+e.percent),step);
    else nr=Math.min(e.range[1]+4,actualReps+Number(state.settings.repStep||2));
  } else if(effort==='good'){
    if(e.type==='reps' || state.settings.mode==='reps') nr=Math.min(e.range[1]+4,actualReps+1);
  }
  if(e.type==='reps') nw=null;
  state.exercise[id]={weight:nw,reps:nr,lastEffort:effort,lastSessionWeight:actualWeight,lastSessionReps:actualReps,calibration:base.calibration,lastUpdated:new Date().toISOString()};
  save();
  return {weight:nw,reps:nr};
}

function svg(kind){
 const common=`<g fill="none" stroke="#657d6a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="75" cy="35" r="10" fill="#657d6a" stroke="none"/><path d="M75 48v45"/><path d="M75 60l-28 20m28-20l28 20"/><path d="M75 93l-18 42m18-42l18 42"/></g>`;
 const map={
  squat:`<path d="M38 138h75" stroke="#c9c2b7" stroke-width="5"/><rect x="54" y="75" width="42" height="8" rx="4" fill="#8b918d"/>${common}<path d="M55 77l-6 25 24 10m23-35l6 25-24 10" stroke="#657d6a" stroke-width="6" fill="none"/>`,
  row:`<path d="M32 139h97" stroke="#c9c2b7" stroke-width="5"/>${common}<path d="M75 65l-19 36 22 12" stroke="#657d6a" stroke-width="6" fill="none"/><path d="M48 104l43 0" stroke="#657d6a" stroke-width="6"/>`,
  press:`<path d="M38 130h74" stroke="#c9c2b7" stroke-width="6"/><path d="M46 112h58v13H46z" fill="#d8d2c8"/>${common}<path d="M50 60l-15-10m40 10l15-10" stroke="#657d6a" stroke-width="6"/>`,
  hinge:`${common}<path d="M75 60l-31 25 28 25"/><path d="M72 111l-12 26m18-26l14 25"/>`,
  bridge:`<path d="M35 141h92" stroke="#c9c2b7" stroke-width="5"/>${common}<path d="M45 114q30-40 60 0" stroke="#657d6a" stroke-width="8"/>`,
  curl:`${common}<path d="M48 74l-16 22m54-22l16 22"/><path d="M32 96v15m80-15v15"/>`,
  pushdown:`${common}<path d="M75 48v25l-15 33m15-33l15 33"/>`,
  extension:`${common}<path d="M75 60l-18 28m36-28l18 28"/>`,
  wrist:`<path d="M38 130h74" stroke="#c9c2b7" stroke-width="6"/><circle cx="75" cy="95" r="20" fill="none" stroke="#657d6a" stroke-width="6"/><path d="M75 75v-20" stroke="#657d6a" stroke-width="6"/><path d="M65 55h20" stroke="#657d6a" stroke-width="6"/>`,
  legraise:`<path d="M40 132h85" stroke="#c9c2b7" stroke-width="6"/>${common}<path d="M93 84l23-28"/><path d="M57 135l10 1m27-50l18-30"/>`,
  toe:`${common}<path d="M54 86l-24 22m66-22l24 22"/><circle cx="30" cy="108" r="4" fill="#657d6a" stroke="none"/><circle cx="120" cy="108" r="4" fill="#657d6a" stroke="none"/>`,
  step:`<rect x="73" y="111" width="48" height="28" rx="3" fill="#d8d2c8"/>${common}<path d="M75 92l22 32m-22-32l-20 32"/>`,
  split:`${common}<path d="M75 93l-25 38m25-38l27 38"/>`,
  barrow:`<path d="M20 96h110" stroke="#8b918d" stroke-width="7"/>${common}<path d="M49 67l-20 25m72-25l20 25"/>`,
  facepull:`${common}<path d="M40 58h70" stroke="#8b918d" stroke-width="4"/><path d="M40 58l35 13m35-13L75 71"/>`,
  pushup:`<path d="M24 133h102" stroke="#c9c2b7" stroke-width="6"/>${common}<path d="M52 86l-15 35m46-35l23 34"/>`,
  dip:`<path d="M42 115h66" stroke="#8b918d" stroke-width="7"/>${common}<path d="M47 72l-12-22m58 22l12-22"/>`,
  fly:`${common}<path d="M55 67l-22 15m42-15l22 15"/>`
 };
 return `<svg viewBox="0 0 150 170" role="img" aria-label="Illustratie van ${esc(kind)}"><rect width="150" height="170" rx="18" fill="#f1eee7"/>${map[kind]||common}<text x="75" y="158" text-anchor="middle" fill="#697370" font-size="8">illustratie</text></svg>`;
}

function header(){return `<header><div class="brand"><div class="logo">🏃‍♀️</div><div><h1>Mama's Workout</h1><p>Kies wat vandaag past</p></div></div><button class="icon-btn" onclick="showScreen('settings')" aria-label="Instellingen">⚙️</button></header>`}
function home(){
 app.innerHTML=header()+`<section class="hero"><h2>Waar heb je vandaag zin in?</h2><p>Geen vast weekschema. Kies een training wanneer het uitkomt.</p></section>
 <div class="section-title"><h3>Op tijd</h3><span>15 trainingen totaal</span></div>
 <div class="time-grid">${[15,30,50].map(t=>`<button class="time-card" onclick="showList(${t})"><strong>${t} min</strong><span>5 trainingen</span></button>`).join('')}</div>
 <div class="section-title"><h3>Overzicht</h3></div>
 <div class="workout-grid"><button class="workout-card" onclick="showScreen('all')"><div class="top"><div><h4>Alle workouts</h4><p>Bekijk de volledige bibliotheek.</p></div><span class="pill">15</span></div></button><button class="workout-card" onclick="showProgress()"><div class="top"><div><h4>Mijn voortgang</h4><p>Gewichten, herhalingen en recente trainingen.</p></div><span class="pill">◎</span></div></button></div>
 <div class="tip"><strong>Tip vóór je begint</strong><br>Een paar minuten rustig bewegen en 1–2 lichte oefenherhalingen is een prima warming-up. Cooling-down hoeft niet uitgebreid te zijn; even rustig bewegen is genoeg.</div>`;
}
function showList(time){
 app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="home()">← Terug</button><div><h2>${time} minuten</h2><p>Kies één training</p></div></div><div class="workout-grid">${workouts.filter(w=>w.time===time).map(card).join('')}</div>`;
}
function card(w){return `<button class="workout-card" onclick="startWorkout('${w.id}')"><div class="top"><div><h4>${esc(w.title)}</h4><p>${esc(w.desc)}</p></div><span class="pill">${w.custom?'∞':w.ex.length+' oefeningen'}</span></div></button>`}
function all(){app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="home()">← Terug</button><div><h2>Alle workouts</h2><p>Kies wat vandaag past</p></div></div>${[15,30,50].map(t=>`<div class="section-title"><h3>${t} minuten</h3></div><div class="workout-grid">${workouts.filter(w=>w.time===t).map(card).join('')}</div>`).join('')}`}
function settings(){
 app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="home()">← Terug</button><div><h2>Instellingen</h2><p>Progressie aanpassen</p></div></div>
 <section class="exercise-card"><div class="setting-row"><div><strong>Progressie bij makkelijke sets</strong><span>Op gewicht werken met percentages, of op herhalingen.</span></div><select id="mode" onchange="changeMode(this.value)"><option value="weight" ${state.settings.mode==='weight'?'selected':''}>Gewicht</option><option value="reps" ${state.settings.mode==='reps'?'selected':''}>Reps</option></select></div>
 <div class="setting-row"><div><strong>Aantal reps erbij</strong><span>Alleen gebruikt wanneer je voor reps kiest.</span></div><select id="repStep" onchange="state.settings.repStep=Number(this.value);save()"><option value="1" ${state.settings.repStep===1?'selected':''}>+1</option><option value="2" ${state.settings.repStep===2?'selected':''}>+2</option><option value="3" ${state.settings.repStep===3?'selected':''}>+3</option><option value="4" ${state.settings.repStep===4?'selected':''}>+4</option></select></div></section>
 <section class="tip"><strong>Hoe het systeem werkt</strong><br>Bij “makkelijk” verhoogt de app bij gewichten met een percentage dat per oefening past bij het type oefening. Daarna wordt afgerond op de beschikbare gewichtsstap. Barbell: 5 kg. Dumbbells/kabel: 0,25 kg. Bij “goed” consolideert de app eerst; bij “best zwaar” blijft het gelijk. “Te zwaar” verlaagt alleen in de beginfase om een goede startwaarde te vinden.</section>
 <section class="exercise-card"><button class="secondary danger" onclick="resetData()">Alle voortgang wissen</button><p class="small">Dit wist alleen de gegevens op deze telefoon.</p></section>`;
}
function changeMode(v){state.settings.mode=v;save();}
function resetData(){if(confirm('Alle voortgang op deze telefoon wissen?')){localStorage.removeItem(STORAGE_KEY);location.reload();}}
function showScreen(name){if(name==='settings')settings();else if(name==='all')all();else home()}

let runner={workout:null,index:0,custom:[],draft:{}};
function startWorkout(id){
 const w=workouts.find(x=>x.id===id); runner={workout:w,index:0,custom: w.custom?[]:w.ex.slice(),draft:{}};
 if(w.custom){customPicker();} else renderRunner();
}
function customPicker(){
 const groups={Benen:[],Borst:[],Rug:[],Armen:[]};
 Object.entries(exercises).forEach(([id,e])=>{if(groups[e.group])groups[e.group].push(id);});
 app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="home()">← Terug</button><div><h2>Favorieten workout</h2><p>Kies 2 uit elke groep</p></div></div>${Object.entries(groups).map(([g,ids])=>`<section class="exercise-card"><h3>${g}</h3><div class="step-list">${ids.map(id=>`<label class="step-row"><input type="checkbox" value="${id}" data-group="${g}" onchange="updateCustom()"><div class="meta"><strong>${esc(exercises[id].name)}</strong><span>${esc(exercises[id].equip)}</span></div></label>`).join('')}</div></section>`).join('')}<p class="small" id="customCount">0 / 8 geselecteerd</p><button class="primary" onclick="beginCustom()">START FAVORIETEN</button>`;
}
function updateCustom(){const c=[...document.querySelectorAll('input[type=checkbox]:checked')];document.getElementById('customCount').textContent=`${c.length} / 8 geselecteerd`;}
function beginCustom(){
 const checked=[...document.querySelectorAll('input[type=checkbox]:checked')];
 const counts={}; checked.forEach(x=>counts[x.dataset.group]=(counts[x.dataset.group]||0)+1);
 if(checked.length!==8 || Object.values(counts).some(n=>n!==2)){alert('Kies precies 2 oefeningen uit elke groep.');return;}
 runner.custom=checked.map(x=>x.value);runner.index=0;renderRunner();
}
function renderRunner(){
 const id=runner.custom[runner.index], e=exercises[id], rec=getRec(id); const total=runner.custom.length;
 const currentWeight=e.type==='weight' ? (rec.weight==null?'Nog instellen':fmt(rec.weight)+' kg') : 'Bodyweight';
 const target=e.type==='weight' ? `${fmt(rec.reps)} reps` : `${fmt(rec.reps)} reps`;
 app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="confirmExit()">← Stoppen</button><div><h2>${esc(runner.workout.title)}</h2><p>Oefening ${runner.index+1} van ${total}</p></div></div>
 <div class="progress"><span style="width:${((runner.index)/total)*100}%"></span></div>
 <section class="exercise-card"><div class="exercise-top"><div><h2 class="exercise-title">${esc(e.name)}</h2><div class="exercise-sub">${esc(e.group)} · ${esc(e.equip)}</div></div><span class="pill">${esc(e.range[0])}–${esc(e.range[1])} reps</span></div>
 <div class="illustration">${svg(e.svg)}</div>
 <div class="tips"><strong>Tips</strong><ul>${e.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
 <div class="prescription"><div><div class="label">Vorig / voorgesteld gewicht</div><div class="value">${currentWeight}</div></div><div><div class="label">Reps</div><div class="value">${target}</div></div></div>
 <button class="primary" onclick="showComplete()">KLAAR — beoordeling</button></section>`;
}
function showComplete(){
 const id=runner.custom[runner.index],e=exercises[id],rec=getRec(id);
 let fields=e.type==='weight'?`<label class="small">Gewicht voor deze oefening <input id="weightInput" type="number" inputmode="decimal" min="0" step="${e.step}" value="${rec.weight??''}" style="width:100%;padding:12px;margin-top:5px;border:1px solid var(--border);border-radius:12px;background:#fffdf9"></label>`:'';
 app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="renderRunner()">← Terug</button><div><h2>Hoe ging het?</h2><p>${esc(e.name)}</p></div></div><section class="exercise-card"><p class="small">${e.type==='weight'?'Vul het gebruikte gewicht in.':'Deze oefening werkt op reps.'}</p>${fields}<label class="small" style="display:block;margin-top:12px">Reps <input id="repsInput" type="number" inputmode="numeric" min="1" value="${rec.reps}" style="width:100%;padding:12px;margin-top:5px;border:1px solid var(--border);border-radius:12px;background:#fffdf9"></label></section>
 <div class="effort-grid"><button class="effort easy" onclick="finishExercise('easy')"><div class="emoji">😄</div><strong>Makkelijk</strong><span>Volgende keer iets zwaarder</span></button><button class="effort" onclick="finishExercise('good')"><div class="emoji">🙂</div><strong>Goed</strong><span>Eerst consolideren</span></button><button class="effort" onclick="finishExercise('hard')"><div class="emoji">😐</div><strong>Best zwaar</strong><span>Ongeveer hetzelfde</span></button><button class="effort hard" onclick="finishExercise('very')"><div class="emoji">😓</div><strong>Heel zwaar</strong><span>Niet verhogen</span></button><button class="effort hard" onclick="finishExercise('too')"><div class="emoji">🛑</div><strong>Te zwaar</strong><span>Alleen in de beginfase omlaag</span></button></div>`;
}
function finishExercise(effort){
 const id=runner.custom[runner.index], e=exercises[id];
 const payload={effort,reps:document.getElementById('repsInput')?.value};
 if(e.type==='weight') payload.weight=document.getElementById('weightInput').value;
 const next=recordExercise(id,payload);
 runner.last={id,effort,next};
 runner.index++;
 if(runner.index>=runner.custom.length) finishWorkout(); else renderRunner();
}
function finishWorkout(){
 state.completed.unshift({workout:runner.workout.id,title:runner.workout.title,date:new Date().toISOString(),count:runner.custom.length});
 state.completed=state.completed.slice(0,50);save();
 app.innerHTML=header()+`<section class="hero"><h2>Goed gedaan! 🎉</h2><p>Training afgerond. Je volgende waarden zijn opgeslagen.</p></section><section class="exercise-card"><h3>Volgende keer</h3>${runner.custom.map(id=>{const e=exercises[id],r=getRec(id);return `<div class="step-row"><div class="meta"><strong>${esc(e.name)}</strong><span>${e.type==='weight'?(r.weight==null?'Startgewicht instellen':fmt(r.weight)+' kg') : 'Bodyweight'} · ${fmt(r.reps)} reps</span></div></div>`}).join('')}</section><button class="primary" onclick="home()">TERUG NAAR HOME</button>`;
}
function confirmExit(){if(confirm('Workout stoppen? De oefeningen die al zijn beoordeeld zijn opgeslagen.'))home();}
function showProgress(){
 const entries=Object.entries(state.exercise).sort((a,b)=>(b[1].lastUpdated||'').localeCompare(a[1].lastUpdated||''));
 app.innerHTML=header()+`<div class="screen-head"><button class="back" onclick="home()">← Terug</button><div><h2>Mijn voortgang</h2><p>Op deze telefoon opgeslagen</p></div></div><div class="stats"><div class="stat"><b>${state.completed.length}</b><span>trainingen</span></div><div class="stat"><b>${entries.length}</b><span>oefeningen bijgehouden</span></div><div class="stat"><b>${state.settings.mode==='weight'?'kg':'reps'}</b><span>progressiekeuze</span></div></div><div class="section-title"><h3>Laatste waarden</h3></div>${entries.length?entries.map(([id,d])=>{const e=exercises[id];return `<section class="exercise-card"><div class="exercise-top"><div><h3 class="exercise-title">${esc(e.name)}</h3><div class="exercise-sub">${esc(e.group)}</div></div><span class="pill">${d.lastEffort==='easy'?'makkelijk':d.lastEffort==='good'?'goed':d.lastEffort==='hard'?'best zwaar':d.lastEffort==='very'?'heel zwaar':'te zwaar'}</span></div><div class="prescription"><div><div class="label">Gewicht</div><div class="value">${e.type==='weight'?(d.weight!=null?fmt(d.weight)+' kg':'—'):'Bodyweight'}</div></div><div><div class="label">Reps</div><div class="value">${fmt(d.reps)}</div></div></div></section>`}).join(''):'<div class="tip">Nog geen voortgang. Na je eerste workout verschijnt die hier.</div>'}`;
}

window.home=home;window.showList=showList;window.startWorkout=startWorkout;window.showScreen=showScreen;window.showProgress=showProgress;window.settings=settings;window.changeMode=changeMode;window.resetData=resetData;window.updateCustom=updateCustom;window.beginCustom=beginCustom;window.renderRunner=renderRunner;window.showComplete=showComplete;window.finishExercise=finishExercise;window.confirmExit=confirmExit;
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
home();
