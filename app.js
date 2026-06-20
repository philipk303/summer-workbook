const STORAGE_KEY = 'spiritAcademyProgress';
const XP_PER_PROBLEM = 5;
const XP_PER_TRIAL_BONUS = 10;
const RANKS = [
  {min:0, title:"Trainee", emoji:"🌱"},
  {min:100, title:"Apprentice Hunter", emoji:"🗡️"},
  {min:250, title:"Hunter", emoji:"⚔️"},
  {min:450, title:"Elite Hunter", emoji:"🔥"},
  {min:700, title:"Master Hunter", emoji:"🌟"},
  {min:1000, title:"Spirit Guardian", emoji:"👑"}
];

function loadProgress(){
  try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {days:{}, totalXP:0}; }
  catch(e){ return {days:{}, totalXP:0}; }
}
function saveProgress(p){ localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }
let progress = loadProgress();

function dayProgress(id){
  if(!progress.days[id]) progress.days[id] = {math:false, science:false, writing:false, empathy:false, logic:false, writingText:'', empathyText:''};
  return progress.days[id];
}
function isDayComplete(id){
  const dp = progress.days[id];
  return dp && dp.math && dp.science && dp.writing && dp.empathy && dp.logic;
}
function addXP(amount){
  progress.totalXP += amount;
  saveProgress(progress);
  renderHeader();
}
function currentRank(){
  let r = RANKS[0];
  for(const rank of RANKS){ if(progress.totalXP >= rank.min) r = rank; }
  return r;
}
function nextRank(){
  for(const rank of RANKS){ if(progress.totalXP < rank.min) return rank; }
  return null;
}
function toast(msg){
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(), 2700);
}

function renderHeader(){
  const rank = currentRank();
  const nr = nextRank();
  document.getElementById('rank-badge').textContent = `${rank.emoji} ${rank.title}`;
  const span = nr ? nr.min - RANKS[Math.max(0,RANKS.indexOf(rank))].min : 1;
  const into = nr ? progress.totalXP - rank.min : 1;
  const pct = nr ? Math.min(100, Math.round((into/span)*100)) : 100;
  document.getElementById('xp-fill').style.width = pct + '%';
  document.getElementById('xp-label').textContent = nr ? `${progress.totalXP} XP — ${nr.min - progress.totalXP} XP to ${nr.title}` : `${progress.totalXP} XP — Max Rank!`;
  const completedDays = Object.keys(progress.days).filter(isDayComplete).length;
  document.getElementById('streak').textContent = `🔥 ${completedDays} quests completed`;
}

function groupedDays(){
  const months = {};
  DAYS_DATA.forEach(d=>{
    months[d.month] = months[d.month] || {};
    months[d.month][d.week] = months[d.month][d.week] || [];
    months[d.month][d.week].push(d);
  });
  return months;
}

function renderMap(){
  const root = document.getElementById('map-view');
  root.innerHTML = '';
  const months = groupedDays();
  const firstUnfinished = DAYS_DATA.find(d=>!isDayComplete(d.id));
  Object.keys(months).sort((a,b)=>a-b).forEach(monthNum=>{
    const realmDiv = document.createElement('div');
    realmDiv.className = 'realm';
    const h2 = document.createElement('h2');
    h2.textContent = `Realm ${monthNum}`;
    realmDiv.appendChild(h2);
    const weeks = months[monthNum];
    Object.keys(weeks).sort((a,b)=>a-b).forEach(weekNum=>{
      const weekRow = document.createElement('div');
      weekRow.className = 'week-row';
      const h3 = document.createElement('h3');
      h3.textContent = `Chapter ${weekNum}`;
      weekRow.appendChild(h3);
      const track = document.createElement('div');
      track.className = 'day-track';
      weeks[weekNum].forEach(d=>{
        const node = document.createElement('div');
        const complete = isDayComplete(d.id);
        node.className = 'day-node' + (complete ? ' complete' : '') + (firstUnfinished && firstUnfinished.id===d.id ? ' next' : '');
        node.innerHTML = `<div class="num">${complete?'✅':d.id}</div><div class="stars">${complete?'★★★':''}</div>`;
        node.title = d.title;
        node.addEventListener('click', ()=>openDay(d.id));
        track.appendChild(node);
      });
      weekRow.appendChild(track);
      realmDiv.appendChild(weekRow);
    });
    root.appendChild(realmDiv);
  });
}

function gradeAnswer(given, answer){
  const norm = s => String(s).trim().toLowerCase().replace(/\s+/g,'');
  return norm(given) === norm(answer);
}

function renderTrial(container, day, key, label, emoji, data){
  const dp = dayProgress(day.id);
  const card = document.createElement('div');
  card.className = 'trial-card' + (dp[key] ? ' done' : '');
  const h3 = document.createElement('h3');
  h3.textContent = `${emoji} ${label}${dp[key] ? ' ✅' : ''}`;
  card.appendChild(h3);

  if(key === 'math' || key === 'science' || key === 'logic'){
    const sub = document.createElement('div');
    sub.className = 'sub';
    sub.textContent = data.skill || data.topic || '';
    card.appendChild(sub);
    if(data.fact){
      const fact = document.createElement('div');
      fact.className = 'flavor';
      fact.textContent = data.fact;
      card.appendChild(fact);
    }
    const answeredFlags = data.problems.map(()=>false);
    data.problems.forEach((p, idx)=>{
      const pDiv = document.createElement('div');
      pDiv.className = 'problem';
      const qt = document.createElement('div');
      qt.className = 'qtext';
      qt.textContent = `${idx+1}. ${p.q}`;
      pDiv.appendChild(qt);
      const fb = document.createElement('div');
      fb.className = 'feedback';

      if(p.type === 'mc'){
        const choicesDiv = document.createElement('div');
        choicesDiv.className = 'choices';
        p.choices.forEach(choice=>{
          const btn = document.createElement('button');
          btn.className = 'choice-btn';
          btn.textContent = choice;
          btn.addEventListener('click', ()=>{
            const correct = gradeAnswer(choice, p.answer);
            Array.from(choicesDiv.children).forEach(c=>c.classList.remove('correct','wrong'));
            btn.classList.add(correct ? 'correct' : 'wrong');
            fb.textContent = correct ? 'Correct!' : `Not quite — the answer is ${p.answer}`;
            fb.className = 'feedback ' + (correct ? 'correct' : 'wrong');
            if(correct && !answeredFlags[idx]){ answeredFlags[idx]=true; addXP(XP_PER_PROBLEM); checkTrialDone(day, key, answeredFlags, card); }
          });
          choicesDiv.appendChild(btn);
        });
        pDiv.appendChild(choicesDiv);
      } else {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Type your answer...';
        const btn = document.createElement('button');
        btn.className = 'check-btn';
        btn.textContent = 'Check';
        btn.addEventListener('click', ()=>{
          const correct = gradeAnswer(input.value, p.answer);
          fb.textContent = correct ? 'Correct!' : `Not quite — the answer is ${p.answer}`;
          fb.className = 'feedback ' + (correct ? 'correct' : 'wrong');
          if(correct && !answeredFlags[idx]){ answeredFlags[idx]=true; addXP(XP_PER_PROBLEM); checkTrialDone(day, key, answeredFlags, card); }
        });
        pDiv.appendChild(input);
        pDiv.appendChild(btn);
      }
      pDiv.appendChild(fb);
      card.appendChild(pDiv);
    });
  } else {
    // writing / empathy: open-ended reflection
    const promptText = document.createElement('div');
    promptText.className = 'qtext';
    promptText.textContent = data.prompt || data.scenario;
    card.appendChild(promptText);
    if(data.scenario && data.prompt){
      const p2 = document.createElement('div');
      p2.className = 'qtext';
      p2.textContent = data.prompt;
      card.appendChild(p2);
    }
    const textarea = document.createElement('textarea');
    textarea.placeholder = data.minWords ? `Write at least ${data.minWords} words...` : 'Write your thoughts...';
    textarea.value = dp[key+'Text'] || '';
    textarea.addEventListener('input', ()=>{ dp[key+'Text'] = textarea.value; saveProgress(progress); });
    card.appendChild(textarea);
    const btn = document.createElement('button');
    btn.className = 'complete-btn';
    btn.textContent = dp[key] ? 'Marked Complete ✅' : 'Mark Complete';
    btn.disabled = !!dp[key];
    btn.addEventListener('click', ()=>{
      if(!textarea.value.trim()){ toast('Write something first!'); return; }
      dp[key] = true;
      saveProgress(progress);
      addXP(XP_PER_TRIAL_BONUS);
      btn.textContent = 'Marked Complete ✅';
      btn.disabled = true;
      card.classList.add('done');
      maybeDayComplete(day);
    });
    card.appendChild(btn);
  }
  container.appendChild(card);
}

function checkTrialDone(day, key, answeredFlags, card){
  if(answeredFlags.every(Boolean)){
    const dp = dayProgress(day.id);
    if(!dp[key]){
      dp[key] = true;
      saveProgress(progress);
      addXP(XP_PER_TRIAL_BONUS);
      card.classList.add('done');
      maybeDayComplete(day);
    }
  }
}

function maybeDayComplete(day){
  if(isDayComplete(day.id)){
    toast(`🎉 Quest "${day.title}" complete! +20 bonus XP`);
    addXP(20);
    renderMap();
  }
}

function openDay(id){
  const day = DAYS_DATA.find(d=>d.id===id);
  document.getElementById('map-view').classList.add('hidden');
  const dv = document.getElementById('day-view');
  dv.classList.add('active');
  dv.innerHTML = '';

  const backBtn = document.createElement('button');
  backBtn.className = 'back-btn';
  backBtn.textContent = '← Back to Map';
  backBtn.addEventListener('click', closeDay);
  dv.appendChild(backBtn);

  const headerDiv = document.createElement('div');
  headerDiv.className = 'day-header';
  headerDiv.innerHTML = `<h2>Quest ${day.id}: ${day.title}</h2><p>${day.flavor}</p>`;
  dv.appendChild(headerDiv);

  renderTrial(dv, day, 'math', 'Math Trial', '🧮', day.math);
  renderTrial(dv, day, 'science', 'Science Trial', '🔬', day.science);
  renderTrial(dv, day, 'writing', 'Writing Trial', '✍️', day.writing);
  renderTrial(dv, day, 'empathy', 'Empathy & Communication Trial', '💛', day.empathy);
  renderTrial(dv, day, 'logic', 'Logic & Strategy Trial', '🧩', day.logic);
}

function closeDay(){
  document.getElementById('day-view').classList.remove('active');
  document.getElementById('map-view').classList.remove('hidden');
  renderMap();
}

function init(){
  renderHeader();
  renderMap();
}
document.addEventListener('DOMContentLoaded', init);
