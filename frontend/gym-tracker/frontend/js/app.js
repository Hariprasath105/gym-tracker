/* ============================================================
   GYM TRACKER  -  Single-Page App  (Bootstrap 5 + Vanilla JS)
   ============================================================ */

let ADMIN_MEMBERS = [];
let ADMIN_TRAINERS = [];
let ADMIN_PLANS = [
  { id: 1, name: 'Back & Biceps', day: 'Wednesday', color: '#8b5cf6', exercises: [['Deadlift',4,8,'90s','220','kcal-blue'],['Pull-ups',3,10,'60s','140','kcal-green'],['Barbell Curl',3,12,'45s','100','kcal-org']] },
  { id: 2, name: 'Leg Day', day: 'Friday', color: '#10b981', exercises: [['Squat',4,10,'90s','260','kcal-blue'],['Leg Press',3,12,'60s','190','kcal-green'],['Calf Raises',4,20,'30s','80','kcal-org']] },
  { id: 3, name: 'Chest Day', day: 'Monday', color: '#3b82f6', exercises: [['Bench Press',4,10,'90s','240','kcal-blue'],['Incline DB Press',3,12,'60s','160','kcal-green'],['Cable Fly',3,15,'45s','110','kcal-org']] }
];

const NAV_ITEMS = [
  { label: 'Dashboard',     icon: 'speedometer2'   },
  { label: 'Members',       icon: 'people'          },
  { label: 'Trainers',      icon: 'person-badge'    },
  { label: 'Workout Plans', icon: 'calendar3'       },
  { label: 'Attendance',    icon: 'calendar-check'  },
  { label: 'Progress',      icon: 'graph-up'        },
  { label: 'Membership',    icon: 'credit-card'     },
  { label: 'Reports',       icon: 'bar-chart'       },
  { label: 'Notifications', icon: 'bell', badge: 2  },
  { label: 'Profile',       icon: 'person-circle'   },
];

let current = 'Dashboard';

/* ── SIDEBAR HTML ─────────────────────────────────────────── */
function buildSidebar() {
  const links = NAV_ITEMS.map(n => `
    <a class="nav-item ${n.label === current ? 'active' : ''}" href="javascript:void(0)"
       onclick="navigate('${n.label}')">
      <i class="bi bi-${n.icon}"></i>
      ${n.label}
      ${n.badge ? `<span class="nav-badge">${n.badge}</span>` : ''}
    </a>`).join('');

  let adminName = 'Admin User';
  let adminInit = 'A';
  try {
    const session = JSON.parse(localStorage.getItem('gymAdminSession'));
    if (session && session.name) {
      adminName = session.name;
      adminInit = session.name.charAt(0).toUpperCase();
    }
  } catch(e) {}

  return `
  <div class="sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon"><i class="bi bi-activity text-white fs-5"></i></div>
      <div>
        <div class="brand-name">GYM TRACKER</div>
        <div class="brand-sub">Professional Fitness Platform</div>
      </div>
    </div>
    <nav class="sidebar-nav">${links}</nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        <div class="user-avatar">${adminInit}</div>
        <div>
          <div class="user-name">${adminName}</div>
          <div class="user-role">Admin</div>
        </div>
      </div>
      <button class="logout-btn" onclick="logoutAdmin()">
        <i class="bi bi-box-arrow-left"></i> Logout
      </button>
    </div>
  </div>`;
}

/* ── TOPBAR HTML ──────────────────────────────────────────── */
function logoutAdmin() {
  localStorage.removeItem('gymAdminSession');
  window.location.href = 'login.html';
}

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
      <button class="theme-btn" id="themeBtn" onclick="toggleTheme()" title="Toggle dark/light mode">
        <i class="bi bi-brightness-high" id="themeIcon"></i>
      </button>
      <div class="topbar-user">
        <div class="user-avatar">H</div>
        <div>
          <div style="font-size:13px;font-weight:600">Hari Prasath</div>
          <div style="font-size:11px;color:var(--text-secondary)">Admin</div>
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
  const saved = localStorage.getItem('gymTheme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
  }
}
applyTheme();

/* ── NAVIGATE ─────────────────────────────────────────────── */
function navigate(page) {
  current = page;
  render();
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) sidebar.classList.remove('open');
}

/* ── MAIN RENDER ──────────────────────────────────────────── */
function render() {
  const pages = {
    'Dashboard': dashboardPage,
    'Members': membersPage,
    'Trainers': trainersPage,
    'Workout Plans': workoutPage,
    'Attendance': attendancePage,
    'Progress': progressPage,
    'Membership': membershipPage,
    'Reports': reportsPage,
    'Notifications': notificationsPage,
    'Profile': profilePage,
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
    if (item.getAttribute('onclick') === `navigate('${current}')`) {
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

  if (current === 'Dashboard') {
    fetchAdminAttendance();
  } else if (current === 'Attendance') {
    fetchDetailedAdminAttendance();
  } else if (current === 'Members') {
    fetchAdminMembersData();
  } else if (current === 'Trainers') {
    fetchAdminTrainersData();
  }
}

async function fetchAdminAttendance() {
  const container = document.getElementById('admin-activity-list');
  if (!container) return;
  try {
    const res = await fetch('http://localhost:8080/api/attendance');
    if (res.ok) {
      const data = await res.json();
      if (data.length === 0) {
         container.innerHTML = '<div style="font-size:13px;color:var(--text-secondary);text-align:center;padding:20px">No recent check-ins today.</div>';
         return;
      }
      container.innerHTML = data.slice(0, 5).map((a, i) => `
        <div class="activity-item" ${i === 4 || i === data.length - 1 ? 'style="border-bottom:none"' : ''}>
          <div class="avatar av-ps">${a.userName.substring(0,2).toUpperCase()}</div>
          <div>
            <div style="font-size:14px;font-weight:500">${a.userName}</div>
            <div style="font-size:12px;color:var(--text-secondary)">Checked in via Member Portal</div>
          </div>
          <span class="activity-time">${a.time}</span>
        </div>
      `).join('');
    }
  } catch (e) {
    container.innerHTML = '<div style="font-size:13px;color:var(--accent-red);text-align:center;padding:20px">Failed to load attendance database.</div>';
  }
}

let ADMIN_ATTENDANCE = [];

async function fetchDetailedAdminAttendance() {
  const tbody = document.getElementById('admin-attendance-rows');
  if (!tbody) return;

  try {
    const res = await fetch('http://localhost:8080/api/attendance');
    if (res.ok) {
      ADMIN_ATTENDANCE = await res.json();
      
      const dateInput = document.getElementById('attendanceFilterDate');
      if (dateInput && !dateInput.value) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
      }
      
      filterAdminAttendance();
    }
  } catch (e) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-danger">Failed to load attendance database.</td></tr>';
  }
}

function filterAdminAttendance() {
  const dateInput = document.getElementById('attendanceFilterDate');
  const searchInput = document.getElementById('attendanceSearchInput');
  const tbody = document.getElementById('admin-attendance-rows');
  if (!tbody) return;

  const selectedDate = dateInput ? dateInput.value : '';
  const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';

  let filtered = ADMIN_ATTENDANCE;

  if (selectedDate) {
    filtered = filtered.filter(a => a.date === selectedDate);
  }

  if (searchVal) {
    filtered = filtered.filter(a => a.userName.toLowerCase().includes(searchVal));
  }

  let present = 0;
  let absent = 0;
  let late = 0;

  filtered.forEach(a => {
    const status = a.status.toLowerCase();
    if (status === 'present') present++;
    else if (status === 'absent') absent++;
    else if (status === 'late') late++;
  });

  document.getElementById('att-present-count').textContent = present;
  document.getElementById('att-absent-count').textContent = absent;
  document.getElementById('att-late-count').textContent = late;

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4" style="color:var(--text-secondary)">No attendance records found for this criteria.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(a => {
    const init = a.userName.substring(0, 2).toUpperCase();
    const timeOut = a.timeOut || '&ndash;';
    const status = a.status.toLowerCase();
    return `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <div class="avatar av-ps">${init}</div>
            ${a.userName}
          </div>
        </td>
        <td>${a.date}</td>
        <td style="font-size:13px">${a.time}</td>
        <td style="font-size:13px">${timeOut}</td>
        <td><span class="badge-${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span></td>
      </tr>
    `;
  }).join('');
}

/* ============================================================
   PAGE: DASHBOARD
   ============================================================ */
function dashboardPage() {
  return `
<div class="row g-4">
  <!-- Weight Progress Chart -->
  <div class="col-md-6">
    <div class="chart-placeholder">
      <div class="fw-bold mb-1">Weight Progress</div>
      <div style="font-size:12px;color:var(--text-secondary)">Hari Prasath &middot; Jan &ndash; Jul 2026</div>
      <svg class="chart-svg" viewBox="0 0 400 140">
        <polyline points="0,20 70,30 140,50 210,70 280,85 350,100 400,110"
                  fill="none" stroke="#3b82f6" stroke-width="2.5"/>
        <line x1="0" y1="140" x2="400" y2="140" stroke="var(--border)"/>
        <text x="0"   y="135" fill="var(--text-secondary)" font-size="11">Jan</text>
        <text x="60"  y="135" fill="var(--text-secondary)" font-size="11">Feb</text>
        <text x="120" y="135" fill="var(--text-secondary)" font-size="11">Mar</text>
        <text x="180" y="135" fill="var(--text-secondary)" font-size="11">Apr</text>
        <text x="240" y="135" fill="var(--text-secondary)" font-size="11">May</text>
        <text x="300" y="135" fill="var(--text-secondary)" font-size="11">Jun</text>
        <text x="360" y="135" fill="var(--text-secondary)" font-size="11">Jul</text>
      </svg>
    </div>
  </div>
  <!-- Weekly Attendance Chart -->
  <div class="col-md-6">
    <div class="chart-placeholder">
      <div class="fw-bold mb-1">Weekly Attendance</div>
      <div style="font-size:12px;color:var(--text-secondary)">This week&rsquo;s check-in overview</div>
      <svg class="chart-svg" viewBox="0 0 400 140">
        <rect x="10"  y="40" width="40" height="100" fill="#10b981" rx="4"/>
        <rect x="65"  y="25" width="40" height="115" fill="#10b981" rx="4"/>
        <rect x="120" y="30" width="40" height="110" fill="#10b981" rx="4"/>
        <rect x="175" y="15" width="40" height="125" fill="#10b981" rx="4"/>
        <rect x="230" y="35" width="40" height="105" fill="#10b981" rx="4"/>
        <rect x="285" y="5"  width="40" height="135" fill="#10b981" rx="4"/>
        <rect x="340" y="55" width="40" height="85"  fill="#374151" rx="4"/>
        <text x="15"  y="135" fill="var(--text-secondary)" font-size="10">Mon</text>
        <text x="70"  y="135" fill="var(--text-secondary)" font-size="10">Tue</text>
        <text x="125" y="135" fill="var(--text-secondary)" font-size="10">Wed</text>
        <text x="178" y="135" fill="var(--text-secondary)" font-size="10">Thu</text>
        <text x="235" y="135" fill="var(--text-secondary)" font-size="10">Fri</text>
        <text x="293" y="135" fill="var(--text-secondary)" font-size="10">Sat</text>
        <text x="348" y="135" fill="var(--text-secondary)" font-size="10">Sun</text>
      </svg>
    </div>
  </div>
  <!-- Recent Activities -->
  <div class="col-md-6">
    <div class="card-dark" id="admin-recent-activity">
      <div class="fw-bold mb-3 d-flex justify-content-between align-items-center">
        <span>Recent Attendance</span>
        <button class="btn btn-sm btn-outline-dark" style="font-size:11px" onclick="fetchAdminAttendance()"><i class="bi bi-arrow-clockwise"></i> Sync</button>
      </div>
      <div id="admin-activity-list">
        <div style="font-size:12px;color:var(--text-secondary);text-align:center;padding:20px">Loading live attendance...</div>
      </div>
    </div>
  </div>
  <!-- Upcoming Renewals -->
  <div class="col-md-6">
    <div class="card-dark">
      <div class="fw-bold mb-3">Upcoming Renewals</div>
      <div class="renewal-item"><div class="renewal-icon"><i class="bi bi-credit-card"></i></div><div><div class="renewal-name">Deepa Krishnan</div><div class="renewal-sub">Standard &middot; Jul 13, 2026</div></div><span class="badge-days-left badge-7 ms-auto">7d left</span></div>
      <div class="renewal-item"><div class="renewal-icon"><i class="bi bi-credit-card"></i></div><div><div class="renewal-name">Arjun Mehta</div><div class="renewal-sub">Premium &middot; Jul 18, 2026</div></div><span class="badge-days-left badge-12 ms-auto">12d left</span></div>
      <div class="renewal-item" style="border-bottom:none"><div class="renewal-icon"><i class="bi bi-credit-card"></i></div><div><div class="renewal-name">Kavya Nair</div><div class="renewal-sub">Basic &middot; Jul 25, 2026</div></div><span class="badge-days-left badge-19 ms-auto">19d left</span></div>
    </div>
  </div>
</div>`;
}

/* ============================================================
   PAGE: MEMBERS
   ============================================================ */
function membersPage() {
  const rows = ADMIN_MEMBERS.length === 0 ? `<tr><td colspan="7" class="text-center py-4">No members found. Add one!</td></tr>` : ADMIN_MEMBERS.map(m => {
    const init = m.firstName ? m.firstName.substring(0,1) + (m.lastName ? m.lastName.substring(0,1) : '') : '??';
    const age = m.age || '--';
    const goal = m.fitnessGoal || 'Unset';
    const trainer = m.trainer || 'Unassigned';
    const plan = (m.role === 'MEMBER' ? 'standard' : 'basic');
    const status = 'active';

    return `
    <tr>
      <td><div class="d-flex align-items-center gap-2"><div class="avatar av-ps">${init.toUpperCase()}</div>${m.firstName} ${m.lastName}</div></td>
      <td>${age}</td><td>${goal}</td><td>${trainer}</td>
      <td><span class="badge-${plan}">${plan.charAt(0).toUpperCase()+plan.slice(1)}</span></td>
      <td><span class="badge-${status}">${status.charAt(0).toUpperCase()+status.slice(1)}</span></td>
      <td>
        <i class="bi bi-pencil me-2" style="cursor:pointer;color:var(--text-secondary)" onclick="promptEditMember(${m.id}, '${m.firstName}', '${m.lastName}', '${m.email}')"></i>
        <i class="bi bi-trash" style="cursor:pointer;color:var(--accent-red)" onclick="deleteMember(${m.id})"></i>
      </td>
    </tr>`;
  }).join('');

  return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div>
    <h5 class="fw-bold mb-1">Member Management</h5>
    <div style="font-size:13px;color:var(--text-secondary)">Track and manage all gym members (Live Sync)</div>
  </div>
  <button class="btn-primary-dark" onclick="promptAddMember()"><i class="bi bi-plus-lg me-1"></i>Add Member</button>
</div>
<div class="search-box mb-4">
  <i class="bi bi-search"></i>
  <input id="memberSearchInput" placeholder="Search by name or trainer..." oninput="filterMembers(this.value)">
</div>
<div class="card-dark p-0">
  <div class="table-responsive">
    <table class="table table-dark-custom mb-0 w-100">
      <thead><tr>
        <th>MEMBER</th><th>AGE</th><th>GOAL</th>
        <th>TRAINER</th><th>PLAN</th><th>STATUS</th><th>ACTIONS</th>
      </tr></thead>
      <tbody id="membersTableBody">${rows}</tbody>
    </table>
  </div>
</div>`;
}

// CRUD Actions
function filterMembers(query) {
  const q = query.toLowerCase();
  const rows = document.querySelectorAll('#membersTableBody tr');
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(q) ? '' : 'none';
  });
}

async function fetchAdminMembersData() {
  try {
    const res = await fetch('http://localhost:8080/api/users/members');
    if (res.ok) {
      const newData = await res.json();
      if (JSON.stringify(ADMIN_MEMBERS) !== JSON.stringify(newData)) {
        ADMIN_MEMBERS = newData;
        if (current === 'Members') render();
      }
    }
  } catch (e) { console.error(e); }
}

async function deleteMember(id) {
  if (!confirm("Are you sure you want to delete this member?")) return;
  try {
    const res = await fetch(`http://localhost:8080/api/users/${id}`, { method: 'DELETE' });
    if (res.ok) {
      fetchAdminMembersData();
    } else {
      alert("Error deleting member. Please try again.");
    }
  } catch (e) { alert("Error deleting member"); }
}

async function promptAddMember() {
  const fName = prompt("Enter First Name:");
  if (!fName) return;
  const lName = prompt("Enter Last Name:");
  const email = prompt("Enter Email:");
  
  const newUser = {
    firstName: fName, lastName: lName, email: email,
    password: "password123", role: "MEMBER", phone: "000-000-0000"
  };

  try {
    const res = await fetch('http://localhost:8080/api/users/register', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(newUser)
    });
    if (res.ok) fetchAdminMembersData();
    else alert("Error adding member. Ensure email is unique and all fields are valid.");
  } catch (e) { alert("Network Error"); }
}

async function promptEditMember(id, oldF, oldL, oldE) {
  const fName = prompt("Update First Name:", oldF) || oldF;
  const lName = prompt("Update Last Name:", oldL) || oldL;
  
  try {
    const res = await fetch(`http://localhost:8080/api/users/${id}`, {
      method: 'PUT', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ firstName: fName, lastName: lName })
    });
    if (res.ok) fetchAdminMembersData();
    else alert("Error updating member.");
  } catch (e) { alert("Error updating"); }
}

/* ============================================================
   PAGE: TRAINERS
   ============================================================ */
function trainersPage() {
  const cards = ADMIN_TRAINERS.length === 0 ? `<div class="col-12 text-center text-secondary py-4">No trainers found.</div>` : ADMIN_TRAINERS.map(t => {
    const init = t.firstName ? t.firstName.substring(0,1) + (t.lastName ? t.lastName.substring(0,1) : '') : '??';
    const spec = t.fitnessGoal || 'General Fitness';
    const bg = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'][t.id % 4] || '#3b82f6';
    return `
    <div class="col-md-6">
      <div class="trainer-card">
        <div style="height:28px"></div>
        <div class="d-flex align-items-center gap-3 mb-3">
          <div class="trainer-avatar-lg" style="background:${bg}">${init.toUpperCase()}</div>
          <div>
            <div class="fw-bold" style="font-size:16px">${t.firstName} ${t.lastName}</div>
            <div style="font-size:13px;color:var(--text-secondary)">${spec}</div>
          </div>
        </div>
        <div class="d-flex justify-content-between" style="font-size:13px;color:var(--text-secondary)">
          <span><i class="bi bi-clock me-1"></i>${t.experienceLevel || '5 yrs'}</span>
          <a href="javascript:void(0)" onclick="navigate('Members')" class="text-decoration-none" style="color:var(--accent-blue);font-weight:600;cursor:pointer">Assigned Members</a>
        </div>
      </div>
    </div>`;
  }).join('');

  const tableRows = ADMIN_TRAINERS.length === 0 ? `<tr><td colspan="6" class="text-center py-4">No trainers available</td></tr>` : ADMIN_TRAINERS.map(t => {
    const init = t.firstName ? t.firstName.substring(0,1) + (t.lastName ? t.lastName.substring(0,1) : '') : '??';
    return `
    <tr>
      <td><div class="d-flex align-items-center gap-2"><div class="avatar av-rk">${init.toUpperCase()}</div>${t.firstName} ${t.lastName}</div></td>
      <td>${t.fitnessGoal || 'General Fitness'}</td><td>${t.experienceLevel || '5 yrs'}</td><td>--</td>
      <td><span class="badge-active">Active</span></td>
      <td>
        <i class="bi bi-pencil me-2" style="cursor:pointer;color:var(--text-secondary)" onclick="promptEditTrainer(${t.id}, '${t.firstName}', '${t.lastName}')"></i>
        <i class="bi bi-trash" style="cursor:pointer;color:var(--accent-red)" onclick="deleteTrainer(${t.id})"></i>
      </td>
    </tr>`;
  }).join('');

  return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div><h5 class="fw-bold mb-1">Trainer Management</h5><div style="font-size:13px;color:var(--text-secondary)">Manage your training staff</div></div>
  <button class="btn-primary-dark" onclick="promptAddTrainer()"><i class="bi bi-plus-lg me-1"></i>Add Trainer</button>
</div>
<div class="row g-4 mb-4">${cards}</div>
<div class="card-dark p-0">
  <div class="px-4 pt-4 pb-2 fw-bold">Full Roster</div>
  <div class="table-responsive">
    <table class="table table-dark-custom mb-0 w-100">
      <thead><tr>
        <th>TRAINER</th><th>SPECIALIZATION</th><th>EXPERIENCE</th>
        <th>MEMBERS ASSIGNED</th><th>STATUS</th><th>ACTIONS</th>
      </tr></thead>
      <tbody>${tableRows}</tbody>
    </table>
  </div>
</div>`;
}

/* ============================================================
   PAGE: WORKOUT PLANS
   ============================================================ */
function workoutPage() {
  return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <h5 class="fw-bold mb-0">Workout Plans</h5>
  <button class="btn-primary-dark" onclick="promptAddPlan()"><i class="bi bi-plus-lg me-1"></i>Add Plan</button>
</div>
${ADMIN_PLANS.length === 0 ? '<div class="text-secondary">No plans available. Add one!</div>' : ''}
${ADMIN_PLANS.map(p=>`<div class="workout-plan-card mb-4">
  <div class="workout-plan-header">
    <div class="plan-color-bar" style="background:${p.color}"></div>
    <div><div class="fw-bold" style="font-size:16px">${p.name}</div><div style="font-size:13px;color:var(--text-secondary)">${p.day}</div></div>
    <div class="ms-auto">
      <i class="bi bi-pencil me-3" style="cursor:pointer;color:var(--text-secondary)" onclick="promptEditPlan(${p.id}, '${p.name}')"></i>
      <i class="bi bi-trash" style="cursor:pointer;color:var(--accent-red)" onclick="deletePlan(${p.id})"></i>
    </div>
  </div>
  ${p.exercises.map(([ex,sets,reps,rest,kcal,kc],i)=>`<div class="exercise-row"><div class="exercise-num">${i+1}</div><div style="flex:1;font-weight:500">${ex}</div><div class="exercise-stat me-4"><div class="val">${sets}</div><div class="lbl">Sets</div></div><div class="exercise-stat me-4"><div class="val">${reps}</div><div class="lbl">Reps</div></div><div class="exercise-stat me-4"><div class="val" style="color:var(--text-secondary)">${rest}</div><div class="lbl">Rest</div></div><div class="exercise-stat"><div class="val ${kc}">${kcal} kcal</div><div class="lbl">Burn</div></div></div>`).join('')}
</div>`).join('')}`;
}

// Trainer CRUD API calls
async function fetchAdminTrainersData() {
  try {
    const res = await fetch('http://localhost:8080/api/users/trainers');
    if (res.ok) {
      const newData = await res.json();
      if (JSON.stringify(ADMIN_TRAINERS) !== JSON.stringify(newData)) {
        ADMIN_TRAINERS = newData;
        if (current === 'Trainers') render();
      }
    }
  } catch (e) { console.error(e); }
}

async function deleteTrainer(id) {
  if (!confirm("Delete this trainer?")) return;
  try {
    const res = await fetch(`http://localhost:8080/api/users/${id}`, { method: 'DELETE' });
    if (res.ok) fetchAdminTrainersData();
    else alert("Failed to delete trainer.");
  } catch (e) { alert("Error deleting"); }
}

async function promptAddTrainer() {
  const fName = prompt("Trainer First Name:");
  if (!fName) return;
  const lName = prompt("Trainer Last Name:");
  const email = prompt("Trainer Email:");
  const spec = prompt("Specialization:");
  try {
    const res = await fetch('http://localhost:8080/api/users/register', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ firstName: fName, lastName: lName, email: email, password: "pw", role: "TRAINER", fitnessGoal: spec, phone: "000" })
    });
    if (res.ok) fetchAdminTrainersData();
    else alert("Error adding trainer. Ensure email is unique.");
  } catch (e) { alert("Error adding trainer."); }
}

async function promptEditTrainer(id, oldF, oldL) {
  const fName = prompt("Update First Name:", oldF) || oldF;
  const lName = prompt("Update Last Name:", oldL) || oldL;
  try {
    const res = await fetch(`http://localhost:8080/api/users/${id}`, {
      method: 'PUT', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ firstName: fName, lastName: lName })
    });
    if (res.ok) fetchAdminTrainersData();
    else alert("Error updating trainer.");
  } catch (e) { alert("Error updating trainer."); }
}

// Workout Plans CRUD (Local UI State)
function promptAddPlan() {
  const name = prompt("Enter Plan Name (e.g., Arms Day):");
  if (!name) return;
  const day = prompt("Enter Day (e.g., Tuesday):");
  ADMIN_PLANS.push({
    id: Date.now(), name, day, color: '#f59e0b',
    exercises: [['Sample Exercise', 3, 10, '60s', '150', 'kcal-blue']]
  });
  render();
}

function promptEditPlan(id, oldName) {
  const newName = prompt("Update Plan Name:", oldName);
  if (newName) {
    const plan = ADMIN_PLANS.find(p => p.id === id);
    if (plan) plan.name = newName;
    render();
  }
}

function deletePlan(id) {
  if (confirm("Delete this workout plan?")) {
    ADMIN_PLANS = ADMIN_PLANS.filter(p => p.id !== id);
    render();
  }
}

/* ============================================================
   PAGE: ATTENDANCE
   ============================================================ */
function attendancePage() {
  return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div><h5 class="fw-bold mb-1">Attendance</h5><div style="font-size:13px;color:var(--text-secondary)">Track daily member check-ins</div></div>
  <div class="card-dark card-dark-sm"><input type="date" id="attendanceFilterDate" style="background:none;border:none;color:var(--text-primary);font-size:14px;outline:none" onchange="filterAdminAttendance()"></div>
</div>
<div class="row g-3 mb-4">
  <div class="col-4"><div class="attendance-stat"><div class="att-num" id="att-present-count" style="color:var(--accent-green)">-</div><div style="font-size:13px;color:var(--text-secondary)">Present</div></div></div>
  <div class="col-4"><div class="attendance-stat"><div class="att-num" id="att-absent-count" style="color:var(--accent-red)">-</div><div style="font-size:13px;color:var(--text-secondary)">Absent</div></div></div>
  <div class="col-4"><div class="attendance-stat"><div class="att-num" id="att-late-count" style="color:var(--accent-orange)">-</div><div style="font-size:13px;color:var(--text-secondary)">Late</div></div></div>
</div>
<div class="card-dark p-0">
  <div class="d-flex justify-content-between align-items-center px-4 pt-4 pb-2">
    <div class="fw-bold">Today&rsquo;s Check-ins</div>
    <div class="search-box" style="max-width:240px"><i class="bi bi-search"></i><input id="attendanceSearchInput" placeholder="Search member..." oninput="filterAdminAttendance()"></div>
  </div>
  <div class="table-responsive">
    <table class="table table-dark-custom mb-0 w-100">
      <thead><tr><th>MEMBER</th><th>DATE</th><th>TIME IN</th><th>TIME OUT</th><th>STATUS</th></tr></thead>
      <tbody id="admin-attendance-rows">
        <tr><td colspan="5" class="text-center py-4" style="color:var(--text-secondary)">Loading attendance...</td></tr>
      </tbody>
    </table>
  </div>
</div>`;
}

/* ============================================================
   PAGE: PROGRESS
   ============================================================ */
function progressPage(){return `
<div class="row g-4">
  <div class="col-md-8"><div class="chart-placeholder"><div class="fw-bold mb-1">Weight Progress</div><div style="font-size:12px;color:var(--text-secondary)">Hari Prasath &middot; Jan &ndash; Jul 2026</div><svg class="chart-svg" viewBox="0 0 400 140"><polyline points="0,20 70,35 140,55 210,75 280,88 350,105 400,115" fill="none" stroke="#3b82f6" stroke-width="2.5"/><text x="0" y="135" fill="var(--text-secondary)" font-size="11">Jan</text><text x="60" y="135" fill="var(--text-secondary)" font-size="11">Feb</text><text x="120" y="135" fill="var(--text-secondary)" font-size="11">Mar</text><text x="180" y="135" fill="var(--text-secondary)" font-size="11">Apr</text><text x="240" y="135" fill="var(--text-secondary)" font-size="11">May</text><text x="300" y="135" fill="var(--text-secondary)" font-size="11">Jun</text><text x="360" y="135" fill="var(--text-secondary)" font-size="11">Jul</text></svg></div></div>
  <div class="col-md-4"><div class="card-dark text-center"><div class="fw-bold mb-3">Goal Progress</div><svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" stroke-width="10"/><circle cx="60" cy="60" r="50" fill="none" stroke="#3b82f6" stroke-width="10" stroke-dasharray="220 314" stroke-dashoffset="78" stroke-linecap="round" transform="rotate(-90 60 60)"/></svg><div style="margin-top:-90px;margin-bottom:70px"><div style="font-size:26px;font-weight:700">71%</div><div style="font-size:11px;color:var(--text-secondary)">of goal</div><div style="font-size:11px;color:var(--text-secondary)">4 kg to target</div></div><div style="font-size:12px;color:var(--text-secondary)">Start 82 kg &middot; Target 68 kg</div></div></div>
  <div class="col-12"><div class="chart-placeholder"><div class="fw-bold mb-1">BMI Trend</div><div style="font-size:12px;color:var(--text-secondary)">Normal range: 18.5 &ndash; 24.9</div><svg class="chart-svg" viewBox="0 0 400 140"><polyline points="0,15 70,30 140,50 210,70 280,90 350,105 400,110" fill="none" stroke="#10b981" stroke-width="2.5"/><text x="0" y="135" fill="var(--text-secondary)" font-size="11">Jan</text><text x="60" y="135" fill="var(--text-secondary)" font-size="11">Feb</text><text x="120" y="135" fill="var(--text-secondary)" font-size="11">Mar</text><text x="180" y="135" fill="var(--text-secondary)" font-size="11">Apr</text><text x="240" y="135" fill="var(--text-secondary)" font-size="11">May</text><text x="300" y="135" fill="var(--text-secondary)" font-size="11">Jun</text><text x="360" y="135" fill="var(--text-secondary)" font-size="11">Jul</text></svg></div></div>
  <div class="col-md-6"><div class="card-dark"><div class="fw-bold mb-3">Body Measurements</div><div class="row g-3 text-center">
    <div class="col-4"><div style="font-size:12px;color:var(--text-secondary)">Chest</div><div style="font-size:18px;font-weight:700">102 cm</div><div style="font-size:11px;color:var(--accent-green)"><i class="bi bi-arrow-down-short"></i> was 106 cm</div></div>
    <div class="col-4"><div style="font-size:12px;color:var(--text-secondary)">Waist</div><div style="font-size:18px;font-weight:700">84 cm</div><div style="font-size:11px;color:var(--accent-green)"><i class="bi bi-arrow-down-short"></i> was 90 cm</div></div>
    <div class="col-4"><div style="font-size:12px;color:var(--text-secondary)">Arms</div><div style="font-size:18px;font-weight:700">36 cm</div><div style="font-size:11px;color:var(--accent-blue)"><i class="bi bi-arrow-up-short"></i> was 34 cm</div></div>
  </div></div></div>
  <div class="col-md-6"><div class="card-dark"><div class="fw-bold mb-3">Achievements</div>
    <div class="d-flex align-items-center gap-3 mb-3"><div style="width:36px;height:36px;background:rgba(245,158,11,.15);border-radius:8px;display:flex;align-items:center;justify-content:center"><i class="bi bi-trophy-fill" style="color:var(--accent-orange)"></i></div><div><div style="font-size:14px;font-weight:600">10 KG Milestone</div><div style="font-size:12px;color:var(--text-secondary)">Lost 10 kg since January</div></div><div class="ms-auto"><i class="bi bi-check-circle-fill" style="color:var(--accent-green)"></i></div></div>
    <div class="d-flex align-items-center gap-3 mb-3"><div style="width:36px;height:36px;background:rgba(239,68,68,.15);border-radius:8px;display:flex;align-items:center;justify-content:center"><i class="bi bi-lightning-fill" style="color:var(--accent-red)"></i></div><div><div style="font-size:14px;font-weight:600">30-Day Streak</div><div style="font-size:12px;color:var(--text-secondary)">Worked out 30 days in a row</div></div><div class="ms-auto"><i class="bi bi-check-circle-fill" style="color:var(--accent-green)"></i></div></div>
    <div class="d-flex align-items-center gap-3"><div style="width:36px;height:36px;background:rgba(59,130,246,.15);border-radius:8px;display:flex;align-items:center;justify-content:center"><i class="bi bi-star-fill" style="color:var(--accent-blue)"></i></div><div><div style="font-size:14px;font-weight:600">BMI Goal</div><div style="font-size:12px;color:var(--text-secondary)">Reached healthy BMI range</div></div><div class="ms-auto"><i class="bi bi-arrow-repeat" style="color:var(--text-secondary)"></i></div></div>
  </div></div>
</div>`;}

/* ============================================================
   PAGE: MEMBERSHIP
   ============================================================ */
function membershipPage(){return `
<div class="card-dark mb-4" style="background:linear-gradient(135deg,#1e3a8a,#3b82f6);border:none">
  <div class="fw-bold fs-5 mb-1">Your Current Plan</div>
  <div style="font-size:13px;opacity:.8">Premium membership &middot; Expires Aug 1, 2026</div>
</div>
<div class="row g-4 mb-4">
  <div class="col-md-4"><div class="plan-card"><div class="fw-bold fs-5 mb-2">Basic</div><div class="plan-price mb-3">&#8377;1,500<span> / mo</span></div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Gym Access</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Locker</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>2 Group Classes</div><button class="btn-outline-dark w-100 mt-3" onclick="alert('Redirecting to Payment Gateway...')">Upgrade</button></div></div>
  <div class="col-md-4"><div class="plan-card"><div class="fw-bold fs-5 mb-2">Standard</div><div class="plan-price mb-3">&#8377;2,500<span> / mo</span></div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Gym Access</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Locker</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>5 Group Classes</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>1 PT Session</div><button class="btn-outline-dark w-100 mt-3" onclick="alert('Redirecting to Payment Gateway...')">Upgrade</button></div></div>
  <div class="col-md-4"><div class="plan-card active-plan"><div class="fw-bold fs-5 mb-2">Premium</div><div class="plan-price mb-3">&#8377;4,500<span> / mo</span></div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Unlimited Access</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Locker</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>All Classes</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>4 PT Sessions</div><div class="plan-feature"><i class="bi bi-check-circle-fill"></i>Diet Plan</div></div></div>
</div>
<div class="card-dark p-0"><div class="px-4 pt-4 pb-2 fw-bold">Payment History</div>
<div class="table-responsive">
<table class="table table-dark-custom mb-0 w-100"><thead><tr><th>DATE</th><th>PLAN</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
<tbody>
  <tr><td style="color:var(--accent-blue)">Jul 1, 2026</td><td>Premium</td><td>&#8377;4,500</td><td><span class="badge-paid">Paid</span></td></tr>
  <tr><td style="color:var(--accent-blue)">Jun 1, 2026</td><td>Premium</td><td>&#8377;4,500</td><td><span class="badge-paid">Paid</span></td></tr>
  <tr><td style="color:var(--accent-blue)">May 1, 2026</td><td>Premium</td><td>&#8377;4,500</td><td><span class="badge-paid">Paid</span></td></tr>
  <tr><td style="color:var(--accent-blue)">Apr 1, 2026</td><td>Premium</td><td>&#8377;4,500</td><td><span class="badge-paid">Paid</span></td></tr>
</tbody></table></div></div>`;}

/* ============================================================
   PAGE: REPORTS
   ============================================================ */
function reportsPage(){return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div><h5 class="fw-bold mb-1">Reports</h5><div style="font-size:13px;color:var(--text-secondary)">Generate and export gym analytics</div></div>
  <div class="d-flex gap-2">
    <button class="btn-outline-dark" onclick="alert('Exporting to PDF...')"><i class="bi bi-download me-1"></i>Export PDF</button>
    <button class="btn-green" onclick="alert('Exporting to Excel...')"><i class="bi bi-file-earmark-excel me-1"></i>Export Excel</button>
  </div>
</div>
<div class="row g-4 mb-4">
  <div class="col-md-6"><div class="report-card"><div class="report-icon" style="background:rgba(59,130,246,.1)"><i class="bi bi-calendar-check" style="color:#60a5fa;font-size:20px"></i></div><div class="fw-bold mb-1">Attendance Report</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Daily, weekly &amp; monthly check-in data</div><a class="report-link" onclick="alert('Generating Attendance Report...')">Generate Report <i class="bi bi-chevron-right"></i></a></div></div>
  <div class="col-md-6"><div class="report-card"><div class="report-icon" style="background:rgba(16,185,129,.1)"><i class="bi bi-activity" style="color:#34d399;font-size:20px"></i></div><div class="fw-bold mb-1">Workout Report</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Exercise completion and performance logs</div><a class="report-link" onclick="alert('Generating Workout Report...')">Generate Report <i class="bi bi-chevron-right"></i></a></div></div>
  <div class="col-md-6"><div class="report-card"><div class="report-icon" style="background:rgba(245,158,11,.1)"><i class="bi bi-graph-up" style="color:#fbbf24;font-size:20px"></i></div><div class="fw-bold mb-1">Progress Report</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Member weight, BMI &amp; body measurement stats</div><a class="report-link" onclick="alert('Generating Progress Report...')">Generate Report <i class="bi bi-chevron-right"></i></a></div></div>
  <div class="col-md-6"><div class="report-card"><div class="report-icon" style="background:rgba(139,92,246,.1)"><i class="bi bi-credit-card" style="color:#a78bfa;font-size:20px"></i></div><div class="fw-bold mb-1">Revenue Report</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Membership income and billing summary</div><a class="report-link" onclick="alert('Generating Revenue Report...')">Generate Report <i class="bi bi-chevron-right"></i></a></div></div>
</div>
<div class="card-dark"><div class="fw-bold mb-3">Monthly Overview &mdash; July 2026</div>
<div class="row g-3 text-center">
  <div class="col-md-3"><div class="stat-number">1,284</div><div class="stat-label">Total Check-ins</div><div style="font-size:12px;color:var(--accent-green);margin-top:4px">+9.2% vs last month</div></div>
  <div class="col-md-3"><div class="stat-number">23</div><div class="stat-label">New Members</div><div style="font-size:12px;color:var(--accent-green);margin-top:4px">+15% vs last month</div></div>
  <div class="col-md-3"><div class="stat-number">&#8377;8.4L</div><div class="stat-label">Revenue</div><div style="font-size:12px;color:var(--accent-green);margin-top:4px">+18% vs last month</div></div>
  <div class="col-md-3"><div class="stat-number">73%</div><div class="stat-label">Avg Attendance</div><div style="font-size:12px;color:var(--accent-green);margin-top:4px">+4% vs last month</div></div>
</div></div>`;}

/* ============================================================
   PAGE: NOTIFICATIONS
   ============================================================ */
function notificationsPage(){return `
<div class="d-flex justify-content-between align-items-center mb-4">
  <div><h5 class="fw-bold mb-1">Notifications</h5><div style="font-size:13px;color:var(--text-secondary)">2 unread notifications</div></div>
  <button class="btn-outline-dark" style="color:var(--accent-blue);border-color:var(--accent-blue)" onclick="alert('All notifications marked as read!')">Mark all as read</button>
</div>
<div class="notif-item unread"><div class="notif-icon"><i class="bi bi-dumbbell" style="color:var(--accent-blue);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Workout Reminder</div><div style="font-size:13px;color:var(--text-secondary)">Leg Day scheduled for today at 6:00 PM.</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span style="font-size:12px;color:var(--text-secondary)">2h ago</span><div class="notif-dot"></div></div></div>
<div class="notif-item unread"><div class="notif-icon"><i class="bi bi-credit-card" style="color:var(--accent-orange);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Membership Expiring</div><div style="font-size:13px;color:var(--text-secondary)">Your Premium plan expires in 7 days. Renew to continue.</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span style="font-size:12px;color:var(--text-secondary)">1d ago</span><div class="notif-dot"></div></div></div>
<div class="notif-item"><div class="notif-icon"><i class="bi bi-trophy-fill" style="color:var(--accent-orange);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Goal Achieved!</div><div style="font-size:13px;color:var(--text-secondary)">Congratulations! You lost 10 kg and reached your milestone.</div></div><span style="font-size:12px;color:var(--text-secondary)">3d ago</span></div>
<div class="notif-item"><div class="notif-icon"><i class="bi bi-chat-dots" style="color:var(--text-secondary);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Trainer Message</div><div style="font-size:13px;color:var(--text-secondary)">Rajesh: Great progress this week! Keep up the intensity.</div></div><span style="font-size:12px;color:var(--text-secondary)">4d ago</span></div>
<div class="notif-item"><div class="notif-icon"><i class="bi bi-moon" style="color:var(--accent-blue);font-size:22px"></i></div><div style="flex:1"><div style="font-size:14px;font-weight:600;margin-bottom:3px">Rest Day</div><div style="font-size:13px;color:var(--text-secondary)">Tomorrow is your scheduled rest day. Focus on recovery.</div></div><span style="font-size:12px;color:var(--text-secondary)">5d ago</span></div>`;}

/* ============================================================
   PAGE: PROFILE
   ============================================================ */
function profilePage(){return `
<div class="card-dark mb-4"><div class="d-flex align-items-center gap-4">
  <div class="profile-avatar-xl">H</div>
  <div><h4 class="fw-bold mb-1">Hari Prasath</h4><div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">Admin &middot; Member since Jan 2026</div><span class="badge-premium">Premium</span></div>
  <button class="btn-outline-dark ms-auto" onclick="alert('Edit profile modal coming soon!')"><i class="bi bi-pencil me-1"></i>Edit Profile</button>
</div></div>
<div class="row g-4">
  <div class="col-md-6"><div class="card-dark"><div class="fw-bold mb-3">Personal Information</div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Email</span><span>hari@gymtracker.in</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Phone</span><span>+91 98765 43210</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Age</span><span>24</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Goal</span><span>Weight Loss</span></div>
    <div class="d-flex justify-content-between py-2" style="font-size:14px"><span style="color:var(--text-secondary)">Trainer</span><span>Rajesh Kumar</span></div>
  </div></div>
  <div class="col-md-6"><div class="card-dark"><div class="fw-bold mb-3">Fitness Stats</div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Current Weight</span><span>78 kg</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Target Weight</span><span>68 kg</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">Height</span><span>175 cm</span></div>
    <div class="d-flex justify-content-between py-2" style="border-bottom:1px solid var(--border);font-size:14px"><span style="color:var(--text-secondary)">BMI</span><span>25.5</span></div>
    <div class="d-flex justify-content-between py-2" style="font-size:14px"><span style="color:var(--text-secondary)">Workouts this month</span><span>18</span></div>
  </div></div>
</div>`;}

/* ── BOOT ─────────────────────────────────────────────────── */
render();
