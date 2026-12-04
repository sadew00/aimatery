(function(){
'use strict';
var M = window.MODULES, PARTS = window.PARTS, KEY = 'ai-mastery-v1';
var TOTAL = M.length;
var S = load();
var tried = {};   // quiz wrong answers this visit: {moduleNumber:[idx,...]}
var view = document.getElementById('view');

function load(){
  var d = {c:{}, e:{}, d:{}, m:{}, n:'', theme:''};
  try{
    var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(raw){ for(var k in d){ if(raw[k] !== undefined) d[k] = raw[k]; } }
  }catch(e){}
  return d;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function byN(n){ for(var i=0;i<M.length;i++){ if(M[i].n===n) return M[i]; } return null; }
function doneCount(){ var c=0; M.forEach(function(m){ if(S.c[m.n]) c++; }); return c; }
function exCount(){ var c=0; for(var k in S.e){ if(S.e[k]) c++; } return c; }
function exTotal(){ var t=0; M.forEach(function(m){ t += m.lessons.length; }); return t; }
function nextUndone(){ for(var i=0;i<M.length;i++){ if(!S.c[M[i].n]) return M[i].n; } return null; }
function lessonTotal(){ return exTotal(); }
var LETTERS = ['A','B','C','D'];

/* ---------- theme ---------- */
function applyTheme(){
  var r = document.documentElement;
  if(S.theme){ r.setAttribute('data-theme', S.theme); } else { r.removeAttribute('data-theme'); }
}
applyTheme();

/* ---------- sidebar ---------- */
function curN(){
  var h = location.hash.slice(1), m = /^module-(\d+)$/.exec(h);
  return m ? parseInt(m[1],10) : 0;
}
function sideHTML(){
  var cur = curN(), dc = doneCount();
  var h = '<a class="brand" href="#home"><span class="brand-mark"></span><span>AI Mastery</span></a>';
  h += '<div class="side-prog"><div class="row"><span>Course progress</span><b>'+dc+' / '+TOTAL+'</b></div><div class="bar"><i style="width:'+Math.round(dc/TOTAL*100)+'%"></i></div></div>';
  PARTS.forEach(function(p){
    h += '<div class="part"><div class="part-h"><span>Part '+p.id+'</span>'+esc(p.name)+'</div>';
    M.filter(function(m){ return m.part===p.id; }).forEach(function(m){
      h += '<a class="mi'+(cur===m.n?' on':'')+(S.c[m.n]?' done':'')+'" href="#module-'+m.n+'"><span class="mi-n">'+m.n+'</span><span class="mi-t">'+m.title+'</span><span class="mi-s"></span></a>';
    });
    h += '</div>';
  });
  h += '<a class="mi mast'+(location.hash==='#mastery'?' on':'')+'" href="#mastery">Your mastery page</a>';
  return h;
}
function updateChrome(){
  var dc = doneCount(), pct = Math.round(dc/TOTAL*100);
  document.getElementById('side').innerHTML = sideHTML();
  document.getElementById('topbar').style.width = pct+'%';
  document.getElementById('toppct').textContent = pct+'%';
}

/* ---------- views ---------- */
function homeHTML(){
  var dc = doneCount(), nxt = nextUndone();
  var h = '<div class="hero"><div class="eyebrow">Beginner to earning</div>';
  h += '<h1>Learn AI from zero. Then <span class="mk">get paid</span> for it.</h1>';
  h += '<p class="lead">A complete course for people who know nothing about AI. Every new word is explained, every lesson has a prompt you can copy and try, and the last third is a day-by-day plan to your first paid result.</p>';
  h += '<div class="btns">';
  if(dc===0){ h += '<a class="btn acc" href="#module-1">Start Module 1</a>'; }
  else if(nxt){ h += '<a class="btn acc" href="#module-'+nxt+'">Continue with Module '+nxt+'</a>'; }
  else { h += '<a class="btn acc" href="#mastery">See your mastery page</a>'; }
  h += '<a class="btn alt" href="#mastery">Mastery checklist</a></div></div>';
  h += '<div class="stats"><div class="stat"><b>'+TOTAL+'</b><span>modules, one at a time</span></div><div class="stat"><b>'+lessonTotal()+'</b><span>lessons with practice prompts</span></div><div class="stat"><b>30</b><span>day roadmap to first income</span></div><div class="stat"><b>'+dc+'</b><span>modules you have passed</span></div></div>';
  h += '<h2 class="sec-t">How every module works</h2>';
  h += '<ol class="how"><li><b>Read</b>Short lessons in plain words. New terms are defined first.</li><li><b>Copy</b>Paste each practice prompt into any chatbot and see the result.</li><li><b>Do</b>One small exercise per lesson, so the skill sticks.</li><li><b>Check</b>One question at the end. Pass it, then move on.</li></ol>';
  h += '<h2 class="sec-t">The five parts</h2><div class="pgrid">';
  PARTS.forEach(function(p){
    h += '<div class="pc"><h3><small>Part '+p.id+'</small>'+esc(p.name)+'</h3><p>'+esc(p.blurb)+'</p><div class="chips">';
    M.filter(function(m){ return m.part===p.id; }).forEach(function(m){
      h += '<a class="chip'+(S.c[m.n]?' done':'')+'" href="#module-'+m.n+'"><i>'+m.n+'</i>'+m.title+'</a>';
    });
    h += '</div></div>';
  });
  h += '</div>';
  h += '<p class="foot">Your progress is saved in this browser. AI tools change fast, so check each tool\'s current features and rules. Nothing here is financial or legal advice, and income is never guaranteed.</p>';
  return h;
}

function promptBlock(id, label, text){
  return '<div class="slip"><div class="slip-h"><span>'+label+'</span><button class="copy" data-act="copy" data-t="'+id+'" aria-label="Copy prompt">Copy</button></div><pre id="'+id+'">'+esc(text)+'</pre></div>';
}

function lessonHTML(m, l, i){
  var key = m.n+'-'+i, h = '';
  h += '<section class="lesson" id="lesson-'+(i+1)+'"><header class="lh"><span class="ln">Lesson '+m.n+'.'+(i+1)+'</span><h2>'+l.t+'</h2></header>';
  h += '<div class="explain">'+l.explain.map(function(p){ return '<p>'+p+'</p>'; }).join('')+'</div>';
  if(l.terms){
    h += '<aside class="terms"><h3>New words</h3><dl>'+l.terms.map(function(t){ return '<dt>'+t[0]+'</dt><dd>'+t[1]+'</dd>'; }).join('')+'</dl></aside>';
  }
  if(l.table){
    h += '<div class="tbl"><table><thead><tr>'+l.table.head.map(function(c){ return '<th>'+c+'</th>'; }).join('')+'</tr></thead><tbody>';
    l.table.rows.forEach(function(r){ h += '<tr>'+r.map(function(c){ return '<td>'+c+'</td>'; }).join('')+'</tr>'; });
    h += '</tbody></table></div>';
  }
  if(l.steps){
    h += '<ol class="steps">'+l.steps.map(function(s){ return '<li><span>'+s+'</span></li>'; }).join('')+'</ol>';
  }
  if(l.ex){ h += '<div class="ex"><h3>Real-world example</h3><p>'+l.ex+'</p></div>'; }
  if(l.bad && l.good){
    h += '<div class="vs"><div class="vs-b"><h4>Bad prompt</h4><pre>'+esc(l.bad)+'</pre></div>';
    h += '<div class="vs-g"><h4><span>Good prompt</span><button class="copy sm" data-act="copy" data-t="g-'+key+'">Copy</button></h4><pre id="g-'+key+'">'+esc(l.good)+'</pre></div></div>';
  }
  h += promptBlock('p-'+key, 'Copy-paste practice prompt', l.prompt);
  if(l.days){
    h += '<div class="days">';
    l.days.forEach(function(d){
      var on = !!S.d[d.d];
      h += '<div class="day'+(on?' on':'')+'" id="day-'+d.d+'"><label class="tick"><input type="checkbox" data-act="day" data-d="'+d.d+'"'+(on?' checked':'')+'><span class="dn"><small>Day</small>'+d.d+'</span></label><div><b>'+d.t+'</b><span>'+d.task+'</span></div></div>';
    });
    h += '</div>';
  }
  var exOn = !!S.e[key];
  h += '<div class="exr"><h3>Your exercise</h3><p>'+l.task+'</p><label class="tick"><input type="checkbox" data-act="ex" data-k="'+key+'"'+(exOn?' checked':'')+'><span>I did this exercise</span></label></div>';
  h += '</section>';
  return h;
}

function checkHTML(m){
  var c = m.check, solved = !!S.c[m.n], wrong = tried[m.n] || [];
  var h = '<section class="check" id="check-'+m.n+'"><div class="eyebrow">Module '+m.n+' check</div><h3>'+c.q+'</h3><div class="opts">';
  c.o.forEach(function(o, idx){
    var cls = 'opt';
    if(solved && idx===c.a) cls += ' right';
    else if(wrong.indexOf(idx) > -1) cls += ' wrong';
    h += '<button class="'+cls+'" data-act="ans" data-m="'+m.n+'" data-o="'+idx+'"'+(solved||wrong.indexOf(idx)>-1?' disabled':'')+'><i>'+LETTERS[idx]+'</i><span>'+o+'</span></button>';
  });
  h += '</div>';
  if(solved){
    h += '<div class="fb"><b>Correct.</b> '+c.why+'</div>';
    h += '<p class="unlock"><b style="color:var(--mark)">Skill unlocked:</b> '+m.can+'</p>';
  } else if(wrong.length){
    h += '<div class="fb"><b>Not quite.</b> Look again at the lessons above and try another answer.</div>';
  }
  h += '</section>';
  if(solved){
    var nx = byN(m.n+1);
    h += '<div class="next"><h3>Ready for the next module?</h3>';
    if(nx){
      h += '<p>Module '+m.n+' is complete. Next up: <b>Module '+nx.n+', '+nx.title+'</b>.</p><div class="btns"><a class="btn acc" href="#module-'+nx.n+'">Yes, start Module '+nx.n+'</a><a class="btn alt" href="#lesson-1" data-act="top">Review this module</a></div>';
    } else {
      h += '<p>You finished the final module. Your mastery page shows what you can now do and what to do next.</p><div class="btns"><a class="btn acc" href="#mastery">Open my mastery page</a></div>';
    }
    h += '</div>';
  }
  return h;
}

function moduleHTML(m){
  var h = '<div class="crumb">Part '+m.part+' · '+esc(PARTS[m.part-1].name)+'</div>';
  h += '<div class="mh"><div class="num" aria-hidden="true">'+(m.n<10?'0':'')+m.n+'</div><h1>'+m.title+'</h1><p class="tag">'+m.tag+'</p></div>';
  h += '<div class="goal"><b>By the end you can</b>'+m.goal+'</div>';
  h += '<div class="meta"><span>'+m.lessons.length+' lessons</span><span>About '+m.mins+' minutes</span><span>1 check question</span></div>';
  h += '<nav class="jump" aria-label="Lessons in this module">'+m.lessons.map(function(l,i){ return '<a href="#lesson-'+(i+1)+'" data-act="jump" data-i="'+(i+1)+'">'+(i+1)+'. '+l.t+'</a>'; }).join('')+'<a href="#check-'+m.n+'" data-act="jump" data-i="check-'+m.n+'">Module check</a></nav>';
  m.lessons.forEach(function(l,i){ h += lessonHTML(m,l,i); });
  h += '<div id="checkwrap">'+checkHTML(m)+'</div>';
  var pv = byN(m.n-1), nx = byN(m.n+1);
  h += '<div class="pn">'+(pv?'<a href="#module-'+pv.n+'">← Module '+pv.n+': '+pv.title+'</a>':'<a href="#home">← Course home</a>')+(nx?'<a href="#module-'+nx.n+'">Module '+nx.n+': '+nx.title+' →</a>':'<a href="#mastery">Mastery page →</a>')+'</div>';
  return h;
}

var SELF = [
  `I can explain what AI is, and why it sometimes makes things up.`,
  `I can turn a vague idea into a 5-part prompt in under two minutes.`,
  `I can break a big job into a prompt chain and fix a failing prompt.`,
  `I can write, research, code, and design with AI, and verify the results.`,
  `I can map a repetitive task and design an automation for it.`,
  `I can reverse engineer a result I admire into my own template.`,
  `I have one clear offer and 3 samples I can show someone today.`,
  `I have had real conversations with potential customers.`,
  `I have delivered at least one project (paid or pilot) and asked for feedback.`,
  `I know what is hype, and I run my work honestly.`
];

function masteryHTML(){
  var dc = doneCount(), all = dc===TOTAL;
  var h = '<div class="eyebrow">Mastery</div><div class="hero"><h1>Your <span class="mk">mastery</span> page</h1><p class="lead">'+(all?'You passed every module. Now prove it with real work. The capstone below turns skill into income.':'Pass all '+TOTAL+' module checks to unlock your certificate. You have passed '+dc+' so far.')+'</p></div>';
  h += '<div class="stats"><div class="stat"><b>'+dc+'/'+TOTAL+'</b><span>module checks passed</span></div><div class="stat"><b>'+exCount()+'/'+lessonTotal()+'</b><span>exercises done</span></div><div class="stat"><b>'+countDays()+'/30</b><span>roadmap days done</span></div></div>';
  h += '<h2 class="sec-t">Skills you unlock</h2><ul class="msk">';
  M.forEach(function(m){ var got = !!S.c[m.n]; h += '<li class="'+(got?'got':'lock')+'"><i>'+(got?'✓ '+m.n:m.n)+'</i><span>'+m.can+'</span></li>'; });
  h += '</ul>';
  h += '<h2 class="sec-t">Capstone: three proofs of mastery</h2><div class="cap"><div><h4>1. Deliver</h4><p>Complete one real project for a real person, paid or as a free pilot, and collect a testimonial.</p></div><div><h4>2. Show</h4><p>Publish a one-page portfolio with 3 samples, your offer sentence and your "How I work" promise.</p></div><div><h4>3. Teach</h4><p>Teach one friend how to write a 5-part prompt. Teaching is the final test of understanding.</p></div></div>';
  h += '<h2 class="sec-t">Honest self-check</h2><ul class="msk" id="selfchk">';
  SELF.forEach(function(s,i){ var on = !!S.m[i]; h += '<li class="'+(on?'got':'')+'"><label class="tick" style="grid-column:1 / -1;font-weight:500"><input type="checkbox" data-act="self" data-i="'+i+'"'+(on?' checked':'')+'><span>'+s+'</span></label></li>'; });
  h += '</ul>';
  h += '<h2 class="sec-t">Certificate</h2>';
  if(all){
    h += '<div class="cert"><div class="eyebrow">Certificate of completion</div><h3>AI Mastery Course</h3><div class="nm" id="certname">'+esc(S.n||'Your name')+'</div><p>has completed all '+TOTAL+' modules covering AI foundations, prompt engineering, hands-on skills, income paths and a 30-day launch plan.</p><p style="margin-top:16px"><input id="nameinput" type="text" maxlength="40" placeholder="Type your name" value="'+esc(S.n)+'" aria-label="Your name for the certificate"></p></div>';
  } else {
    h += '<div class="lockbox">Locked. Pass the remaining '+(TOTAL-dc)+' module check'+(TOTAL-dc===1?'':'s')+' to unlock it.</div><div class="btns" style="justify-content:center"><a class="btn acc" href="#module-'+(nextUndone()||1)+'">Continue with Module '+(nextUndone()||1)+'</a></div>';
  }
  h += '<p class="foot">What to do next: repeat the 30-day review every month, add one new skill at a time, and keep your prompt library growing. Results depend on your effort and market, and nothing here guarantees income.</p>';
  return h;
}
function countDays(){ var c=0; for(var k in S.d){ if(S.d[k]) c++; } return c; }

/* ---------- routing ---------- */
function route(noScroll){
  var h = location.hash.slice(1) || 'home', m = /^module-(\d+)$/.exec(h), html = '', title = 'AI Mastery Course';
  if(m && byN(parseInt(m[1],10))){ var mod = byN(parseInt(m[1],10)); html = moduleHTML(mod); title = 'Module '+mod.n+' · '+mod.title; }
  else if(h==='mastery'){ html = masteryHTML(); title = 'Mastery · AI Mastery Course'; }
  else if(/^(lesson-\d+|check-\d+|day-\d+)$/.test(h)){ return; }
  else { html = homeHTML(); }
  view.innerHTML = html;
  view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
  document.title = title;
  updateChrome();
  closeMenu();
  if(!noScroll) window.scrollTo(0,0);
}
window.addEventListener('hashchange', function(){ route(); });

/* ---------- menu ---------- */
var sideEl = document.getElementById('side'), scrim = document.getElementById('scrim');
function openMenu(){ sideEl.classList.add('open'); scrim.classList.add('open'); }
function closeMenu(){ sideEl.classList.remove('open'); scrim.classList.remove('open'); }
document.getElementById('menu').addEventListener('click', openMenu);
scrim.addEventListener('click', closeMenu);
document.getElementById('theme').addEventListener('click', function(){
  var dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
    (!document.documentElement.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  S.theme = dark ? 'light' : 'dark'; save(); applyTheme();
});

/* ---------- actions ---------- */
function fallbackCopy(el){
  try{
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    return document.execCommand && document.execCommand('copy');
  }catch(e){ return false; }
}
function flash(btn, ok){
  var old = btn.getAttribute('data-label') || btn.textContent;
  btn.setAttribute('data-label', old);
  btn.textContent = ok ? 'Copied' : 'Press Ctrl+C';
  if(ok) btn.classList.add('ok');
  setTimeout(function(){ btn.textContent = old; btn.classList.remove('ok'); }, 1600);
}
document.addEventListener('click', function(e){
  var t = e.target.closest('[data-act]');
  if(!t) return;
  var act = t.getAttribute('data-act');
  if(act==='copy'){
    var el = document.getElementById(t.getAttribute('data-t'));
    if(!el) return;
    var text = el.textContent;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ flash(t,true); }).catch(function(){ flash(t, fallbackCopy(el)); });
    } else { flash(t, fallbackCopy(el)); }
  } else if(act==='ans'){
    var n = parseInt(t.getAttribute('data-m'),10), o = parseInt(t.getAttribute('data-o'),10), mod = byN(n);
    if(o === mod.check.a){ S.c[n] = true; save(); }
    else { (tried[n] = tried[n] || []).push(o); }
    document.getElementById('checkwrap').innerHTML = checkHTML(mod);
    updateChrome();
    var nx = document.querySelector('.next') || document.getElementById('check-'+n);
    if(nx && S.c[n]) nx.scrollIntoView({behavior:'smooth', block:'center'});
  } else if(act==='jump'){
    e.preventDefault();
    var id = t.getAttribute('data-i'); id = /^\d+$/.test(id) ? 'lesson-'+id : id;
    var target = document.getElementById(id); if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  } else if(act==='top'){
    e.preventDefault(); var f = document.getElementById('lesson-1'); if(f) f.scrollIntoView({behavior:'smooth'});
  }
});
document.addEventListener('change', function(e){
  var t = e.target.closest('[data-act]');
  if(!t) return;
  var act = t.getAttribute('data-act');
  if(act==='ex'){ S.e[t.getAttribute('data-k')] = t.checked; save(); }
  else if(act==='day'){
    var d = t.getAttribute('data-d'); S.d[d] = t.checked; save();
    var row = document.getElementById('day-'+d); if(row) row.classList.toggle('on', t.checked);
  } else if(act==='self'){
    S.m[t.getAttribute('data-i')] = t.checked; save();
    t.closest('li').classList.toggle('got', t.checked);
  }
});
document.addEventListener('input', function(e){
  if(e.target.id==='nameinput'){
    S.n = e.target.value; save();
    var c = document.getElementById('certname'); if(c) c.textContent = S.n || 'Your name';
  }
});

route();
})();
