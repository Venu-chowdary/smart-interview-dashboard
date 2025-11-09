// js/app.js
document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const escapeHtml = s => String(s || '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

  // UI elements
  const navItems = $$('.nav-item');
  const hamburger = $('#hamburger');
  const navCenter = $('.nav-center');
  const themeToggle = $('#themeToggle');
  const nameInput = $('#nameInput');
  const saveNameBtn = $('#saveName');
  const subjectsShort = $('#subjectsShort');

  // Resources
  const resourceSubjectSel = $('#resourceSubject');
  const resourceListEl = $('#resourceList');
  const checklistEl = $('#videoChecklist');
  const openAllBtn = $('#openAll');
  const subjectProgressEl = $('#subjectProgress');

  // Quiz
  const subjectSelect = $('#subjectSelect');
  const startQuizBtn = $('#startQuiz');
  const quizCard = $('#quizCard');
  const qText = $('#qText');
  const qOptions = $('#qOptions');
  const prevQ = $('#prevQ');
  const nextQ = $('#nextQ');
  const submitQ = $('#submitQ');
  const scoreBox = $('#quizScoreBox');
  const scoreText = $('#scoreText');
  const resetQuiz = $('#resetQuiz');

  // Notes
  const notesInput = $('#notesInput');
  const saveNoteBtn = $('#saveNote');
  const clearNotesBtn = $('#clearNotes');
  const downloadNotesBtn = $('#downloadNotes');
  const savedNotesContainer = $('#savedNotes');

  // Charts
  const pieCanvas = $('#pieChart');
  const lineCanvas = $('#lineChart');
  const timeBtns = $$('.time-btn');

  const SUBJECTS = ['dsa','dbms','system','os','cn','behavioral'];

  // ---------- Theme & profile ----------
  function applySavedTheme(){
    const t = localStorage.getItem('sid-theme') || 'light';
    if(t === 'dark'){ document.body.classList.add('dark'); themeToggle.textContent='☀️'; }
    else { document.body.classList.remove('dark'); themeToggle.textContent='🌙'; }
  }
  applySavedTheme();
  themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('sid-theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    redrawCharts();
  });

  function loadName(){
    const n = localStorage.getItem('sid-name') || '';
    if(n){ nameInput.value = n; $('#greeting') && ($('#greeting').textContent = `Hello, ${n}`); }
  }
  loadName();
  saveNameBtn?.addEventListener('click', ()=> {
    const v = nameInput.value.trim(); if(!v) return alert('Please type a name');
    localStorage.setItem('sid-name', v); $('#greeting') && ($('#greeting').textContent = `Hello, ${v}`);
  });

  // ---------- Hamburger (mobile) ----------
  hamburger?.addEventListener('click', () => {
    const open = navCenter.style.display !== 'flex';
    navCenter.style.display = open ? 'flex' : 'none';
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // ---------- Smooth nav + active highlight ------
  navItems.forEach(a => {
    a.addEventListener('click', (e) => {
      navItems.forEach(n => n.classList.remove('active'));
      a.classList.add('active');
      const id = a.dataset.target;
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // hide mobile nav after click
      if(window.innerWidth <= 1024) navCenter.style.display = 'none';
    });
  });

  // quick links
  $$('.quick').forEach(btn => btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    document.querySelector(`.nav-item[data-target="${target}"]`).click();
  }));

  // ---------- Subjects list (dashboard) ----------
  (function renderSubjects(){
    subjectsShort.innerHTML = '';
    SUBJECTS.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s.toUpperCase();
      subjectsShort.appendChild(li);
    });
  })();

  // ---------- Notes ----------
  let notes = JSON.parse(localStorage.getItem('sid-notes') || '[]');
  function renderNotes(){
    if(!savedNotesContainer) return;
    savedNotesContainer.innerHTML = '';
    if(!notes.length){ savedNotesContainer.innerHTML = '<p class="muted">No notes yet.</p>'; return; }
    notes.forEach((n, idx) => {
      const div = document.createElement('div'); div.className = 'note-item';
      const text = document.createElement('div'); text.innerHTML = escapeHtml(n.text);
      const meta = document.createElement('div'); meta.className = 'note-meta'; meta.textContent = n.date;
      const btn = document.createElement('button'); btn.className = 'note-remove'; btn.textContent = '✖';
      btn.addEventListener('click', ()=> { notes.splice(idx,1); localStorage.setItem('sid-notes', JSON.stringify(notes)); renderNotes(); });
      div.appendChild(text); div.appendChild(meta); div.appendChild(btn);
      savedNotesContainer.appendChild(div);
    });
  }
  saveNoteBtn?.addEventListener('click', ()=> {
    const txt = (notesInput && notesInput.value.trim()) || '';
    if(!txt) return alert('Note is empty');
    notes.unshift({ text: txt, date: new Date().toLocaleString() });
    localStorage.setItem('sid-notes', JSON.stringify(notes));
    notesInput.value = '';
    renderNotes();
  });
  clearNotesBtn?.addEventListener('click', ()=> { notes = []; localStorage.setItem('sid-notes', JSON.stringify(notes)); renderNotes(); });
  downloadNotesBtn?.addEventListener('click', ()=> {
    const blob = new Blob([notes.map(n=>`${n.date}\n${n.text}\n\n`).join('')], { type:'text/plain' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'notes.txt'; a.click(); URL.revokeObjectURL(url);
  });
  renderNotes();

  // ---------- Resources & checklist (state saved in localStorage) ----------
  function getSubjectState(sub){
    const raw = localStorage.getItem(`sid-prog-${sub}`);
    if(raw) try { return JSON.parse(raw); } catch(e){}
    const bank = (typeof RESOURCES_BANK !== 'undefined' && RESOURCES_BANK[sub]) ? RESOURCES_BANK[sub] : null;
    const checklist = bank && Array.isArray(bank.checklist) ? bank.checklist.map(it=>({ id: it.id, title: it.title, done:false })) : [];
    return { checklist };
  }
  function saveSubjectState(sub, state){ localStorage.setItem(`sid-prog-${sub}`, JSON.stringify(state)); }
  function computePct(state){ const list = state.checklist || []; if(list.length === 0) return 0; const done = list.filter(i=>i.done).length; return Math.round((done / list.length) * 100); }

  function renderResourcesForSubject(sub){
    resourceListEl.innerHTML = '';
    checklistEl.innerHTML = '';

    const bank = (typeof RESOURCES_BANK !== 'undefined' && RESOURCES_BANK[sub]) ? RESOURCES_BANK[sub] : { videos:[], articles:[], checklist:[] };
    // videos block
    const vWrap = document.createElement('div'); vWrap.innerHTML = '<h4>Videos</h4>';
    const vList = document.createElement('ul');
    if(bank.videos && bank.videos.length){
      bank.videos.forEach(v => {
        const li = document.createElement('li'); li.className = 'resource-item';
        const a = document.createElement('a'); a.href = v.url; a.textContent = v.title; a.target = '_blank'; a.rel='noopener';
        li.appendChild(a); vList.appendChild(li);
      });
    } else vList.innerHTML = '<li class="resource-item">No videos available.</li>';
    vWrap.appendChild(vList); resourceListEl.appendChild(vWrap);

    // articles block
    const aWrap = document.createElement('div'); aWrap.innerHTML = '<h4>Articles</h4>';
    const aList = document.createElement('ul');
    if(bank.articles && bank.articles.length){
      bank.articles.forEach(a => {
        const li = document.createElement('li'); li.className = 'resource-item';
        const link = document.createElement('a'); link.href = a.url; link.textContent = a.title; link.target = '_blank'; link.rel='noopener';
        li.appendChild(link); aList.appendChild(li);
      });
    } else aList.innerHTML = '<li class="resource-item">No articles available.</li>';
    aWrap.appendChild(aList); resourceListEl.appendChild(aWrap);

    // checklist block (interactive)
    const state = getSubjectState(sub);
    const chkWrap = document.createElement('div'); chkWrap.innerHTML = '<h4>Checklist</h4>';
    const chkList = document.createElement('ul'); chkList.style.listStyle='none';
    if(state.checklist && state.checklist.length){
      state.checklist.forEach((item, idx) => {
        const li = document.createElement('li'); li.className = 'resource-item';
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.id = `chk-${sub}-${item.id}`; cb.checked = !!item.done;
        cb.addEventListener('change', (e) => {
          const s = getSubjectState(sub);
          s.checklist[idx].done = e.target.checked;
          saveSubjectState(sub, s);
          updateSubjectProgressUI(sub, s);
          renderProgressCards();
          redrawCharts();
        });
        const lbl = document.createElement('label'); lbl.setAttribute('for', cb.id); lbl.textContent = item.title;
        li.appendChild(cb); li.appendChild(lbl); chkList.appendChild(li);
      });
    } else chkList.innerHTML = '<li class="resource-item">No checklist items.</li>';
    chkWrap.appendChild(chkList); checklistEl.appendChild(chkWrap);

    updateSubjectProgressUI(sub, state);
  }

  function updateSubjectProgressUI(sub, state){
    const pct = computePct(state);
    subjectProgressEl && (subjectProgressEl.textContent = pct + '%');
    const bar = document.querySelector(`#bar-${sub}`);
    const pctEl = document.querySelector(`#pct-${sub}`);
    if(bar) bar.style.width = pct + '%';
    if(pctEl) pctEl.textContent = pct;
  }

  openAllBtn?.addEventListener('click', () => {
    const sub = resourceSubjectSel.value;
    const bank = RESOURCES_BANK[sub] || { videos:[], articles:[] };
    const all = [...(bank.videos||[]), ...(bank.articles||[])];
    if(all.length === 0) return alert('No links to open');
    // browser may block many tabs; expected
    all.forEach(item => window.open(item.url, '_blank'));
  });

  resourceSubjectSel?.addEventListener('change', () => {
    renderResourcesForSubject(resourceSubjectSel.value);
  });

  // ---------- Progress cards ----------
  function renderProgressCards(){
    const container = $('#progressCards'); if(!container) return;
    container.innerHTML = '';
    SUBJECTS.forEach(sub => {
      const state = getSubjectState(sub);
      const pct = computePct(state);
      const card = document.createElement('div'); card.className = 'card';
      card.innerHTML = `<h4>${sub.toUpperCase()}</h4>
        <div class="progress-bar"><span id="bar-${sub}" style="width:${pct}%"></span></div>
        <p><strong id="pct-${sub}">${pct}</strong>% Completed</p>`;
      container.appendChild(card);
    });
  }

  renderProgressCards();
  renderResourcesForSubject(resourceSubjectSel ? resourceSubjectSel.value : 'dsa');

  // ---------- QUIZ ----------
  let currentSubject = null, questions = [], qIndex = 0, userAnswers = [];

  function showQuizUI(show){
    if(quizCard) quizCard.style.display = show ? 'block' : 'none';
    if(scoreBox) scoreBox.style.display = show ? 'inline-flex' : 'none';
  }

  function loadSubjectQuestions(sub){
    currentSubject = sub;
    questions = (typeof QUIZ_BANK !== 'undefined' && QUIZ_BANK[sub]) ? QUIZ_BANK[sub] : [];
    qIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    showQuizUI(questions.length > 0);
    renderQuestion();
    updateQuizScoreUI();
  }

  function renderQuestion(){
    if(!qText || !qOptions) return;
    if(!questions || questions.length === 0){
      qText.textContent = 'No questions for this subject.';
      qOptions.innerHTML = '';
      updateQuizScoreUI();
      return;
    }
    const q = questions[qIndex];
    qText.textContent = `Q${qIndex + 1}. ${q.q}`;
    qOptions.innerHTML = '';

    q.options.forEach((opt, optIdx) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      const id = `q${qIndex}_opt${optIdx}`;
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `q_${qIndex}`;
      radio.id = id;
      radio.value = opt;

      const label = document.createElement('label');
      label.setAttribute('for', id);
      label.innerHTML = escapeHtml(opt);

      if(userAnswers[qIndex]){
        const { selected, correct } = userAnswers[qIndex];
        if(selected === opt){
          radio.checked = true;
          label.classList.add(correct ? 'correct' : 'wrong');
        }
      }

      radio.addEventListener('change', () => {
        const isCorrect = (opt === q.ans || opt === q.answer);
        userAnswers[qIndex] = { selected: opt, correct: isCorrect };
        Array.from(qOptions.querySelectorAll('label')).forEach(l => l.classList.remove('correct','wrong'));
        label.classList.add(isCorrect ? 'correct' : 'wrong');
        updateQuizScoreUI();
      });

      li.appendChild(radio);
      li.appendChild(label);
      qOptions.appendChild(li);
    });
    updateQuizScoreUI();
  }

  startQuizBtn?.addEventListener('click', () => {
    const s = subjectSelect ? subjectSelect.value : null;
    if(!s) return alert('Select a subject first');
    loadSubjectQuestions(s);
    // switch to Quiz nav highlight
    $('.nav-item.active') && $('.nav-item.active').classList.remove('active');
    document.querySelector('.nav-item[data-target="quiz"]')?.classList.add('active');
    // scroll to top of quiz
    document.getElementById('quiz')?.scrollIntoView({behavior:'smooth', block:'start'});
  });

  nextQ?.addEventListener('click', () => {
    if(!questions || questions.length === 0) return;
    qIndex = (qIndex + 1) % questions.length;
    renderQuestion();
  });

  prevQ?.addEventListener('click', () => {
    if(!questions || questions.length === 0) return;
    qIndex = (qIndex - 1 + questions.length) % questions.length;
    renderQuestion();
  });

  submitQ?.addEventListener('click', () => {
    if(!questions || questions.length === 0) return alert('No questions in this subject.');
    const total = questions.length;
    const correct = userAnswers.filter(x => x && x.correct).length;
    alert(`You scored ${correct} / ${total} in ${ (currentSubject||'').toUpperCase() }`);
    // save best score
    try {
      const key = `sid-quiz-best-${currentSubject}`;
      const prev = parseInt(localStorage.getItem(key) || '-1', 10);
      if(correct > prev) localStorage.setItem(key, correct);
    } catch(e){}
    updateQuizScoreUI();
  });

  resetQuiz?.addEventListener('click', () => {
    userAnswers = Array(questions.length).fill(null);
    qIndex = 0;
    renderQuestion();
    updateQuizScoreUI();
  });

  function updateQuizScoreUI(){
    if(!scoreText) return;
    const total = questions.length || 0;
    const correct = userAnswers.filter(x => x && x.correct).length;
    scoreText.textContent = `Score: ${correct} / ${total}`;
    if(scoreBox) scoreBox.style.display = total ? 'inline-flex' : 'none';
  }

  // initialize quiz silently (so dropdown shows right)
  const initialSub = subjectSelect ? subjectSelect.value : null;
  if(initialSub && typeof QUIZ_BANK !== 'undefined') {
    currentSubject = initialSub;
    questions = QUIZ_BANK[initialSub] || [];
    userAnswers = Array(questions.length).fill(null);
    updateQuizScoreUI();
  }

  // ---------- Charts (pie & line) ----------
  let pieChart = null, lineChart = null;
  function getCompletionTotals(){
    let done = 0, total = 0;
    SUBJECTS.forEach(s => {
      const st = getSubjectState(s);
      st.checklist.forEach(i => { total++; if(i.done) done++; });
    });
    return { done, total, remaining: Math.max(0, total - done) };
  }

  function drawPieChart(){
    if(!pieCanvas) return;
    const ctx = pieCanvas.getContext('2d');
    const { done, remaining } = getCompletionTotals();
    const isDark = document.body.classList.contains('dark');
    const colors = [ isDark ? '#2dd4bf' : '#00b894', isDark ? '#334155' : '#e6eef8' ];
    if(pieChart) pieChart.destroy();
    pieChart = new Chart(ctx, {
      type: 'doughnut',
      data: { labels: ['Completed','Remaining'], datasets: [{ data: [done, remaining], backgroundColor: colors }] },
      options: { responsive:true, plugins:{ legend:{ position:'bottom', labels:{ color: isDark ? '#e6eef8' : '#0f1724' } } } }
    });
  }

  let currentRange = 'daily';
  function sampleLineData(range){
    if(range === 'daily') return { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], data:[2,4,3,6,5,4,7] };
    if(range === 'monthly') return { labels:[...Array(12)].map((_,i)=>`M${i+1}`), data: Array.from({length:12}, ()=> Math.floor(Math.random()*30)+5) };
    return { labels:[...Array(12)].map((_,i)=>`${2016 + i}`), data: Array.from({length:12}, ()=> Math.floor(Math.random()*200)+50) };
  }

  function drawLineChart(range){
    if(!lineCanvas) return;
    const ctx = lineCanvas.getContext('2d');
    const sample = sampleLineData(range);
    const isDark = document.body.classList.contains('dark');
    if(lineChart) lineChart.destroy();
    lineChart = new Chart(ctx, {
      type: 'line',
      data: { labels: sample.labels, datasets: [{ label: 'Activity', data: sample.data, borderColor: isDark? '#4facfe' : '#2563eb', backgroundColor: isDark? 'rgba(79,172,254,0.12)' : 'rgba(37,99,235,0.08)', fill:true, tension:0.3 }]},
      options: { responsive:true, plugins:{ legend:{ labels:{ color: isDark? '#e6eef8' : '#0f1724' } } }, scales:{ x:{ ticks:{ color:isDark? '#e6eef8' : '#0f1724' } }, y:{ ticks:{ color:isDark? '#e6eef8' : '#0f1724' }, beginAtZero:true } } }
    });
  }

  timeBtns.forEach(btn => btn.addEventListener('click', () => {
    timeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentRange = btn.dataset.range;
    drawLineChart(currentRange);
  }));

  function redrawCharts(){
    drawPieChart();
    drawLineChart(currentRange);
  }

  // initial draw
  drawPieChart();
  drawLineChart(currentRange);

  // ---------- Helpers ----------
  function getSubjectState(sub){
    const raw = localStorage.getItem(`sid-prog-${sub}`);
    if(raw) try { return JSON.parse(raw); } catch(e){}
    const bank = (typeof RESOURCES_BANK !== 'undefined' && RESOURCES_BANK[sub]) ? RESOURCES_BANK[sub] : null;
    const checklist = bank && Array.isArray(bank.checklist) ? bank.checklist.map(it => ({ id: it.id, title: it.title, done:false })) : [];
    return { checklist };
  }

  // ensure progress cards & resources are up-to-date when page loads
  function refreshEverything(){
    renderProgressCards();
    renderResourcesForSubject(resourceSubjectSel ? resourceSubjectSel.value : 'dsa');
    redrawCharts();
  }
  function renderProgressCards(){
    const container = $('#progressCards'); if(!container) return;
    container.innerHTML = '';
    SUBJECTS.forEach(sub => {
      const st = getSubjectState(sub);
      const pct = computePct(st);
      const card = document.createElement('div'); card.className = 'card';
      card.innerHTML = `<h4>${sub.toUpperCase()}</h4>
        <div class="progress-bar"><span id="bar-${sub}" style="width:${pct}%"></span></div>
        <p><strong id="pct-${sub}">${pct}</strong>% Completed</p>`;
      container.appendChild(card);
    });
  }

  refreshEverything();

  // repaint charts on resize
  window.addEventListener('resize', ()=>{ redrawCharts(); });

});
