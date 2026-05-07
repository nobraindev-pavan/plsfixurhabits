// ==========================================
//  HABIT GARDEN — script.js
// ==========================================

// ---- Storage keys ----
const HABITS_KEY   = 'hg_habits';
const LAST_DATE_KEY = 'hg_last_date';

// ---- State ----
let habits = [];

// ---- Date helper ----
function getTodayStr() {
  // Returns "YYYY-MM-DD" for today
  return new Date().toISOString().split('T')[0];
}

// ==========================================
//  DATA: Load, Save, Daily Reset
// ==========================================

function loadData() {
  // Load habits from localStorage (or start with empty array)
  const saved = localStorage.getItem(HABITS_KEY);
  habits = saved ? JSON.parse(saved) : [];

  // Check if the day has changed since last visit
  const lastDate = localStorage.getItem(LAST_DATE_KEY);
  const today    = getTodayStr();

  if (lastDate && lastDate !== today) {
    // It's a new day! Reset daily completions and handle streaks
    habits.forEach(habit => {
      if (!habit.completedToday) {
        // Missed yesterday → break the streak
        habit.streak = 0;
      }
      habit.completedToday = false; // reset for the new day
    });
    saveData();
  }

  // Store today's date so we can detect tomorrow
  localStorage.setItem(LAST_DATE_KEY, today);
}

function saveData() {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

// ==========================================
//  HABIT ACTIONS
// ==========================================

function addHabit() {
  const input = document.getElementById('habit-input');
  const name  = input.value.trim();
  if (!name) {
    input.focus();
    return;
  }

  const newHabit = {
    id:               Date.now(),      // unique ID
    name:             name,
    streak:           0,               // consecutive days completed
    totalCompletions: 0,               // all-time completions
    completedToday:   false,
    createdAt:        getTodayStr()
  };

  habits.push(newHabit);
  saveData();
  input.value = '';
  input.focus();
  renderAll();
}

function toggleComplete(id) {
  const habit = habits.find(h => h.id === id);
  if (!habit) return;

  if (!habit.completedToday) {
    // Mark as done today
    habit.completedToday   = true;
    habit.streak          += 1;
    habit.totalCompletions += 1;
    showCelebration();
  } else {
    // Undo: uncheck the habit
    habit.completedToday   = false;
    habit.streak           = Math.max(0, habit.streak - 1);
    habit.totalCompletions = Math.max(0, habit.totalCompletions - 1);
  }

  saveData();
  renderAll();
}

function deleteHabit(id) {
  if (!confirm('Remove this plant from your garden?')) return;
  habits = habits.filter(h => h.id !== id);
  saveData();
  renderAll();
}

// ==========================================
//  PLANT GROWTH
//  Stage is based on current streak length
// ==========================================

function getPlantStage(habit) {
  const s = habit.streak;
  if (s === 0 && !habit.completedToday) return 0; // seed
  if (s <= 2)  return 1; // sprout
  if (s <= 5)  return 2; // seedling
  if (s <= 9)  return 3; // growing
  if (s <= 19) return 4; // thriving (full bush)
  return 5;              // blooming (flowering)
}

// Returns an inline SVG string for each plant stage
function getPlantSVG(stage) {
  const svgs = [

    // --- Stage 0: Seed ---
    `<svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="52" height="14" rx="7" fill="#A0784E"/>
      <ellipse cx="40" cy="68" rx="22" ry="5" fill="#8B6340" opacity="0.4"/>
      <ellipse cx="40" cy="66" rx="6" ry="4.5" fill="#6B4E1D"/>
      <ellipse cx="40" cy="65.5" rx="3.5" ry="2.5" fill="#9B7A30"/>
    </svg>`,

    // --- Stage 1: Sprout ---
    `<svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="52" height="14" rx="7" fill="#A0784E"/>
      <ellipse cx="40" cy="68" rx="22" ry="5" fill="#8B6340" opacity="0.4"/>
      <!-- stem -->
      <line x1="40" y1="68" x2="40" y2="50" stroke="#5C8A3C" stroke-width="3.5" stroke-linecap="round"/>
      <!-- two small leaves -->
      <ellipse cx="32" cy="57" rx="9" ry="5.5" fill="#6AAD40" transform="rotate(-30 32 57)"/>
      <ellipse cx="48" cy="55" rx="9" ry="5.5" fill="#7BC44F" transform="rotate(30 48 55)"/>
      <!-- tip bud -->
      <ellipse cx="40" cy="49" rx="4.5" ry="6" fill="#5C9E34"/>
    </svg>`,

    // --- Stage 2: Seedling ---
    `<svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="52" height="14" rx="7" fill="#A0784E"/>
      <ellipse cx="40" cy="68" rx="22" ry="5" fill="#8B6340" opacity="0.4"/>
      <!-- curved stem -->
      <path d="M40 68 Q37 54 40 38" stroke="#5C8A3C" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- big left leaf -->
      <ellipse cx="27" cy="57" rx="14" ry="8.5" fill="#6AAD40" transform="rotate(-28 27 57)"/>
      <!-- big right leaf -->
      <ellipse cx="53" cy="54" rx="14" ry="8.5" fill="#7BC44F" transform="rotate(28 53 54)"/>
      <!-- top leaf -->
      <ellipse cx="40" cy="38" rx="7.5" ry="11" fill="#5C9E34"/>
    </svg>`,

    // --- Stage 3: Growing plant ---
    `<svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="52" height="14" rx="7" fill="#A0784E"/>
      <ellipse cx="40" cy="68" rx="22" ry="5" fill="#8B6340" opacity="0.4"/>
      <!-- main stem -->
      <path d="M40 68 Q36 50 40 28" stroke="#4A7A2C" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <!-- side branches -->
      <path d="M38 60 Q24 52 18 45" stroke="#5C8A3C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M39 50 Q54 43 60 36" stroke="#5C8A3C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- leaves on branches -->
      <ellipse cx="17" cy="43" rx="13" ry="7.5" fill="#6AAD40" transform="rotate(-20 17 43)"/>
      <ellipse cx="61" cy="34" rx="13" ry="7.5" fill="#7BC44F" transform="rotate(20 61 34)"/>
      <ellipse cx="29" cy="50" rx="11" ry="7"   fill="#5C9E34" transform="rotate(-35 29 50)"/>
      <!-- top canopy -->
      <ellipse cx="40" cy="27" rx="10" ry="13" fill="#6AAD40"/>
    </svg>`,

    // --- Stage 4: Full bush (thriving) ---
    `<svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="52" height="14" rx="7" fill="#A0784E"/>
      <ellipse cx="40" cy="68" rx="22" ry="5" fill="#8B6340" opacity="0.4"/>
      <!-- stem -->
      <path d="M40 68 Q36 50 40 24" stroke="#3D6B24" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- branches -->
      <path d="M38 60 Q22 52 15 45" stroke="#5C8A3C" stroke-width="3" fill="none"/>
      <path d="M39 50 Q55 43 62 36" stroke="#5C8A3C" stroke-width="3" fill="none"/>
      <path d="M40 42 Q25 34 20 26" stroke="#5C8A3C" stroke-width="2" fill="none"/>
      <path d="M40 42 Q55 34 60 26" stroke="#5C8A3C" stroke-width="2" fill="none"/>
      <!-- leaf clusters -->
      <ellipse cx="14" cy="42" rx="14" ry="9" fill="#5C9E34" transform="rotate(-22 14 42)"/>
      <ellipse cx="63" cy="33" rx="14" ry="9" fill="#6AAD40" transform="rotate(22 63 33)"/>
      <ellipse cx="19" cy="23" rx="13" ry="8" fill="#7BC44F" transform="rotate(-15 19 23)"/>
      <ellipse cx="60" cy="23" rx="13" ry="8" fill="#6AAD40" transform="rotate(15 60 23)"/>
      <!-- full canopy -->
      <circle cx="40" cy="27" r="15" fill="#4E8E2A"/>
      <circle cx="31" cy="32" r="11" fill="#6AAD40"/>
      <circle cx="49" cy="31" r="11" fill="#7BC44F"/>
      <circle cx="40" cy="21" r="12" fill="#5C9E34"/>
    </svg>`,

    // --- Stage 5: Blooming (flowering) ---
    `<svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="52" height="14" rx="7" fill="#A0784E"/>
      <ellipse cx="40" cy="68" rx="22" ry="5" fill="#8B6340" opacity="0.4"/>
      <!-- stem -->
      <path d="M40 68 Q36 50 40 24" stroke="#3D6B24" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- branches -->
      <path d="M38 60 Q22 52 15 45" stroke="#5C8A3C" stroke-width="3" fill="none"/>
      <path d="M39 50 Q55 43 62 36" stroke="#5C8A3C" stroke-width="3" fill="none"/>
      <path d="M40 42 Q25 34 20 26" stroke="#5C8A3C" stroke-width="2" fill="none"/>
      <path d="M40 42 Q55 34 60 26" stroke="#5C8A3C" stroke-width="2" fill="none"/>
      <!-- leaf clusters -->
      <ellipse cx="14" cy="42" rx="14" ry="9" fill="#5C9E34" transform="rotate(-22 14 42)"/>
      <ellipse cx="63" cy="33" rx="14" ry="9" fill="#6AAD40" transform="rotate(22 63 33)"/>
      <ellipse cx="19" cy="23" rx="13" ry="8" fill="#7BC44F" transform="rotate(-15 19 23)"/>
      <ellipse cx="60" cy="23" rx="13" ry="8" fill="#6AAD40" transform="rotate(15 60 23)"/>
      <!-- canopy -->
      <circle cx="40" cy="27" r="15" fill="#4E8E2A"/>
      <circle cx="31" cy="32" r="11" fill="#6AAD40"/>
      <circle cx="49" cy="31" r="11" fill="#7BC44F"/>
      <circle cx="40" cy="21" r="12" fill="#5C9E34"/>
      <!-- center flower (top) -->
      <circle cx="40" cy="14" r="4.5" fill="#F6D860"/>
      <circle cx="33" cy="11" r="4"   fill="#F2A7BB"/>
      <circle cx="47" cy="11" r="4"   fill="#F2A7BB"/>
      <circle cx="40" cy="7"  r="4"   fill="#F2A7BB"/>
      <circle cx="33" cy="18" r="4"   fill="#FFB3C6"/>
      <circle cx="47" cy="18" r="4"   fill="#FFB3C6"/>
      <circle cx="40" cy="13" r="3"   fill="#FFDE59"/>
      <!-- side flowers -->
      <circle cx="14" cy="37" r="4.5" fill="#F2A7BB"/>
      <circle cx="14" cy="37" r="2"   fill="#F6D860"/>
      <circle cx="62" cy="28" r="4.5" fill="#FFB3C6"/>
      <circle cx="62" cy="28" r="2"   fill="#F6D860"/>
    </svg>`
  ];

  return svgs[Math.min(stage, 5)];
}

// ==========================================
//  RENDERING
// ==========================================

function renderAll() {
  renderStats();
  renderHabits();
}

function renderStats() {
  const bar           = document.getElementById('stats-bar');
  const total         = habits.length;
  const completedCount = habits.filter(h => h.completedToday).length;

  if (total === 0) {
    bar.innerHTML = '';
    return;
  }

  const pct = Math.round((completedCount / total) * 100);

  bar.innerHTML = `
    <div class="stat">
      <span class="stat-num">${total}</span>
      <span class="stat-label">Plants</span>
    </div>
    <div class="progress-wrap">
      <div class="progress-label">Today — ${completedCount} of ${total} watered</div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${pct}%"></div>
      </div>
    </div>
    <div class="stat">
      <span class="stat-num">${pct}%</span>
      <span class="stat-label">Done</span>
    </div>
  `;
}

function renderHabits() {
  const grid       = document.getElementById('habits-grid');
  const emptyState = document.getElementById('empty-state');

  if (habits.length === 0) {
    grid.innerHTML          = '';
    emptyState.style.display = 'flex';
    return;
  }

  emptyState.style.display = 'none';

  const stageLabels = ['Seed', 'Sprout', 'Seedling', 'Growing', 'Thriving', 'Blooming! 🌸'];

  grid.innerHTML = habits.map(habit => {
    const stage = getPlantStage(habit);
    const svg   = getPlantSVG(stage);
    const label = stageLabels[stage];

    return `
      <div class="habit-card ${habit.completedToday ? 'completed' : ''}" data-id="${habit.id}">

        <button class="delete-btn" onclick="deleteHabit(${habit.id})" title="Remove habit">×</button>

        <div class="plant-art ${habit.completedToday ? 'plant-glow' : ''}">
          ${svg}
        </div>

        <div class="habit-info">
          <div class="habit-name">${escapeHTML(habit.name)}</div>
          <div class="habit-meta">
            <span class="stage-badge">${label}</span>
            <span class="streak">🔥 ${habit.streak}d</span>
          </div>
        </div>

        <button
          class="complete-btn ${habit.completedToday ? 'done' : ''}"
          onclick="toggleComplete(${habit.id})"
        >${habit.completedToday ? '✓ Watered!' : 'Water 💧'}</button>

      </div>
    `;
  }).join('');
}

// Safely turn user text into HTML to prevent XSS
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ==========================================
//  CELEBRATION EFFECT
// ==========================================

function showCelebration() {
  const container = document.getElementById('celebration');
  const emojis    = ['🌸', '✨', '🌿', '💫', '🌼', '🍀', '⭐', '🌱', '🎉', '🪴'];
  container.innerHTML = '';

  for (let i = 0; i < 20; i++) {
    const el      = document.createElement('div');
    el.className  = 'confetti-piece';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left            = Math.random() * 100 + 'vw';
    el.style.animationDelay  = (Math.random() * 0.6) + 's';
    el.style.animationDuration = (1.4 + Math.random() * 0.8) + 's';
    el.style.fontSize        = (14 + Math.random() * 14) + 'px';
    container.appendChild(el);
  }

  // Clean up after animation finishes
  setTimeout(() => { container.innerHTML = ''; }, 2500);
}

// ==========================================
//  KEYBOARD SHORTCUT: Enter key to add
// ==========================================

document.getElementById('habit-input').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addHabit();
});

// ==========================================
//  INIT: Run on page load
// ==========================================

loadData();
renderAll();
