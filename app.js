// ---- storage helpers ----
const KEY = "fitness-circle-progress-v1";
function loadState() {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? { points:0, progress:{} }; }
  catch { return { points:0, progress:{} }; }
}
function saveState(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
function resetState() { localStorage.removeItem(KEY); location.reload(); }

// ---- state ----
let state = loadState();

// ---- DOM refs ----
const circleListEl = document.getElementById("circleList");
const headerEl = document.getElementById("currentCircleHeader");
const milestonesEl = document.getElementById("milestones");
const pointsTotalEl = document.getElementById("pointsTotal");
const resetBtn = document.getElementById("resetBtn");

// ---- render circles ----
function renderCircles() {
  circleListEl.innerHTML = "";
  CIRCLES.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "circle-btn";
    btn.innerHTML = `
      <div class="circle-meta">
        <div class="circle-icon" style="background:${c.color}20;border:1px solid ${c.color}55;color:${c.color}">${c.icon}</div>
        <div>
          <div><strong>${c.name}</strong></div>
          <div class="small">${byCircle(c.id).length} milestones</div>
        </div>
      </div>
      <div>›</div>
    `;
    btn.addEventListener("click", () => openCircle(c.id));
    circleListEl.appendChild(btn);
  });
}

// ---- open circle ----
function openCircle(circleId) {
  const c = CIRCLES.find(x => x.id === circleId);
  headerEl.innerHTML = `<h2>${c.icon} ${c.name}</h2>`;
  renderMilestones(circleId);
}

// ---- progress utils ----
function getProgress(milestoneId) {
  return state.progress[milestoneId]?.value ?? 0;
}
function setProgress(milestoneId, value) {
  if (!state.progress[milestoneId]) state.progress[milestoneId] = { value:0, completed:false, awarded:false };
  state.progress[milestoneId].value = value;
  saveState(state);
}
function completeMilestone(m) {
  if (!state.progress[m.id]) state.progress[m.id] = { value:m.target, completed:true, awarded:false };
  state.progress[m.id].completed = true;
  if (!state.progress[m.id].awarded) {
    state.points += m.points;
    state.progress[m.id].awarded = true;
  }
  saveState(state);
  updatePoints();
}

// ---- render milestones ----
function renderMilestones(circleId) {
  milestonesEl.innerHTML = "";
  byCircle(circleId).forEach(m => {
    const val = getProgress(m.id);
    const pct = Math.min(100, Math.round((val / m.target) * 100));
    const done = state.progress[m.id]?.completed;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="row">
        <div>
          <div><strong>${m.title}</strong> ${done ? '<span class="badge">Completed</span>' : ''}</div>
          <div class="small">${m.desc}</div>
        </div>
        <div class="small">+${m.points} pts</div>
      </div>
      <div class="progress-wrap"><div class="progress" style="width:${pct}%"></div></div>
      <div class="row">
        <div class="small">${val} / ${m.target} ${m.unit}</div>
        <div class="actions">
          <button class="secondary" data-action="add-1">+1 ${m.unit === "km" || m.unit === "games" ? m.unit : ""}</button>
          <button class="secondary" data-action="add-5">+5</button>
          <button class="primary ${done ? 'done' : ''}" data-action="complete">${done ? 'Completed' : 'Mark Complete'}</button>
        </div>
      </div>
    `;

    const add = delta => {
      const newVal = Math.max(0, +(getProgress(m.id) + delta).toFixed(2));
      setProgress(m.id, newVal);
      renderMilestones(circleId);
    };

    card.querySelector('[data-action="add-1"]').onclick = () => add( m.unit === "min" ? 5 : 1 );
    card.querySelector('[data-action="add-5"]').onclick = () => add( m.unit === "min" ? 15 : 5 );
    card.querySelector('[data-action="complete"]').onclick = () => {
      completeMilestone(m);
      renderMilestones(circleId);
    };

    milestonesEl.appendChild(card);
  });
}

// ---- points ----
function updatePoints() {
  pointsTotalEl.textContent = state.points;
}

// ---- init ----
renderCircles();
updatePoints();
resetBtn.onclick = resetState;
