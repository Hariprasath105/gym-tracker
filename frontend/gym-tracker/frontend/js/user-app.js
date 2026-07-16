/* ============================================================
   GYM TRACKER  -  Member Portal SPA  (Bootstrap 5 + Vanilla JS)
   ============================================================ */

let USER = {
  id: 1,
  name: 'Priya Sharma',
  initials: 'PS',
  plan: 'Standard',
  trainer: 'Anita Singh',
  goal: 'Muscle Gain',
  weight: 62,
  target: 58,
  age: 28,
  height: 165,
  experience: 'Beginner'
};

let ATTENDANCE_DATA = [];

let ML_DATA = {
  workout: null,
  bmi_info: null,
  weight_pred: null
};

try {
  const savedUser = localStorage.getItem('gymTrackerUser');
  if (savedUser) {
    const p = JSON.parse(savedUser);
    USER = { ...USER, ...p };
  }
} catch(e){}

async function fetchMLData() {
  const bmi = USER.weight / ((USER.height/100)**2);
  try {
    const wRes = await fetch('http://localhost:8080/api/ml/workout-recommendation', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: USER.age||25, gender: 'female', weight: USER.weight, height: USER.height, bmi: bmi, goal: USER.goal, experience: USER.experience||'Intermediate' })
    });
    if(wRes.ok) ML_DATA.workout = await wRes.json();
    
    const bmiRes = await fetch('http://localhost:8080/api/ml/bmi-analysis', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight: USER.weight, height: USER.height })
    });
    if(bmiRes.ok) ML_DATA.bmi_info = await bmiRes.json();

    const wtRes = await fetch('http://localhost:8080/api/ml/weight-prediction', {
       method: 'POST', headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ previous_weights: [USER.weight], workout_frequency: 3, calories_intake: 2000, goal: USER.goal })
    });
    if(wtRes.ok) ML_DATA.weight_pred = await wtRes.json();

    // Fetch Attendance
    const attReq = await fetch(`http://localhost:8080/api/attendance/${USER.id}`);
    if(attReq.ok) {
      const attJson = await attReq.json();
      if (Array.isArray(attJson)) ATTENDANCE_DATA = attJson;
    }

    // Re-render once data arrives
    if(typeof render === 'function') render();
  } catch(e) { console.error("ML Fetch Error", e); }
}

fetchMLData();

const NAV = [
  { label: 'My Dashboard', icon: 'house-heart'    },
  { label: 'My Workouts',  icon: 'calendar3'       },
  { label: 'Attendance',   icon: 'calendar-check'  },
  { label: 'My Progress',  icon: 'graph-up'        },
  { label: 'Membership',   icon: 'credit-card'     },
  { label: 'Notifications',icon: 'bell', badge: 2  },
  { label: 'Profile',      icon: 'person-circle'   },
];

let current = 'My Dashboard';

/* ── SIDEBAR ─────────────────────────────────────────────── */
function buildSidebar() {
  const links = NAV.map(n => `
    <a class="nav-item ${n.label === current ? 'active' : ''}" href="javascript:void(0)"
       onclick="go('${n.label}')">
      <i class="bi bi-${n.icon}"></i>
      ${n.label}
      ${n.badge ? `<span class="nav-badge">${n.badge}</span>` : ''}
    </a>`).join('');
  return `
  <div class="sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon user-brand-icon">
        <i class="bi bi-activity text-white fs-5"></i>
      </div>
      <div>
        <div class="brand-name">GYM TRACKER</div>
        <div class="brand-sub">Member Portal</div>
      </div>
    </div>
    <nav class="sidebar-nav">${links}</nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        <div class="user-avatar" style="background:var(--accent-green)">${USER.initials}</div>
        <div>
          <div class="user-name">${USER.name}</div>
          <div class="user-role">${USER.plan} Member</div>
        </div>
      </div>
      <button class="logout-btn" onclick="location.href='user-login.html'">
        <i class="bi bi-box-arrow-left"></i> Logout
      </button>
    </div>
  </div>`;
}

/* ── TOPBAR ──────────────────────────────────────────────── */
function buildTopbar() {
  return `
  <div class="topbar">
    <div class="d-flex align-items-center gap-3 flex-grow-1">
      <button class="d-md-none" style="background:none;border:none;color:var(--text-primary);font-size:24px;padding:0" onclick="toggleSidebar()">
        <i class="bi bi-list"></i>
      </button>
      <span class="topbar-title m-0">${current.toUpperCase()}</span>
    </div>
    <div class="topbar-right">
      <span class="portal-badge"><i class="bi bi-person-check me-1"></i>Member</span>
      <button class="theme-btn" id="themeBtn" onclick="toggleTheme()" title="Toggle dark/light mode">
        <i class="bi bi-brightness-high" id="themeIcon"></i>
      </button>
      <div class="topbar-user">
        <div class="user-avatar" style="background:var(--accent-green)">${USER.initials}</div>
        <div>
          <div style="font-size:13px;font-weight:600">${USER.name}</div>
          <div style="font-size:11px;color:var(--text-secondary)">${USER.plan} Plan</div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ── THEME TOGGLE ────────────────────────────────────────── */
function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  localStorage.setItem('gymTheme', isLight ? 'light' : 'dark');
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = isLight ? 'bi bi-moon-stars' : 'bi bi-brightness-high';
}
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) sidebar.classList.toggle('open');
}
function applyTheme() {
  if (localStorage.getItem('gymTheme') === 'light')
    document.body.classList.add('light-mode');
}
applyTheme();

/* ── ROUTER ──────────────────────────────────────────────── */
function go(page) { 
  current = page; 
  render(); 
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) sidebar.classList.remove('open');
}

function render() {
  const pages = {
    'My Dashboard':  dashboardPage,
    'My Workouts':   workoutsPage,
    'Attendance':    attendancePage,
    'My Progress':   progressPage,
    'Membership':    membershipPage,
    'Notifications': notificationsPage,
    'Profile':       profilePage,
  };
  let mainContent = document.querySelector('.main-content');
  if (!mainContent) {
    document.getElementById('app').innerHTML =
      buildSidebar() + buildTopbar() +
      `<div class="main-content" id="main-content-area"></div>`;
    mainContent = document.getElementById('main-content-area');
  }

  // Update active state in sidebar manually to prevent flashing
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
    if (item.getAttribute('onclick') === `go('${current}')`) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Update topbar title
  const topbarTitle = document.querySelector('.topbar-title');
  if (topbarTitle) topbarTitle.textContent = current.toUpperCase();

  mainContent.innerHTML = (pages[current] || dashboardPage)();

  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = document.body.classList.contains('light-mode') ? 'bi bi-moon-stars' : 'bi bi-brightness-high';
}

/* ============================================================
   PAGE: MY DASHBOARD
   ============================================================ */
function dashboardPage() {
  return `
<!-- Dashboard Header -->
<div class="d-flex justify-content-between align-items-center mb-4">
  <div>
    <h5 class="fw-bold mb-1">Overview</h5>
    <div style="font-size:13px;color:var(--text-secondary)">
      <span style="color:var(--accent-green)">${USER.plan} Plan</span> &middot; Trainer: ${USER.trainer}
    </div>
  </div>
  <button class="checkin-btn shadow-sm" style="padding:10px 20px;font-size:14px;border-radius:8px" onclick="showCheckinSuccess()">
    <i class="bi bi-geo-alt-fill me-1"></i>Mark Attendance
  </button>
</div>

<!-- Quick Stats Row -->
<div class="row g-3 mb-4">
  <div class="col-6 col-md-3">
    <div class="quick-stat">
      <div class="qs-num" style="color:var(--accent-green)">18</div>
      <div class="qs-lbl">Workouts this month</div>
      <div class="qs-chg" style="color:var(--accent-green)"><i class="bi bi-arrow-up-short"></i>+3 vs last month</div>
    </div>
  </div>
  <div class="col-6 col-md-3">
    <div class="quick-stat">
      <div class="qs-num" style="color:var(--accent-blue)">${USER.weight} kg</div>
      <div class="qs-lbl">Current Weight</div>
      <div class="qs-chg" style="color:var(--accent-green)"><i class="bi bi-arrow-down-short"></i>-2 kg this month</div>
    </div>
  </div>
  <div class="col-6 col-md-3">
    <div class="quick-stat">
      <div class="qs-num" style="color:var(--accent-orange)">91%</div>
      <div class="qs-lbl">Attendance Rate</div>
      <div class="qs-chg" style="color:var(--accent-green)"><i class="bi bi-arrow-up-short"></i>+5% vs last month</div>
    </div>
  </div>
  <div class="col-6 col-md-3">
    <div class="quick-stat">
      <div class="qs-num" style="color:var(--accent-red)">22d</div>
      <div class="qs-lbl">Until Renewal</div>
      <div class="qs-chg" style="color:var(--text-secondary)">Standard Plan</div>
    </div>
  </div>
</div>

<div class="row g-4">
  <!-- Today's Workout + Check In -->
  <div class="col-md-6">
    <div class="card-dark">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div class="fw-bold">Today&rsquo;s AI Recommendation</div>
        <span class="badge-active">${ML_DATA.workout ? ML_DATA.workout.recommended_workout : 'Loading...'}</span>
      </div>
      <div class="exercise-row" style="border-top:1px solid var(--border)">
        <div class="exercise-num">1</div>
        <div style="flex:1;font-weight:500">Bench Press</div>
        <div class="exercise-stat me-3"><div class="val">4</div><div class="lbl">Sets</div></div>
        <div class="exercise-stat me-3"><div class="val">10</div><div class="lbl">Reps</div></div>
        <div class="exercise-stat"><div class="val kcal-blue">240 kcal</div><div class="lbl">Burn</div></div>
      </div>
      <div class="exercise-row">
        <div class="exercise-num">2</div>
        <div style="flex:1;font-weight:500">Incline DB Press</div>
        <div class="exercise-stat me-3"><div class="val">3</div><div class="lbl">Sets</div></div>
        <div class="exercise-stat me-3"><div class="val">12</div><div class="lbl">Reps</div></div>
        <div class="exercise-stat"><div class="val kcal-green">160 kcal</div><div class="lbl">Burn</div></div>
      </div>
      <div class="exercise-row">
        <div class="exercise-num">3</div>
        <div style="flex:1;font-weight:500">Cable Fly</div>
        <div class="exercise-stat me-3"><div class="val">3</div><div class="lbl">Sets</div></div>
        <div class="exercise-stat me-3"><div class="val">15</div><div class="lbl">Reps</div></div>
        <div class="exercise-stat"><div class="val kcal-org">110 kcal</div><div class="lbl">Burn</div></div>
      </div>
      <div class="text-center mt-4">
        <button class="checkin-btn" onclick="showCheckinSuccess()">
          <i class="bi bi-check-circle me-2"></i>Check In for Today
        </button>
      </div>
    </div>

    <!-- AI Recovery Coach -->
    <div class="card-dark mt-4">
      <div class="fw-bold mb-3"><i class="bi bi-heart-pulse text-danger me-2"></i>Ask AI Recovery Advisor</div>
      <div class="d-flex flex-column gap-2">
        <div class="input-group">
          <input type="text" id="recoveryPromptInput" class="form-control bg-dark border-secondary text-white" placeholder="e.g. sore chest after bench press" style="border-radius: 8px 0 0 8px; font-size: 13px; background: rgba(255,255,255,0.03); border: 1px solid var(--border);">
          <button class="btn btn-primary" onclick="askRecoveryAdvisor()" style="border-radius: 0 8px 8px 0; font-size: 13px; background: var(--accent-green); border: none; padding: 0 16px;">Ask AI</button>
        </div>
        <div id="recoveryAdvisorResult" class="mt-2 text-xs text-secondary d-none" style="padding: 12px; border-radius: 8px; background: rgba(255,255,255,0.02); border: 1px solid var(--border);">
          <!-- Dynamic advice outputs here -->
        </div>
      </div>
    </div>
  </div>

  <!-- 30-Day Streak + Trainer -->
  <div class="col-md-6">
    <!-- Streak -->
    <div class="streak-badge mb-4">
      <div>
        <i class="bi bi-lightning-fill" style="font-size:32px;color:#fff"></i>
      </div>
      <div>
        <div class="streak-num">12</div>
        <div style="font-size:13px;font-weight:600">Day Streak!</div>
        <div style="font-size:12px;opacity:.8">Keep it up &mdash; you&rsquo;re on fire!</div>
      </div>
      <div class="ms-auto text-end">
        <div style="font-size:11px;opacity:.7">Best streak</div>
        <div style="font-size:20px;font-weight:700">30 days</div>
      </div>
    </div>

    <!-- My Trainer -->
    <div class="card-dark mb-4">
      <div class="fw-bold mb-3">My Trainer</div>
      <div class="d-flex align-items-center gap-3">
        <div class="trainer-avatar-lg av-as" style="background:#10b981">AS</div>
        <div>
          <div class="fw-bold">${USER.trainer}</div>
          <div style="font-size:13px;color:var(--text-secondary)">Weight Loss &amp; Cardio</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">
            <i class="bi bi-clock me-1"></i>6 yrs experience &nbsp;&middot;&nbsp;
            <i class="bi bi-people me-1"></i>38 members
          </div>
        </div>
        <button class="btn-outline-dark ms-auto" style="font-size:12px;padding:6px 14px" onclick="alert('Opening trainer chat...')">
          <i class="bi bi-chat-dots me-1"></i>Message
        </button>
      </div>
    </div>

    <!-- Weekly Progress Mini -->
    <div class="card-dark">
      <div class="fw-bold mb-3">This Week</div>
      <div class="d-flex justify-content-between">
        ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i) => {
          const done = i < 4;
          const today = i === 4;
          return `<div class="text-center">
            <div style="width:32px;height:32px;border-radius:50%;margin:0 auto 4px;display:flex;align-items:center;justify-content:center;font-size:12px;
              background:${done ? 'var(--accent-green)' : today ? 'rgba(16,185,129,.2)' : 'rgba(255,255,255,.05)'};
              color:${done ? '#fff' : today ? 'var(--accent-green)' : 'var(--text-secondary)'};
              border:${today ? '2px solid var(--accent-green)' : 'none'}">
              ${done ? '<i class="bi bi-check"></i>' : today ? '<i class="bi bi-circle"></i>' : ''}
            </div>
            <div style="font-size:10px;color:var(--text-secondary)">${d}</div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>

  <!-- Weight Chart -->
  <div class="col-12">
    <div class="chart-placeholder">
      <div class="fw-bold mb-1">My Weight Progress</div>
      <div style="font-size:12px;color:var(--text-secondary)">
        ${USER.name} &middot; Jan &ndash; Jul 2026 &nbsp;
        <span style="color:var(--accent-green)">Target: ${USER.target} kg</span>
      </div>
      <svg class="chart-svg" viewBox="0 0 500 140">
        <!-- Target line -->
        <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(16,185,129,.3)"
              stroke-width="1" stroke-dasharray="6 4"/>
        <text x="460" y="97" fill="#10b981" font-size="10">Target</text>
        <!-- Weight line -->
        <polyline points="0,30 80,40 160,50 240,62 320,72 400,80 500,88"
                  fill="none" stroke="#10b981" stroke-width="2.5"/>
        <circle cx="500" cy="88" r="5" fill="#10b981"/>
        <text x="0"   y="135" fill="var(--text-secondary)" font-size="11">Jan</text>
        <text x="78"  y="135" fill="var(--text-secondary)" font-size="11">Feb</text>
        <text x="158" y="135" fill="var(--text-secondary)" font-size="11">Mar</text>
        <text x="235" y="135" fill="var(--text-secondary)" font-size="11">Apr</text>
        <text x="318" y="135" fill="var(--text-secondary)" font-size="11">May</text>
        <text x="398" y="135" fill="var(--text-secondary)" font-size="11">Jun</text>
        <text x="476" y="135" fill="var(--text-secondary)" font-size="11">Jul</text>
      </svg>
    </div>
  </div>
</div>`;
}

async function showCheckinSuccess() {
  const btn = document.querySelector('.checkin-btn');
  btn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Logging...';
  btn.disabled = true;

  try {
    const res = await fetch('http://localhost:8080/api/attendance/check-in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: USER.id })
    });
    
    if (res.ok) {
      btn.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Checked In!';
      btn.style.background = 'linear-gradient(135deg,#059669,#047857)';
      // Refresh attendance data
      const att = await fetch(`http://localhost:8080/api/attendance/${USER.id}`).then(r => r.json());
      if (att && Array.isArray(att)) ATTENDANCE_DATA = att;
      setTimeout(render, 1000); // Re-render to show updated attendance
    } else {
      btn.innerHTML = 'Error';
      btn.disabled = false;
    }
  } catch (e) {
    btn.innerHTML = 'Network Error';
    btn.disabled = false;
  }
}

/* ============================================================
   PAGE: MY WORKOUTS
   ============================================================ */
function workoutsPage() {
  const plans = [
    { name:'Chest Day',        day:'Monday',    color:'#3b82f6', status:'done',
      ex:[['Bench Press',4,10,'90s','240 kcal'],['Incline DB Press',3,12,'60s','160 kcal'],['Cable Fly',3,15,'45s','110 kcal']] },
    { name:'Back &amp; Biceps',day:'Wednesday', color:'#8b5cf6', status:'today',
      ex:[['Pull-ups',3,10,'60s','140 kcal'],['Seated Row',4,12,'60s','180 kcal'],['Barbell Curl',3,12,'45s','100 kcal']] },
    { name:'Leg Day',          day:'Friday',    color:'#10b981', status:'upcoming',
      ex:[['Squat',4,10,'90s','260 kcal'],['Leg Press',3,12,'60s','190 kcal'],['Calf Raises',4,20,'30s','80 kcal']] },
    { name:'Shoulder Day',     day:'Saturday',  color:'#f59e0b', status:'upcoming',
      ex:[['Overhead Press',4,10,'90s','200 kcal'],['Lateral Raise',3,15,'45s','120 kcal'],['Face Pull',3,15,'45s','90 kcal']] },
  ];

  const statusLabel = { done:'Completed', today:'Today', upcoming:'Upcoming' };
  const statusClass = { done:'badge-active', today:'badge-premium', upcoming:'badge-standard' };

  return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div>
    <h5 class="fw-bold mb-1">My Workout Plans</h5>
    <div style="font-size:13px;color:var(--text-secondary)">
      Assigned by <span style="color:var(--accent-green)">${USER.trainer}</span>
    </div>
  </div>
  <div class="d-flex gap-2 align-items-center">
    <span style="font-size:13px;color:var(--text-secondary)">Week of Jul 7, 2026</span>
  </div>
</div>

${plans.map(p => `
<div class="workout-plan-card mb-4">
  <div class="workout-plan-header">
    <div class="plan-color-bar" style="background:${p.color}"></div>
    <div>
      <div class="fw-bold" style="font-size:16px">${p.name}</div>
      <div style="font-size:13px;color:var(--text-secondary)">${p.day}</div>
    </div>
    <span class="${statusClass[p.status]} ms-auto">${statusLabel[p.status]}</span>
    ${p.status==='today' ? `<button class="checkin-btn ms-3" style="padding:8px 16px;font-size:13px;border-radius:8px" onclick="alert('Logged!')"><i class="bi bi-play-fill me-1"></i>Start</button>` : ''}
  </div>
  ${p.ex.map(([name,sets,reps,rest,kcal],i) => `
  <div class="exercise-row">
    <div class="exercise-num">${i+1}</div>
    <div style="flex:1;font-weight:500">${name}</div>
    <div class="exercise-stat me-4"><div class="val">${sets}</div><div class="lbl">Sets</div></div>
    <div class="exercise-stat me-4"><div class="val">${reps}</div><div class="lbl">Reps</div></div>
    <div class="exercise-stat me-4"><div class="val" style="color:var(--text-secondary)">${rest}</div><div class="lbl">Rest</div></div>
    <div class="exercise-stat"><div class="val kcal-green">${kcal}</div><div class="lbl">Burn</div></div>
    ${p.status==='done' ? `<i class="bi bi-check-circle-fill ms-3" style="color:var(--accent-green)"></i>` : ''}
  </div>`).join('')}
</div>`).join('')}`;
}

/* ============================================================
   PAGE: ATTENDANCE
   ============================================================ */
function attendancePage() {
  // Use real data from API if available, else show empty state
  const rows = ATTENDANCE_DATA.length > 0 
    ? ATTENDANCE_DATA.map(a => `
    <tr>
      <td>${a.date}</td>
      <td>Gym Visit</td>
      <td style="font-size:13px">${a.time}</td>
      <td style="font-size:13px">--</td>
      <td><span class="badge-active">${a.status}</span></td>
    </tr>`).join('')
    : `<tr><td colspan="5" class="text-center py-4" style="color:var(--text-secondary)">No attendance records found. Check in from the dashboard!</td></tr>`;

  const totalPresent = ATTENDANCE_DATA.length;

  return `
<div class="row g-3 mb-4">
  <div class="col-4"><div class="attendance-stat"><div class="att-num" style="color:var(--accent-green)">${totalPresent}</div><div style="font-size:13px;color:var(--text-secondary)">Present</div></div></div>
  <div class="col-4"><div class="attendance-stat"><div class="att-num" style="color:var(--accent-red)">0</div><div style="font-size:13px;color:var(--text-secondary)">Absent</div></div></div>
  <div class="col-4"><div class="attendance-stat"><div class="att-num" style="color:var(--accent-orange)">0</div><div style="font-size:13px;color:var(--text-secondary)">Late</div></div></div>
</div>
<div class="card-dark mb-4" style="border-color:rgba(16,185,129,.3)">
  <div class="d-flex align-items-center gap-3">
    <i class="bi bi-calendar-check-fill" style="font-size:28px;color:var(--accent-green)"></i>
    <div>
      <div class="fw-bold">Attendance Tracking</div>
      <div style="font-size:13px;color:var(--text-secondary)">Live sync with backend database</div>
    </div>
    <div class="ms-auto">
      <div style="font-size:24px;font-weight:700;color:var(--accent-green)">${totalPresent}</div>
      <div style="font-size:11px;color:var(--text-secondary)">Total check-ins</div>
    </div>
  </div>
</div>
<div class="card-dark p-0">
  <div class="px-4 pt-4 pb-2 fw-bold">Live Attendance History</div>
  <div class="table-responsive">
    <table class="table table-dark-custom mb-0 w-100">
      <thead><tr><th>DATE</th><th>ACTIVITY</th><th>TIME IN</th><th>TIME OUT</th><th>STATUS</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</div>`;
}

/* ============================================================
   PAGE: MY PROGRESS
   ============================================================ */
function progressPage() {
  return `
<div class="row g-4">
  <div class="col-md-8">
    <div class="chart-placeholder">
      <div class="fw-bold mb-1">Weight Progress</div>
      <div style="font-size:12px;color:var(--text-secondary)">Priya Sharma &middot; Jan &ndash; Jul 2026</div>
      <svg class="chart-svg" viewBox="0 0 400 140">
        <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(16,185,129,.3)" stroke-width="1" stroke-dasharray="5 4"/>
        <text x="350" y="107" fill="#10b981" font-size="10">Target 58kg</text>
        <polyline points="0,25 70,38 140,52 210,64 280,74 350,82 400,88"
                  fill="none" stroke="#10b981" stroke-width="2.5"/>
        <circle cx="400" cy="88" r="5" fill="#10b981"/>
        <text x="0" y="135" fill="var(--text-secondary)" font-size="11">Jan</text>
        <text x="60" y="135" fill="var(--text-secondary)" font-size="11">Feb</text>
        <text x="120" y="135" fill="var(--text-secondary)" font-size="11">Mar</text>
        <text x="180" y="135" fill="var(--text-secondary)" font-size="11">Apr</text>
        <text x="240" y="135" fill="var(--text-secondary)" font-size="11">May</text>
        <text x="300" y="135" fill="var(--text-secondary)" font-size="11">Jun</text>
        <text x="360" y="135" fill="var(--text-secondary)" font-size="11">Jul</text>
      </svg>
    </div>
  </div>
  <div class="col-md-4">
    <div class="card-dark text-center">
      <div class="fw-bold mb-3">Goal Progress</div>
      <svg viewBox="0 0 120 120" width="120" height="120">
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" stroke-width="10"/>
        <circle cx="60" cy="60" r="50" fill="none" stroke="#10b981" stroke-width="10"
                stroke-dasharray="188 314" stroke-dashoffset="78"
                stroke-linecap="round" transform="rotate(-90 60 60)"/>
      </svg>
      <div style="margin-top:-90px;margin-bottom:70px">
        <div style="font-size:26px;font-weight:700">${ML_DATA.weight_pred ? ML_DATA.weight_pred.predicted_weight_30_days : '--'} kg</div>
        <div style="font-size:11px;color:var(--text-secondary)">AI 30-Day Pred.</div>
        <div style="font-size:11px;color:var(--text-secondary)">${USER.target} kg target</div>
      </div>
      <div style="font-size:12px;color:var(--text-secondary)">Current ${USER.weight} kg &middot; Target ${USER.target} kg</div>
    </div>
  </div>
  <div class="col-12">
    <div class="chart-placeholder">
      <div class="fw-bold mb-1">AI BMI Analysis</div>
      <div style="font-size:12px;color:var(--text-secondary)">
        Current BMI: ${ML_DATA.bmi_info ? ML_DATA.bmi_info.bmi : '--'} (${ML_DATA.bmi_info ? ML_DATA.bmi_info.category : '--'})
        <br>
        <span style="color:var(--accent-blue)">${ML_DATA.bmi_info ? ML_DATA.bmi_info.recommendation : 'Loading AI insights...'}</span>
      </div>
      <svg class="chart-svg" viewBox="0 0 400 140">
        <polyline points="0,25 70,38 140,55 210,70 280,85 350,98 400,105"
                  fill="none" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="0" y="135" fill="var(--text-secondary)" font-size="11">Jan</text>
        <text x="60" y="135" fill="var(--text-secondary)" font-size="11">Feb</text>
        <text x="120" y="135" fill="var(--text-secondary)" font-size="11">Mar</text>
        <text x="180" y="135" fill="var(--text-secondary)" font-size="11">Apr</text>
        <text x="240" y="135" fill="var(--text-secondary)" font-size="11">May</text>
        <text x="300" y="135" fill="var(--text-secondary)" font-size="11">Jun</text>
        <text x="360" y="135" fill="var(--text-secondary)" font-size="11">Jul</text>
      </svg>
    </div>
  </div>
  <div class="col-md-6">
    <div class="card-dark">
      <div class="fw-bold mb-3">Body Measurements</div>
      <div class="row g-3 text-center">
        <div class="col-4"><div style="font-size:12px;color:var(--text-secondary)">Chest</div><div style="font-size:18px;font-weight:700">88 cm</div><div style="font-size:11px;color:var(--accent-green)"><i class="bi bi-arrow-up-short"></i> was 84 cm</div></div>
        <div class="col-4"><div style="font-size:12px;color:var(--text-secondary)">Waist</div><div style="font-size:18px;font-weight:700">70 cm</div><div style="font-size:11px;color:var(--accent-green)"><i class="bi bi-arrow-down-short"></i> was 74 cm</div></div>
        <div class="col-4"><div style="font-size:12px;color:var(--text-secondary)">Arms</div><div style="font-size:18px;font-weight:700">32 cm</div><div style="font-size:11px;color:var(--accent-blue)"><i class="bi bi-arrow-up-short"></i> was 30 cm</div></div>
      </div>
    </div>
  </div>
  <div class="col-md-6">
    <div class="card-dark">
      <div class="fw-bold mb-3">Achievements</div>
      <div class="d-flex align-items-center gap-3 mb-3"><div style="width:36px;height:36px;background:rgba(245,158,11,.15);border-radius:8px;display:flex;align-items:center;justify-content:center"><i class="bi bi-trophy-fill" style="color:var(--accent-orange)"></i></div><div><div style="font-size:14px;font-weight:600">4 KG Lost</div><div style="font-size:12px;color:var(--text-secondary)">Lost 4 kg since January</div></div><div class="ms-auto"><i class="bi bi-check-circle-fill" style="color:var(--accent-green)"></i></div></div>
      <div class="d-flex align-items-center gap-3 mb-3"><div style="width:36px;height:36px;background:rgba(239,68,68,.15);border-radius:8px;display:flex;align-items:center;justify-content:center"><i class="bi bi-lightning-fill" style="color:var(--accent-red)"></i></div><div><div style="font-size:14px;font-weight:600">12-Day Streak</div><div style="font-size:12px;color:var(--text-secondary)">Current active streak</div></div><div class="ms-auto"><i class="bi bi-check-circle-fill" style="color:var(--accent-green)"></i></div></div>
      <div class="d-flex align-items-center gap-3"><div style="width:36px;height:36px;background:rgba(59,130,246,.15);border-radius:8px;display:flex;align-items:center;justify-content:center"><i class="bi bi-star-fill" style="color:var(--accent-blue)"></i></div><div><div style="font-size:14px;font-weight:600">Muscle Gain Goal</div><div style="font-size:12px;color:var(--text-secondary)">60% progress achieved</div></div><div class="ms-auto"><i class="bi bi-arrow-repeat" style="color:var(--text-secondary)"></i></div></div>
    </div>
  </div>
</div>`;
}

/* ============================================================
   PAGE: MEMBERSHIP
   ============================================================ */
function membershipPage() {
  return `
<div class="card-dark mb-4" style="background:linear-gradient(135deg,#064e3b,#10b981);border:none">
  <div class="d-flex justify-content-between align-items-start">
    <div>
      <div style="font-size:12px;opacity:.7;margin-bottom:4px">CURRENT PLAN</div>
      <div class="fw-bold fs-4 mb-1">Standard</div>
      <div style="font-size:13px;opacity:.8">Expires Jul 31, 2026 &nbsp;&middot;&nbsp; 22 days left</div>
    </div>
    <div class="text-end">
      <div style="font-size:28px;font-weight:800">&#8377;2,500</div>
      <div style="font-size:12px;opacity:.7">per month</div>
    </div>
  </div>
  <div class="mt-3 d-flex gap-3">
    <div style="font-size:13px;opacity:.8"><i class="bi bi-check-circle me-1"></i>Gym Access</div>
    <div style="font-size:13px;opacity:.8"><i class="bi bi-check-circle me-1"></i>Locker</div>
    <div style="font-size:13px;opacity:.8"><i class="bi bi-check-circle me-1"></i>5 Group Classes</div>
    <div style="font-size:13px;opacity:.8"><i class="bi bi-check-circle me-1"></i>1 PT Session</div>
  </div>
</div>
<div class="row g-4 mb-4">
  <div class="col-md-4"><div class="plan-card">
    <div class="fw-bold fs-5 mb-2">Basic</div>
    <div class="plan-price mb-3">&#8377;1,500<span> / mo</span></div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Gym Access</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Locker</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>2 Group Classes</div>
    <button class="btn-outline-dark w-100 mt-3" onclick="alert('Contacting admin to process downgrade...')">Downgrade</button>
  </div></div>
  <div class="col-md-4"><div class="plan-card active-plan" style="border-color:var(--accent-green)">
    <div class="fw-bold fs-5 mb-2">Standard <span class="badge-active ms-1" style="font-size:10px">Current</span></div>
    <div class="plan-price mb-3">&#8377;2,500<span> / mo</span></div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Gym Access</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Locker</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>5 Group Classes</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>1 PT Session</div>
    <button class="btn-user-primary w-100 mt-3" onclick="alert('Renewing...')">Renew Plan</button>
  </div></div>
  <div class="col-md-4"><div class="plan-card">
    <div class="fw-bold fs-5 mb-2">Premium</div>
    <div class="plan-price mb-3">&#8377;4,500<span> / mo</span></div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Unlimited Access</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>All Classes</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>4 PT Sessions</div>
    <div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Diet Plan</div>
    <button class="btn-outline-dark w-100 mt-3" onclick="alert('Redirecting to payment gateway...')">Upgrade</button>
  </div></div>
</div>
<div class="card-dark p-0"><div class="px-4 pt-4 pb-2 fw-bold">Payment History</div>
<div class="table-responsive">
<table class="table table-dark-custom mb-0 w-100">
<thead><tr><th>DATE</th><th>PLAN</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
<tbody>
  <tr><td style="color:var(--accent-green)">Jul 1, 2026</td><td>Standard</td><td>&#8377;2,500</td><td><span class="badge-paid">Paid</span></td></tr>
  <tr><td style="color:var(--accent-green)">Jun 1, 2026</td><td>Standard</td><td>&#8377;2,500</td><td><span class="badge-paid">Paid</span></td></tr>
  <tr><td style="color:var(--accent-green)">May 1, 2026</td><td>Basic</td>   <td>&#8377;1,500</td><td><span class="badge-paid">Paid</span></td></tr>
  <tr><td style="color:var(--accent-green)">Apr 1, 2026</td><td>Basic</td>   <td>&#8377;1,500</td><td><span class="badge-paid">Paid</span></td></tr>
</tbody></table></div></div>`;
}

/* ============================================================
   PAGE: NOTIFICATIONS
   ============================================================ */
function notificationsPage() {
  return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div><h5 class="fw-bold mb-1">Notifications</h5><div style="font-size:13px;color:var(--text-secondary)">2 unread notifications</div></div>
  <button class="btn-outline-dark" style="color:var(--accent-green);border-color:var(--accent-green)" onclick="alert('All notifications marked as read!')">Mark all as read</button>
</div>
<div class="notif-item unread"><div class="notif-icon"><i class="bi bi-dumbbell" style="color:var(--accent-green);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Workout Reminder</div><div style="font-size:13px;color:var(--text-secondary)">Chest Day scheduled for today at 6:00 AM.</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span style="font-size:12px;color:var(--text-secondary)">2h ago</span><div class="notif-dot" style="background:var(--accent-green)"></div></div></div>
<div class="notif-item unread"><div class="notif-icon"><i class="bi bi-credit-card" style="color:var(--accent-orange);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Membership Expiring</div><div style="font-size:13px;color:var(--text-secondary)">Your Standard plan expires in 22 days. Renew to continue.</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span style="font-size:12px;color:var(--text-secondary)">1d ago</span><div class="notif-dot" style="background:var(--accent-green)"></div></div></div>
<div class="notif-item"><div class="notif-icon"><i class="bi bi-chat-dots" style="color:var(--accent-green);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Trainer Message</div><div style="font-size:13px;color:var(--text-secondary)">Anita: Great session today! Focus on form for bench press next time.</div></div><span style="font-size:12px;color:var(--text-secondary)">2d ago</span></div>
<div class="notif-item"><div class="notif-icon"><i class="bi bi-trophy-fill" style="color:var(--accent-orange);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Goal Progress!</div><div style="font-size:13px;color:var(--text-secondary)">You&rsquo;re 60% towards your muscle gain goal. Keep going!</div></div><span style="font-size:12px;color:var(--text-secondary)">3d ago</span></div>
<div class="notif-item"><div class="notif-icon"><i class="bi bi-moon" style="color:var(--accent-blue);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Rest Day Tomorrow</div><div style="font-size:13px;color:var(--text-secondary)">Thursday is your scheduled rest day. Hydrate and recover well!</div></div><span style="font-size:12px;color:var(--text-secondary)">4d ago</span></div>`;
}

/* ============================================================
   PAGE: PROFILE
   ============================================================ */
function profilePage() {
  return `
<div class="card-dark mb-4"><div class="d-flex align-items-center gap-4">
  <div class="profile-avatar-xl" style="background:var(--accent-green)">PS</div>
  <div>
    <h4 class="fw-bold mb-1">Priya Sharma</h4>
    <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">Member &middot; Joined Jan 2026</div>
    <span class="badge-standard">Standard Plan</span>
  </div>
  <button class="btn-outline-dark ms-auto" onclick="alert('Edit profile modal coming soon!')"><i class="bi bi-pencil me-1"></i>Edit Profile</button>
</div></div>
<div class="row g-4">
  <div class="col-md-6"><div class="card-dark"><div class="fw-bold mb-3">Personal Information</div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Email</span><span>priya@gymtracker.in</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Phone</span><span>+91 98765 11111</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Age</span><span>28</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Goal</span><span>Muscle Gain</span></div>
    <div class="d-flex justify-content-between py-2" style="font-size:14px"><span style="color:var(--text-secondary)">Trainer</span><span style="color:var(--accent-green)">Anita Singh</span></div>
  </div></div>
  <div class="col-md-6"><div class="card-dark"><div class="fw-bold mb-3">Fitness Stats</div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Current Weight</span><span>${USER.weight} kg</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Target Weight</span><span>${USER.target} kg</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Height</span><span>${USER.height} cm</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">BMI</span><span>${ML_DATA.bmi_info ? ML_DATA.bmi_info.bmi : (USER.weight / ((USER.height/100)**2)).toFixed(1)}</span></div>
    <div class="d-flex justify-content-between py-2" style="font-size:14px"><span style="color:var(--text-secondary)">Workouts this month</span><span>18</span></div>
  </div></div>
</div>`;
}

/* ── BOOT ─────────────────────────────────────────────────── */
render();

async function askRecoveryAdvisor() {
  const input = document.getElementById('recoveryPromptInput');
  const resultDiv = document.getElementById('recoveryAdvisorResult');
  if (!input || !input.value.trim()) return;

  const btn = document.querySelector('#recoveryPromptInput + button');
  const originalHtml = btn.innerHTML;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';
  btn.disabled = true;

  try {
    const res = await fetch('http://localhost:8080/api/ml/recovery-recommendation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: input.value })
    });
    if (res.ok) {
      const data = await res.json();
      resultDiv.classList.remove('d-none');
      resultDiv.innerHTML = `
        <div class="fw-bold text-white mb-2"><i class="bi bi-shield-check text-success me-1"></i>AI Advice:</div>
        <div class="mb-2 text-white-50" style="line-height: 1.5; font-size: 13px;">${data.recovery_recommendation}</div>
        <div class="row g-2 mt-2 pt-2 border-top border-secondary" style="border-color: rgba(255,255,255,0.08) !important;">
          <div class="col-6">
            <span class="d-block text-muted" style="font-size: 10px;">HYDRATION TARGET</span>
            <span class="fw-bold text-info"><i class="bi bi-droplet-fill me-1"></i>${data.hydration_liters} L</span>
          </div>
          <div class="col-6">
            <span class="d-block text-muted" style="font-size: 10px;">REST REQUIRED</span>
            <span class="fw-bold text-warning"><i class="bi bi-clock-history me-1"></i>${data.rest_hours} Hrs</span>
          </div>
        </div>
        <div class="mt-2">
          <span class="d-block text-muted mb-1" style="font-size: 10px;">RECOMMENDED MOBILITY</span>
          <div class="d-flex flex-wrap gap-1">
            ${data.stretches.map(s => `<span class="badge bg-secondary text-white" style="font-size: 10px; padding: 4px 8px; font-weight: normal;">${s}</span>`).join(' ')}
          </div>
        </div>
      `;
    } else {
      resultDiv.classList.remove('d-none');
      resultDiv.innerHTML = `<span class="text-danger">Failed to get recommendation. Make sure the ML service is running.</span>`;
    }
  } catch (err) {
    resultDiv.classList.remove('d-none');
    resultDiv.innerHTML = `<span class="text-danger">Connection error. Please try again.</span>`;
  } finally {
    btn.innerHTML = originalHtml;
    btn.disabled = false;
  }
}

async function showCheckinSuccess() {
  const btn = document.querySelector('.checkin-btn');
  if (btn) btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Logging...';
  
  try {
    const res = await fetch('http://localhost:8080/api/attendance/check-in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: USER.id })
    });
    
    if (res.ok) {
      if (btn) {
        btn.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i>Checked In';
        btn.style.backgroundColor = 'var(--accent-green)';
        btn.style.borderColor = 'var(--accent-green)';
        btn.style.color = '#fff';
      }
      fetchMLData();
    } else {
      if (btn) btn.innerHTML = '<i class="bi bi-x-circle me-1"></i>Check-in Failed';
      alert('Failed to check in. Please try again.');
    }
  } catch(e) {
    if (btn) btn.innerHTML = '<i class="bi bi-exclamation-triangle me-1"></i>Error';
    alert('Network error. Check your connection.');
  }
}
