// ==================== EMPLOYEE DATABASE ====================
const employeesData = [
  {
    id: 'lokesh-k',
    name: 'Lokesh Katariya',
    designation: 'Business Development Manager',
    email: 'bdm.modulariti@gmail.com',
    // photo: 'https://lh3.googleusercontent.com/d/1J0fEgUfvhprW7toPDCCWNswE___LjMge',
    kpiCards: [
      {
        id: 'lokesh-followup-sum',
        title: 'Total Follow Up',
        docId: '1A5K6GL8q7HuKtehvk-a_Ji3uOaEavjnRHZrRAh0qufQ',
        gid: '0',
        columnName: 'Follow Up',
        calcType: 'sum', 
        icon: 'fa-solid fa-repeat',
        accentColor: '#F07D00',
        bgTint: '#FFF4E8',
        borderTint: '#FFD8B0',
        selectedColumns: ['Date','Firm Name','Lead Type','Follow Up Date','Follow Up']
      },
      {
        id: 'lokesh-hot-leads',
        title: 'High-Potential Leads',
        docId: '1A5K6GL8q7HuKtehvk-a_Ji3uOaEavjnRHZrRAh0qufQ',
        gid: '0',
        columnName: 'Lead Type',
        calcType: 'count_match', 
        matchValue: 'Hot',
        icon: 'fa-solid fa-fire',
        accentColor: '#F07D00',
        bgTint: '#FFF4E8',
        borderTint: '#FFD8B0',
        selectedColumns: ['Date','Firm Name','Client Name','Lead Type']
      },
      {
        id: 'lokesh-call-date',
        title: 'Prospecting Calls',
        docId: '1A5K6GL8q7HuKtehvk-a_Ji3uOaEavjnRHZrRAh0qufQ',
        gid: '1185209512',
        columnName: 'Call Date',
        calcType: 'count_date', 
        icon: 'fa-solid fa-phone-volume',
        accentColor: '#F07D00',
        bgTint: '#FFF4E8',
        borderTint: '#fceee1',
        selectedColumns: ['Call Date','Company Name','Name','Category','Remark',]

      }
    ],
    dashboards: [
      {
        title: 'CHECKLIST',
        url: 'https://datastudio.google.com/reporting/70796c57-2040-4126-82bd-41cc0bca2ccd'
      },
      {
        title: 'CLIENT TRACKER',
        url: 'https://script.google.com/macros/s/AKfycbwn8ULUXZT6-rGIxGywiXDAKCemjqdmIdAt7oR6IiIskPRj9vvzpXtcnnDiXqWwGANPfA/exec?page=edit'
      },
      {
        title: 'ENQUIRY MANAGEMENT',
        url: 'https://script.google.com/macros/s/AKfycbwdIQUXqNy94jHl4UHYBDdIMGiRFypaQUVM4ehcdlg9UN9wV310tw1OH7vk5bFF7c0h9A/exec?page=edit'
      },
      {
        title: 'LEAD MANAGER',
        url: 'https://script.google.com/macros/s/AKfycbyPyWZRVRZ-6E6b3820RS2ylkge-FRUwVYRsQ_sfVXW5OnclYVGsj6UpGUZ5VriUbWpQg/exec'
      }
    ],
    sheets: [
      { name: 'Registered Lead', docId: '1lvM9C2ujtwB0OVdUxIxZesYiKk_-FBCAalroeyf3pfY', gid: '516693356', selectedColumns: ['Date', 'Project Name','Client Name',  'Location', 'Quoted Amount','Stage','Remark'] },
      { name: 'Daily Report',formUrl:'https://script.google.com/macros/s/AKfycbyQmRzwOrAZdVK-_P6KqF7EOpE27ZF_uIhX_pu85_5Rd_x_v-v7nIPjQrM7kHzfZB2R/exec', docId: '1Pn6UY6wt0Ermdk93TRcmTpaWe7NRsFCsURi_hBCfvdU', gid: '1344169583', selectedColumns: ['Date','Executive Name', 'In - Time','Experience Center Visit',  'Enquiry Generated', 'Client Visit','Site Visit','Describe Day Activities','Out Time','Next Day','Next Day Schedule'] },
      { name: 'Client Meeting Tracker',formUrl:'https://script.google.com/macros/s/AKfycbwn8ULUXZT6-rGIxGywiXDAKCemjqdmIdAt7oR6IiIskPRj9vvzpXtcnnDiXqWwGANPfA/exec', docId: '1O3U2i0kupIaLuAUCynX7j3VdPLFCt_xiifiTPUPbzLY', gid: '326542808', selectedColumns: ['Date', 'Category','Firm Name',  'Client Name', 'Location','Discussion Notes ','Stage'] },
      { name: 'Travel & Expense Claims', formUrl:'https://docs.google.com/forms/d/e/1FAIpQLSceNmdF0mXkPjid9HOpIg81yq4PdDVNNA7reXcd0dmd18dIPw/viewform', docId: '18gjIt7CvJ4F075Dn1xRDl1Wo5NTSQwDKUM1EIOMz1xo', gid: '1028818296', selectedColumns: ['Date','Name', 'From', 'To', 'Km', 'Upload'] },
      { name: 'Leave Application', formUrl:'https://docs.google.com/forms/d/e/1FAIpQLScVKjl4j1wPbzV4QFAK9TlP8xpOkrHYxej75WTdFzt-lkV4Dg/viewform', docId: '1mrjfYpGMSMY-Em7Y4O4m9JZgfED0gdvbdPBD9qscgcM', gid: '148992', selectedColumns: ['Employee Name', 'Leave Type', 'Reason/Purpose', 'Half Day', 'Start Date of Leave','End Date of Leave'] },
      { name: 'Old Daily Report',formUrl:'https://script.google.com/macros/s/AKfycbyQmRzwOrAZdVK-_P6KqF7EOpE27ZF_uIhX_pu85_5Rd_x_v-v7nIPjQrM7kHzfZB2R/exec', docId: '1Pn6UY6wt0Ermdk93TRcmTpaWe7NRsFCsURi_hBCfvdU', gid: '1399501440', selectedColumns: ['Date','Executive Name', 'In - Time','Experience Center Visit',  'Enquiry Generated', 'Client Visit','Site Visit','Out Time','Next Day','Next Day Schedule'] }

    ]
  },
];

let activeEmployee = null;
let currentActiveSheet = null;
let currentDelegationSheet = null;


// ==================== DYNAMIC PAGE ACCESS CONTROL ====================
function getCurrentRole() {
  return (sessionStorage.getItem('loggedInUserRole') || '').toLowerCase().trim();
}

function getBlockedPages() {
  try {
    const list = JSON.parse(sessionStorage.getItem('blockedPages') || '[]');
    return Array.isArray(list) ? list.map(p => p.toLowerCase().trim()) : [];
  } catch (e) {
    return [];
  }
}

function getUserHomePage() {
  return sessionStorage.getItem('homePage') || 'documents.html';
}

function isRestrictedPage(pathOrHref) {
  if (!pathOrHref) return false;
  if (getCurrentRole() === 'admin') return false; 

  const blockedPages = getBlockedPages();
  const clean = pathOrHref.toLowerCase().split('?')[0].split('#')[0].split('/').pop();

  if (!clean) return false;

  return blockedPages.some(page => {
    const pageNoExt = page.replace('.html', '');
    return clean === page || clean === pageNoExt;
  });
}

function applyRoleAccess() {
  if (getCurrentRole() === 'admin') return;

  document.querySelectorAll('a, .topnav-link, .nav-btn').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href && href !== '#' && isRestrictedPage(href)) {
      link.remove(); 
    }
  });
}

function enforcePageAccess() {
  if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    window.location.replace('login.html');
    return;
  }

  const currentPage = window.location.pathname.split('/').pop().toLowerCase();
  if (isRestrictedPage(currentPage)) {
    window.location.replace(getUserHomePage());
  }
}
enforcePageAccess();


document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    window.location.replace('login.html');
    return;
  }

  const role = getCurrentRole();
  const isAdmin = role === 'admin';

  const userName = sessionStorage.getItem('loggedInUserName') || 'User';
  const userNameElem = document.getElementById('logged-in-user-name');
  if (userNameElem) {
    userNameElem.innerText = userName;
  }

  applyRoleAccess();

  const accessIds = JSON.parse(sessionStorage.getItem('accessIds') || '[]');
  let displayData = employeesData;
  if (role && !isAdmin) {
    displayData = employeesData.filter(emp => accessIds.includes(emp.id));
  }

  setupNavigation();

  const empContainer = document.getElementById('designation-groups-container');
  if (empContainer) {
    renderEmployeeDirectory(displayData);
    setupEmployeeSearch();
  }

  setupTableSearch();
  setupModalEvents();

  const totalEmpElem = document.getElementById('total-employees');
  if (totalEmpElem) {
    totalEmpElem.innerText = displayData.length;
  }

  if (document.getElementById('data-table')) {
    loadSheetDataPC('airlife');
  }
});

function setupNavigation() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const views = document.querySelectorAll('.content-view');

  navBtns.forEach(btn => {
    btn.onclick = (e) => {
      const href = (btn.getAttribute('href') || '').toLowerCase();
      const targetView = btn.getAttribute('data-target');

      // इथे आता थेट isRestrictedPage() वापरले आहे
      if (isRestrictedPage(href)) {
        e.preventDefault();
        return false;
      }

      if (href && href !== '#' && href.endsWith('.html')) {
        return true; 
      }

      e.preventDefault();
      if (!targetView) return;

      navBtns.forEach(b => b.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));

      btn.classList.add('active');
      const targetElem = document.getElementById(targetView);
      if (targetElem) targetElem.classList.add('active');
    };
  });

  const backBtn = document.getElementById('back-to-employees-btn');
  if (backBtn) {
    backBtn.onclick = () => {
      views.forEach(v => v.classList.remove('active'));
      const empView = document.getElementById('employee-view');
      if (empView) empView.classList.add('active');
    };
  }
}

function renderEmployeeDirectory(data) {
  const container = document.getElementById('designation-groups-container');
  if (!container) return;
  container.innerHTML = '';

  if (!data || data.length === 0) {
    container.innerHTML = `<div class="placeholder-box"><p>No employees match your search or access profile.</p></div>`;
    return;
  }

  const groups = {};
  data.forEach(emp => {
    if (!groups[emp.designation]) {
      groups[emp.designation] = [];
    }
    groups[emp.designation].push(emp);
  });

  Object.keys(groups).forEach(designation => {
    const groupSection = document.createElement('div');
    groupSection.className = 'designation-group';

    const title = document.createElement('h2');
    title.className = 'designation-title';
    title.innerText = designation;
    groupSection.appendChild(title);

    const cardsGrid = document.createElement('div');
    cardsGrid.className = 'cards-grid';

    groups[designation].forEach(emp => {
      const card = document.createElement('div');
      card.className = 'employee-card';
      card.innerHTML = `
        <img src="${emp.photo}" alt="${emp.name}" onerror="this.src='https://via.placeholder.com/85?text=User'">
        <h3>${escapeHtml(emp.name)}</h3>
        <p>${escapeHtml(emp.designation)}</p>
      `;
      card.onclick = () => openEmployeeProfile(emp);
      cardsGrid.appendChild(card);
    });

    groupSection.appendChild(cardsGrid);
    container.appendChild(groupSection);
  });
}

function setupEmployeeSearch() {
  const searchInput = document.getElementById('employee-search-input');
  if (!searchInput) return;

  const role = sessionStorage.getItem('loggedInUserRole');
  const loggedInEmpId = sessionStorage.getItem('loggedInEmpId');

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    
    let baseData = employeesData;
    if (role && role !== 'admin') {
      baseData = employeesData.filter(emp => emp.id === loggedInEmpId);
    }

    const filtered = baseData.filter(emp => 
      emp.name.toLowerCase().includes(term) || 
      emp.designation.toLowerCase().includes(term)
    );
    renderEmployeeDirectory(filtered);
  });
}

// ==================== HELPER: CHECK VALID DATE IN CELL ====================
function isValidDateCell(cell) {
  if (!cell) return false;
  const v = cell.v;
  const f = cell.f;
  if ((v === null || v === undefined || String(v).trim() === '') &&
      (f === null || f === undefined || String(f).trim() === '')) {
    return false;
  }

  // Google Sheets gviz Date(YYYY,M,D) format
  if (typeof v === 'string' && v.startsWith('Date(')) {
    return true;
  }
  if (v instanceof Date && !isNaN(v.getTime())) {
    return true;
  }

  const str = String(f || v || '').trim();
  if (!str || str === '-' || str.toLowerCase() === 'na' || str.toLowerCase() === 'n/a') {
    return false;
  }

  if (/^\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}(\s.*)?$/.test(str)) {
    return true;
  }
  if (/^\d{4}[\/\-\.]\d{1,2}[\/\-\.]\d{1,2}(\s.*)?$/.test(str)) {
    return true;
  }

  const parsed = parseGvizDate(cell);
  return parsed !== null && !isNaN(parsed.getTime());
}

// ==================== EMPLOYEE KPI CARDS ENGINE ====================
let empKpiJsonpCounter = 0;

function fetchKpiSheetJSONP(docId, gid) {
  return new Promise((resolve, reject) => {
    const cbName = `empKpiCb_${++empKpiJsonpCounter}_${Date.now()}`;
    const script = document.createElement('script');

    const cleanup = () => {
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    };

    window[cbName] = function(response) {
      cleanup();
      if (!response || response.status === 'error') {
        reject(new Error(response?.errors?.[0]?.detailed_message || 'Sheet fetch error'));
      } else {
        resolve(response);
      }
    };

    script.onerror = () => {
      cleanup();
      reject(new Error('Network error loading KPI sheet'));
    };

    script.src = `https://docs.google.com/spreadsheets/d/${docId}/gviz/tq?gid=${gid}&headers=1&tqx=responseHandler:${cbName}`;
    document.body.appendChild(script);
  });
}

function renderEmployeeKpiCards(emp) {
  const kpiContainer = document.getElementById('employee-kpi-container');
  if (!kpiContainer) {
    console.error('employee-kpi-container element HTML madhe sapadla nahi!');
    return;
  }

  kpiContainer.innerHTML = '';

  if (!emp || !Array.isArray(emp.kpiCards) || emp.kpiCards.length === 0) {
    kpiContainer.style.display = 'none';
    return;
  }

  kpiContainer.style.display = 'block';

  kpiContainer.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px; width: 100%;">
      ${emp.kpiCards.map(card => `
        <div id="kpi-card-${card.id}"
             style="background: #ffffff; border: 1px solid #e2e8f0; border-top: 4px solid ${card.accentColor || '#F07D00'}; border-radius: 10px; padding: 16px 18px; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06); display: flex; align-items: center; justify-content: space-between; gap: 12px; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease;"
             onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 8px 18px rgba(15, 23, 42, 0.12)';"
             onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 12px rgba(15, 23, 42, 0.06)';">
          <div>
            <div style="font-size: 0.76rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 6px;">
              ${escapeHtml(card.title)}
            </div>
            <div id="kpi-val-${card.id}" style="font-size: 1.7rem; font-weight: 800; color: #1e293b; line-height: 1.15;">
              Loading...
            </div>
            <div id="kpi-sub-${card.id}" style="font-size: 0.73rem; font-weight: 600; color: ${card.accentColor || '#F07D00'}; margin-top: 5px;">
              Click to view records
            </div>
          </div>
          <div style="width: 44px; height: 44px; border-radius: 10px; background-color: ${card.bgTint || '#FFF4E8'}; color: ${card.accentColor || '#F07D00'}; border: 1px solid ${card.borderTint || '#FFD8B0'}; display: flex; align-items: center; justify-content: center; font-size: 1.15rem; flex-shrink: 0;">
            <i class="${card.icon || 'fa-solid fa-chart-simple'}"></i>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  emp.kpiCards.forEach(async (card) => {
    const cardEl = document.getElementById(`kpi-card-${card.id}`);
    const valEl = document.getElementById(`kpi-val-${card.id}`);
    const subEl = document.getElementById(`kpi-sub-${card.id}`);

    if (cardEl) {
      cardEl.onclick = () => {
        loadSheetDataJSONP({
          name: card.title,
          docId: card.docId,
          gid: card.gid,
          isProject: true,
          selectedColumns: card.selectedColumns || [],
          kpiFilter: {
            columnName: card.columnName,
            calcType: card.calcType,
            matchValue: card.matchValue
          }
        });
      };
    }

    try {
      const response = await fetchKpiSheetJSONP(card.docId, card.gid);
      const cols = response.table?.cols || [];
      const rows = response.table?.rows || [];
      const targetColLower = card.columnName.toLowerCase().trim();

      let colIdx = cols.findIndex(c => c && (c.label || '').toLowerCase().trim() === targetColLower);
      if (colIdx === -1) {
        colIdx = cols.findIndex(c => c && (c.label || '').toLowerCase().trim().includes(targetColLower));
      }

      let dataStartRow = 0;

      if (colIdx === -1) {
        for (let r = 0; r < Math.min(10, rows.length); r++) {
          if (!rows[r] || !rows[r].c) continue;
          const rowHeaders = rows[r].c.map(c => (c && c.v !== null ? String(c.v).trim().toLowerCase() : ''));
          let idx = rowHeaders.findIndex(h => h === targetColLower || h.includes(targetColLower));
          if (idx !== -1) {
            colIdx = idx;
            dataStartRow = r + 1;
            break;
          }
        }
      }

      if (colIdx === -1) {
        if (valEl) valEl.innerText = 'N/A';
        if (subEl) {
          subEl.style.color = '#dc2626';
          subEl.innerText = `"${card.columnName}" col missing`;
        }
        return;
      }

      let sum = 0;
      let count = 0;

      for (let r = dataStartRow; r < rows.length; r++) {
        if (!rows[r] || !rows[r].c || !rows[r].c[colIdx]) continue;
        const cell = rows[r].c[colIdx];
        const rawVal = cell.v !== null && cell.v !== undefined ? cell.v : cell.f;
        if (rawVal === null || rawVal === undefined || String(rawVal).trim() === '') continue;

        const firstCell = rows[r].c[0] && rows[r].c[0].v ? String(rows[r].c[0].v).toLowerCase().trim() : '';
        if (firstCell === 'total' || firstCell === 'grand total') continue;

        const strVal = String(rawVal).trim();

        if (card.calcType === 'sum') {
          const num = parseFloat(strVal.replace(/[^0-9.-]+/g, ''));
          if (!isNaN(num) && num > 0) {
            sum += num;
          }
        } else if (card.calcType === 'count_match') {
          const expected = String(card.matchValue || '').toLowerCase().trim();
          if (strVal.toLowerCase() === expected || strVal.toLowerCase().includes(expected)) {
            count++;
          }
        } else if (card.calcType === 'count_date') {
          if (isValidDateCell(cell)) {
            count++;
          }
        } else {
          count++;
        }
      }

      const finalResult = card.calcType === 'sum' ? sum : count;
      if (valEl) valEl.innerText = finalResult.toLocaleString('en-IN');

    } catch (err) {
      console.error(`Error loading KPI card (${card.title}):`, err);
      if (valEl) valEl.innerText = 'Err';
      if (subEl) {
        subEl.style.color = '#dc2626';
        subEl.innerText = 'Failed to load';
      }
    }
  });
}

function openEmployeeProfile(emp) {
  activeEmployee = emp;
  renderEmployeeKpiCards(emp);

  // ==================== DELEGATION PENDING NOTIFICATION CHECK ====================
  checkAndDisplayPendingDelegation(emp);

  const loggedInEmpId = sessionStorage.getItem('loggedInEmpId');
  const loggedInUserRole = sessionStorage.getItem('loggedInUserRole');
  const isOwnerOrAdmin = (loggedInUserRole === 'admin') || (loggedInEmpId === emp.id);

  const nameElem = document.getElementById('profile-name');
  const desigElem = document.getElementById('profile-designation');
  const emailElem = document.getElementById('profile-email');
  
  if (nameElem) nameElem.innerText = emp.name;
  if (desigElem) desigElem.innerText = emp.designation;
  if (emailElem) emailElem.innerText = emp.email;
  
  const imgElem = document.getElementById('profile-img');
  if (imgElem) {
    imgElem.src = emp.photo;
    imgElem.onerror = () => { imgElem.src = 'https://via.placeholder.com/120?text=User'; };
  }

  // ==================== DASHBOARDS SECTION ====================
  const dashContainer = document.getElementById('profile-dashboard-container');
  if (dashContainer) {
    dashContainer.innerHTML = ''; 

    if (emp.dashboards && emp.dashboards.length > 0) {
      let html = '<div class="dashboards-grid" style="display: flex; gap: 15px; flex-wrap: wrap;">';
      
      emp.dashboards.forEach(dash => {
        html += `
          <div class="system-card" style="flex: 1; min-width: 280px; margin-bottom: 15px;">
            <div class="system-card-header">
              <div class="system-card-icon" style="background-color: #fff7ed; color: #ea580c;">
                <i class="fa-solid fa-chart-line"></i>
              </div>
              <div class="system-card-info">
                <h3>${escapeHtml(dash.title || 'Dashboard')}</h3>
              </div>
            </div>
            <a href="${escapeHtml(dash.url)}" target="_blank" class="btn-open-system" style="background-color: #e37b0d;">
              <span>Open Dashboard</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </div>
        `;
      });

      html += '</div>';
      dashContainer.innerHTML = html;
      dashContainer.style.display = 'block';

    } else if (emp.dashboard) {
      dashContainer.innerHTML = `
        <div class="system-card">
          <div class="system-card-header">
            <div class="system-card-icon" style="background-color: #fff7ed; color: #ea580c;">
              <i class="fa-solid fa-chart-line"></i>
            </div>
            <div class="system-card-info">
              <h3>${escapeHtml(emp.dashboardTitle || 'Dashboard')}</h3>
              <p>Project Management System</p>
            </div>
          </div>
          <a href="${escapeHtml(emp.dashboard)}" target="_blank" class="btn-open-system" style="background-color: #e37b0d;">
            <span>Open Dashboard</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      `;
      dashContainer.style.display = 'block';
    } else {
      dashContainer.style.display = 'none';
    }
  }

  // ==================== PROJECTS SECTION ====================
  const projectsGrid = document.getElementById('employee-projects-grid');
  const projectBlock = document.getElementById('project-list-block');

  if (projectsGrid && projectBlock) {
    projectsGrid.innerHTML = '';

    if (emp.projects && Array.isArray(emp.projects) && emp.projects.length > 0) {
      projectBlock.style.display = 'block'; 

      emp.projects.forEach(project => {
        project.isProject = true;

        const card = document.createElement('div');
        card.className = 'sheet-card';

        let formBtnHtml = '';
        if (isOwnerOrAdmin && project.formUrl) {
          formBtnHtml = `
            <a href="${escapeHtml(project.formUrl)}" target="_blank" class="btn-action btn-open-form" title="Open Google Form">
              <i class="fa-solid fa-pen-to-square"></i> Open Form
            </a>
          `;
        }

        card.innerHTML = `
          <div class="sheet-card-title">
            <i class="fa-solid fa-folder-closed" style="color: #0284c7;"></i>
            <h4>${escapeHtml(project.name)}</h4>
          </div>
          <div class="sheet-card-actions">
            <button class="btn-action btn-view-sheet">
              <i class="fa-solid fa-table"></i> View Data
            </button>
            ${formBtnHtml}
          </div>
        `;

        const viewDataBtn = card.querySelector('.btn-view-sheet');
        if (viewDataBtn) {
          viewDataBtn.onclick = () => loadSheetDataJSONP(project);
        }

        projectsGrid.appendChild(card);
      });
    } else {
      projectBlock.style.display = 'none'; 
    }
  }

  // ==================== SHEETS SECTION ====================
  const sheetsGrid = document.getElementById('employee-sheets-grid');
  if (sheetsGrid) {
    sheetsGrid.innerHTML = '';

    renderEmployeeMISCard(emp.name);

    if (emp.sheets && Array.isArray(emp.sheets)) {
      emp.sheets.forEach(sheet => {
        sheet.isProject = false;

        const card = document.createElement('div');
        card.className = 'sheet-card';

        let formBtnHtml = '';
        if (isOwnerOrAdmin && sheet.formUrl) {
          formBtnHtml = `
            <a href="${escapeHtml(sheet.formUrl)}" target="_blank" class="btn-action btn-open-form" title="Open Google Form">
              <i class="fa-solid fa-pen-to-square"></i> Open Form
            </a>
          `;
        }

        card.innerHTML = `
          <div class="sheet-card-title">
            <i class="fa-solid fa-file-excel"></i>
            <h4>${escapeHtml(sheet.name)}</h4>
          </div>
          <div class="sheet-card-actions">
            <button class="btn-action btn-view-sheet">
              <i class="fa-solid fa-table"></i> View Data
            </button>
            ${formBtnHtml}
          </div>
        `;

        const viewDataBtn = card.querySelector('.btn-view-sheet');
        if (viewDataBtn) {
          viewDataBtn.onclick = () => loadSheetDataJSONP(sheet);
        }

        sheetsGrid.appendChild(card);
      });
    }
  }

  document.querySelectorAll('.content-view').forEach(v => v.classList.remove('active'));
  const profView = document.getElementById('profile-view');
  if (profView) profView.classList.add('active');
}

// ==================== DELEGATION PENDING NOTIFICATION ENGINE ====================
function checkAndDisplayPendingDelegation(emp) {
  const container = document.getElementById('delegation-alert-container');
  if (!container) return;

  container.innerHTML = '';
  container.style.display = 'none';

  if (!emp) return;

  const allSheets = [...(emp.sheets || []), ...(emp.projects || [])];
  const delegationSheet = allSheets.find(s => 
    s.name && (s.name.toLowerCase().includes('delegation sheet') || s.name.toLowerCase().includes('delegation score'))
  );

  if (!delegationSheet || !delegationSheet.docId || !delegationSheet.gid) {
    return;
  }

  currentDelegationSheet = delegationSheet;

  const oldScript = document.getElementById('delegation-pending-jsonp-script');
  if (oldScript) oldScript.remove();

  const script = document.createElement('script');
  script.id = 'delegation-pending-jsonp-script';
  script.src = `https://docs.google.com/spreadsheets/d/${delegationSheet.docId}/gviz/tq?gid=${delegationSheet.gid}&headers=1&tqx=responseHandler:handlePendingDelegationResponse`;
  
  script.onerror = function() {
    console.warn("Delegation sheet check failed.");
  };

  document.body.appendChild(script);
}

window.handlePendingDelegationResponse = function(response) {
  const scriptTag = document.getElementById('delegation-pending-jsonp-script');
  if (scriptTag) scriptTag.remove();

  const container = document.getElementById('delegation-alert-container');
  if (!container || !activeEmployee) return;

  if (!response || response.status === 'error' || !response.table) {
    return;
  }

  const table = response.table;
  const cols = (table.cols || []).map(c => (c ? (c.label || c.id || '').trim().toLowerCase() : ''));
  const rows = table.rows || [];

  const nameIdx = cols.findIndex(c => c === 'name' || c === 'employee name');
  const taskIdx = cols.findIndex(c => c === 'task');
  const statusIdx = cols.findIndex(c => c === 'status');
  const targetDateIdx = cols.findIndex(c => c === 'actual completion date' || c === 'first date');

  if (nameIdx === -1 || statusIdx === -1) return;

  const fullName = activeEmployee.name.toLowerCase().trim();
  const firstName = fullName.split(' ')[0];

  const pendingTasks = [];

  rows.forEach(r => {
    if (!r.c) return;

    const nameCell = r.c[nameIdx];
    const nameVal = String(nameCell?.v || nameCell?.f || '').toLowerCase().trim();

    if (nameVal && (nameVal.includes(fullName) || nameVal.includes(firstName))) {
      const statusCell = r.c[statusIdx];
      const statusVal = String(statusCell?.v || statusCell?.f || '').trim();
      const statusLower = statusVal.toLowerCase();

      if (statusLower === 'pending') {
        const taskName = taskIdx !== -1 ? String(r.c[taskIdx]?.v || r.c[taskIdx]?.f || 'No task title').trim() : 'Delegated Task';
        
        let formattedDate = '';
        if (targetDateIdx !== -1 && r.c[targetDateIdx]) {
          const rawDateCell = r.c[targetDateIdx];
          if (rawDateCell.f) {
            formattedDate = rawDateCell.f;
          } else if (rawDateCell.v) {
            const parsed = parseGvizDate(rawDateCell);
            if (parsed) {
              formattedDate = parsed.toLocaleDateString('en-GB');
            } else {
              formattedDate = String(rawDateCell.v);
            }
          }
        }

        pendingTasks.push({
          task: taskName,
          status: statusVal,
          date: formattedDate
        });
      }
    }
  });

  let pendingCount = 0;
  let completedCount = 0;

  rows.forEach(r => {
    if (!r.c) return;

    const nameCell = r.c[nameIdx];
    const nameVal = String(nameCell?.v || nameCell?.f || '').toLowerCase().trim();

    if (nameVal && (nameVal.includes(fullName) || nameVal.includes(firstName))) {
      const statusCell = r.c[statusIdx];
      const statusLower = String(statusCell?.v || statusCell?.f || '').trim().toLowerCase();

      if (statusLower === 'pending') pendingCount++;
      else if (statusLower === 'completed') completedCount++;
    }
  });

  if (typeof renderDelegationPie === 'function') {
    renderDelegationPie(pendingCount, completedCount);
  }

  if (pendingTasks.length > 0) {
    let taskListHtml = pendingTasks.slice(0, 5).map(item => `
      <li>
        <strong>${escapeHtml(item.task)}</strong> 
        ${item.date ? `<span class="delegation-date-tag">(${escapeHtml(item.date)})</span>` : ''} 
- <span class="delegation-status-tag">${escapeHtml(item.status)}</span>
      </li>
    `).join('');

    if (pendingTasks.length > 5) {
      taskListHtml += `<li style="list-style: none; color: #64748b; font-weight: 600; margin-top: 4px;">+ ${pendingTasks.length - 5} more pending tasks...</li>`;
    }

    container.innerHTML = `
      <div class="delegation-alert">
        <div class="delegation-alert-content">
          <div class="delegation-alert-header">
            <h4>
              Delegation Pending Tasks
              <span class="delegation-alert-badge">${pendingTasks.length} Pending</span>
            </h4>
          </div>
         <p>Please inform the EA once your task is completed.</p>
          <ul class="delegation-alert-list">
            ${taskListHtml}
          </ul>
          <button type="button" class="delegation-view-btn" id="btn-open-delegation-modal">
            <i class="fa-solid fa-table"></i> View Delegation Sheet
          </button>
        </div>
      </div>
    `;

    container.style.display = 'block';

    const openBtn = document.getElementById('btn-open-delegation-modal');
    if (openBtn && currentDelegationSheet) {
      openBtn.onclick = () => loadSheetDataJSONP(currentDelegationSheet);
    }
  } else {
    container.style.display = 'none';
  }
};

window.handleGvizResponse = function(response) {
  const scriptTag = document.getElementById('jsonp-gviz-script');
  if (scriptTag) scriptTag.remove();

  const loader = document.getElementById('modal-loader');
  const container = document.getElementById('modal-table-container');
  const toolbar = document.getElementById('modal-toolbar');

  if (loader) loader.style.display = 'none';
  if (!container) return;

  if (!response || response.status === 'error') {
    const errorMsg = response?.errors?.[0]?.detailed_message || "Access denied or Sheet Not Shared publicly.";
    container.innerHTML = `
      <div style="text-align:center; padding: 30px; color:#ef4444;">
        <i class="fa-solid fa-triangle-exclamation" style="font-size:2rem; margin-bottom:10px;"></i>
        <p><strong>Error Loading Sheet:</strong> ${escapeHtml(errorMsg)}</p>
      </div>`;
    return;
  }

  const table = response.table;
  if (!table || !table.cols) {
    container.innerHTML = `<p style="text-align:center; padding:20px;">No data structure found in sheet.</p>`;
    return;
  }

  const allHeaders = table.cols.map(c => c ? (c.label || c.id || '').trim() : '');
  const rows = table.rows || [];

  let filteredRows = [];
  const isProjectSheet = currentActiveSheet && currentActiveSheet.isProject === true;
  const sheetNameLowerForAccess = currentActiveSheet ? currentActiveSheet.name.toLowerCase() : '';

  const isAccountsAllExpensesView =
    activeEmployee &&
    activeEmployee.id === 'accounts-team' &&
    (
      sheetNameLowerForAccess.includes('site expenses') ||
      sheetNameLowerForAccess.includes('office expenses') ||
      sheetNameLowerForAccess.includes('petrol allowance')
    );

  if (isProjectSheet || isAccountsAllExpensesView) {
    filteredRows = rows;
  } else {
    const firstName = activeEmployee ? activeEmployee.name.split(' ')[0].toLowerCase() : '';
    const fullName = activeEmployee ? activeEmployee.name.toLowerCase() : '';

    const ignoreHeaders = [
      'approved from', 'approved by', 'paid to', 'debit to (worker name)', 
      'required from (person name)', 'name of colleague work handover', 
      'reporting to', 'required from', 'mention others employee name'
    ];

    const targetOwnerIndices = [];
    allHeaders.forEach((header, idx) => {
      const headerLower = header.toLowerCase().trim();
      const shouldIgnore = ignoreHeaders.some(ig => headerLower.includes(ig));
      if (!shouldIgnore) targetOwnerIndices.push(idx);
    });
    
    filteredRows = rows.filter(r => {
      if (!r.c) return false;

      const empNameIdx = allHeaders.findIndex(h => {
        const hLower = h.toLowerCase().trim();
        return hLower === 'employee name' || hLower === 'name' || hLower === 'designer' || hLower === 'project site visitor'|| hLower === 'aispl-project head'|| hLower === 'doer';
      });

      if (empNameIdx !== -1) {
        const cell = r.c[empNameIdx];
        if (!cell || cell.v === null || cell.v === undefined) return false;
        const val = String(cell.v).toLowerCase().trim();
        return val.includes(fullName) || val.includes(firstName);
      }

      return targetOwnerIndices.some(idx => {
        const cell = r.c[idx];
        if (!cell || cell.v === null || cell.v === undefined) return false;
        const val = String(cell.v).toLowerCase().trim();
        return val.includes(fullName);
      });
    });
  }

  // ==================== KPI CARD SPECIFIC ROW FILTERING ====================
  if (currentActiveSheet && currentActiveSheet.kpiFilter) {
    const { columnName, calcType, matchValue } = currentActiveSheet.kpiFilter;
    const targetColLower = columnName.toLowerCase().trim();

    let kpiColIdx = allHeaders.findIndex(h => h.toLowerCase().trim() === targetColLower);
    if (kpiColIdx === -1) {
      kpiColIdx = allHeaders.findIndex(h => h.toLowerCase().trim().includes(targetColLower));
    }

    if (kpiColIdx !== -1) {
      filteredRows = filteredRows.filter(r => {
        if (!r.c || !r.c[kpiColIdx]) return false;
        const cell = r.c[kpiColIdx];
        const rawVal = cell.v !== null && cell.v !== undefined ? cell.v : cell.f;
        if (rawVal === null || rawVal === undefined || String(rawVal).trim() === '') return false;

        const firstCell = r.c[0] && r.c[0].v ? String(r.c[0].v).toLowerCase().trim() : '';
        if (firstCell === 'total' || firstCell === 'grand total') return false;

        const strVal = String(rawVal).trim();

        if (calcType === 'sum') {
          // Follow Up: Fakt 0 peksha motha number aslele records dakhva
          const num = parseFloat(strVal.replace(/[^0-9.-]+/g, ''));
          return !isNaN(num) && num > 0;
        } else if (calcType === 'count_match') {
          // Hot Leads: Fakt "Hot" leads dakhva
          const expected = String(matchValue || '').toLowerCase().trim();
          return strVal.toLowerCase() === expected || strVal.toLowerCase().includes(expected);
        } else if (calcType === 'count_date') {
          // Cold Calling: Fakt Call Date madhe date aslele records dakhva
          return isValidDateCell(cell);
        }
        return true;
      });
    }
  }

  if (filteredRows.length === 0) {
    if (toolbar) toolbar.style.display = 'none';
    renderExpenseFilterControls(false);
    renderStageFilterDropdown(false, [], []);
    container.innerHTML = `
      <div style="text-align:center; padding: 35px; color:#64748b;">
        <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; margin-bottom: 12px; color: #cbd5e1;"></i>
        <p>No matching records found for <strong>${escapeHtml(currentActiveSheet?.name || '')}</strong>.</p>
      </div>`;
    return;
  }

  const datePriorityHeaders = [
    'call date',
    'follow up date',
    'date',
    'timestamp',
    'first date',
    'start date of leave',
    'extra work date',
    'compensatory off date',
    'planned'
  ];

  let dateColIdx = -1;
  for (const targetHeader of datePriorityHeaders) {
    dateColIdx = allHeaders.findIndex(h => h.toLowerCase().trim() === targetHeader);
    if (dateColIdx !== -1) break;
  }

  if (dateColIdx === -1) {
    dateColIdx = allHeaders.findIndex(h => h.toLowerCase().includes('date'));
  }

  if (dateColIdx !== -1) {
    filteredRows.sort((a, b) => {
      const dateA = parseGvizDate(a.c ? a.c[dateColIdx] : null);
      const dateB = parseGvizDate(b.c ? b.c[dateColIdx] : null);
      const timeA = dateA && !isNaN(dateA.getTime()) ? dateA.getTime() : -Infinity;
      const timeB = dateB && !isNaN(dateB.getTime()) ? dateB.getTime() : -Infinity;
      return timeB - timeA; // Descending (Newest first)
    });
  }

  if (toolbar) toolbar.style.display = 'flex';

  const countValElem = document.getElementById('count-val');
  const amountValElem = document.getElementById('amount-val');
  const totalAmountBox = document.getElementById('stat-total-amount');
  const totalCountBox = countValElem ? countValElem.parentElement : null;

  const sheetNameLower = currentActiveSheet ? currentActiveSheet.name.toLowerCase() : '';
  const isSiteOrOfficeExpense = sheetNameLower.includes('site expenses') || sheetNameLower.includes('office expenses');

  if (isSiteOrOfficeExpense) {
    if (totalCountBox) totalCountBox.style.display = 'none';
    if (totalAmountBox) totalAmountBox.style.display = 'none';
  } else {
    if (totalCountBox) totalCountBox.style.display = '';
    if (countValElem) countValElem.innerText = filteredRows.length;

    if (sheetNameLower.includes('petrol expenses') || isRegisteredLeadSheet(currentActiveSheet)) {
      const amountColIdx = allHeaders.findIndex(h => {
        const hl = h.toLowerCase().trim();
        return hl === 'amount' || hl === 'quoted amount';
      });
      if (amountColIdx !== -1) {
        const totalAmount = filteredRows.reduce((sum, r) => {
          const cell = r.c ? r.c[amountColIdx] : null;
          if (!cell || cell.v === null || cell.v === undefined) return sum;
          const numVal = parseFloat(String(cell.f || cell.v).replace(/[^0-9.-]+/g, ''));
          return sum + (isNaN(numVal) ? 0 : numVal);
        }, 0);

        if (amountValElem) {
          amountValElem.innerText = totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        if (totalAmountBox) totalAmountBox.style.display = 'inline-block';
      } else if (totalAmountBox) {
        totalAmountBox.style.display = 'none';
      }
    } else if (totalAmountBox) {
      totalAmountBox.style.display = 'none';
    }
  }

  const selectedColsConfig = currentActiveSheet?.selectedColumns || [];
  let targetIndices = [];
  let displayHeaders = [];

  if (selectedColsConfig.length > 0) {
    selectedColsConfig.forEach(sc => {
      const idx = allHeaders.findIndex(h => h.toLowerCase() === sc.trim().toLowerCase());
      if (idx !== -1) {
        targetIndices.push(idx);
        displayHeaders.push(allHeaders[idx]);
      }
    });
  }

  if (targetIndices.length === 0) {
    targetIndices = allHeaders.map((_, i) => i);
    displayHeaders = allHeaders.map((h, i) => h || `Column ${i + 1}`);
  }

  renderModalTable(displayHeaders, filteredRows, targetIndices, container);

  renderExpenseFilterControls(isExpenseOrPetrolSheet(currentActiveSheet));
  renderStageFilterDropdown(isRegisteredLeadSheet(currentActiveSheet), filteredRows, allHeaders);
};

function loadSheetDataJSONP(sheet) {
  currentActiveSheet = sheet;

  const modal = document.getElementById('sheet-modal');
  const title = document.getElementById('modal-sheet-title');
  const subtitle = document.getElementById('modal-sheet-subtitle');
  const loader = document.getElementById('modal-loader');
  const container = document.getElementById('modal-table-container');
  const toolbar = document.getElementById('modal-toolbar');
  const tableSearchInput = document.getElementById('table-search-input');

  if (title) title.innerText = sheet.name;
  if (loader) loader.style.display = 'block';
  if (container) container.innerHTML = '';
  if (toolbar) toolbar.style.display = 'none';
  if (tableSearchInput) tableSearchInput.value = '';
  renderExpenseFilterControls(false);
  renderStageFilterDropdown(false, [], []);

  
  if (modal) modal.classList.add('show');

  const oldScript = document.getElementById('jsonp-gviz-script');
  if (oldScript) oldScript.remove();

  const script = document.createElement('script');
  script.id = 'jsonp-gviz-script';
  script.src = `https://docs.google.com/spreadsheets/d/${sheet.docId}/gviz/tq?gid=${sheet.gid}&headers=1&tqx=responseHandler:handleGvizResponse`;

  script.onerror = function() {
    if (loader) loader.style.display = 'none';
    if (container) {
      container.innerHTML = `
        <div style="text-align:center; padding: 30px; color:#ef4444;">
          <p><strong>Failed to reach Google Sheet. Please check your internet connection.</strong></p>
        </div>`;
    }
  };

  document.body.appendChild(script);
}

function renderModalTable(headers, rows, indices, container) {
  let html = `<div class="table-responsive-wrapper">
                <table class="custom-data-table" id="active-modal-table" style="min-width: max-content; width: 100%; border-collapse: collapse;">
                  <thead><tr>`;
  
  headers.forEach(h => {
    html += `<th style="white-space: nowrap;">${escapeHtml(h)}</th>`;
  });
  html += `</tr></thead><tbody>`;

  rows.forEach(r => {
    html += `<tr>`;
    indices.forEach(idx => {
      const cell = r.c ? r.c[idx] : null;
      const val = cell && cell.f ? cell.f : (cell && cell.v !== null && cell.v !== undefined ? cell.v : '');
      const strVal = String(val);

      const urlRegex = /(https?:\/\/[^\s,]+)/g;
      const matches = strVal.match(urlRegex);

      if (matches && matches.length > 0) {
        let linksHtml = matches.map((url, index) => {
          const cleanUrl = url.replace(/[,.]$/, '');
          const label = matches.length > 1 ? `Open Link ${index + 1}` : 'Open Link';
          
          return `<a href="${escapeHtml(cleanUrl)}" target="_blank" style="color:#f38b1c; font-weight:600; margin-right: 8px; display: inline-block; white-space: nowrap;">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> ${label}
                  </a>`;
        }).join(' ');

        html += `<td style="white-space: nowrap;">${linksHtml}</td>`;
      } else {
        html += `<td style="white-space: nowrap; max-width: 300px; overflow: hidden; text-overflow: ellipsis;" title="${escapeHtml(strVal)}">${escapeHtml(strVal)}</td>`;
      }
    });
    html += `</tr>`;
  });

  html += `</tbody></table></div>`;
  container.innerHTML = html;
}

function setupTableSearch() {
  const tableSearchInput = document.getElementById('table-search-input');
  if (!tableSearchInput) return;

  tableSearchInput.addEventListener('input', () => {
    applyAllModalFilters();
  });
}

function isExpenseOrPetrolSheet(sheet) {
  if (!sheet || !sheet.name) return false;
  const name = sheet.name.toLowerCase();
  return (
    name.includes('site expenses') ||
    name.includes('office expenses') ||
    name.includes('petrol allowance') ||
    name.includes('office allowance')
  );
}

function isRegisteredLeadSheet(sheet) {
  if (!sheet || !sheet.name) return false;
  return sheet.name.toLowerCase().includes('registered lead');
}

function renderStageFilterDropdown(show, rows, allHeaders) {
  const toolbar = document.getElementById('modal-toolbar');
  if (!toolbar) return;

  const existing = document.getElementById('stage-filter-bar');
  if (existing) existing.remove();

  if (!show) return;

  const stageIdx = allHeaders.findIndex(h => h.toLowerCase().trim() === 'stage');
  if (stageIdx === -1) return;

  // Unique Stages kaadha
  const uniqueStages = [...new Set(
    rows
      .map(r => {
        const cell = r.c ? r.c[stageIdx] : null;
        return cell ? String(cell.f || cell.v || '').trim() : '';
      })
      .filter(val => val !== '')
  )].sort();

  const bar = document.createElement('div');
  bar.id = 'stage-filter-bar';
  bar.style.cssText = 'display: flex; align-items: center; gap: 8px; margin-left: auto; flex-wrap: wrap;';
  bar.innerHTML = `
    <label for="filter-stage-select" style="font-size: 0.85rem; font-weight: 600; color: #334155;">Stage:</label>
    <select id="filter-stage-select" style="padding: 6px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.85rem; background: #fff; color: #1e293b; cursor: pointer;">
      <option value="">All Stages</option>
      ${uniqueStages.map(stage => `<option value="${escapeHtml(stage)}">${escapeHtml(stage)}</option>`).join('')}
    </select>
  `;

  toolbar.appendChild(bar);

  document.getElementById('filter-stage-select').addEventListener('change', applyAllModalFilters);
}

function renderExpenseFilterControls(show) {
  const toolbar = document.getElementById('modal-toolbar');
  if (!toolbar) return;

  const existingControls = document.getElementById('expense-filter-export-bar');
  if (existingControls) existingControls.remove();

  if (!show) return;

  const filterBar = document.createElement('div');
  filterBar.id = 'expense-filter-export-bar';

  filterBar.innerHTML = `
    <div class="expense-date-group">
      <div class="date-field">
        <label for="filter-start-date">From:</label>
        <input type="date" id="filter-start-date">
      </div>
      <div class="date-field">
        <label for="filter-end-date">To:</label>
        <input type="date" id="filter-end-date">
      </div>
      <button type="button" id="btn-reset-date-filter">
        <i class="fa-solid fa-rotate-left"></i> Reset
      </button>
    </div>
    <button type="button" id="btn-export-excel">
      <i class="fa-solid fa-file-excel"></i> Export to Excel
    </button>
  `;

  toolbar.appendChild(filterBar);

  document.getElementById('filter-start-date').addEventListener('change', applyAllModalFilters);
  document.getElementById('filter-end-date').addEventListener('change', applyAllModalFilters);

  document.getElementById('btn-reset-date-filter').addEventListener('click', () => {
    document.getElementById('filter-start-date').value = '';
    document.getElementById('filter-end-date').value = '';
    const searchInput = document.getElementById('table-search-input');
    if (searchInput) searchInput.value = '';
    applyAllModalFilters();
  });

  document.getElementById('btn-export-excel').addEventListener('click', exportFilteredTableToExcel);
}

function applyAllModalFilters() {
  const table = document.getElementById('active-modal-table');
  if (!table) return;

  const searchInput = document.getElementById('table-search-input');
  const startInput = document.getElementById('filter-start-date');
  const endInput = document.getElementById('filter-end-date');
  const stageSelect = document.getElementById('filter-stage-select');

  const textFilter = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const startDateVal = startInput && startInput.value ? new Date(startInput.value + 'T00:00:00') : null;
  const endDateVal = endInput && endInput.value ? new Date(endInput.value + 'T23:59:59') : null;
  const stageFilter = stageSelect ? stageSelect.value.toLowerCase().trim() : '';

  const isFilterActive = Boolean(textFilter || startDateVal || endDateVal || stageFilter);

  const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.toLowerCase().trim());
  const dateIdx = headers.indexOf('date');
  const stageIdx = headers.indexOf('stage');
  const amountIdx = headers.findIndex(h => h === 'amount' || h === 'quoted amount');

  const rows = table.querySelectorAll('tbody tr');
  let visibleCount = 0;
  let visibleAmount = 0;

  rows.forEach(row => {
    const rowText = row.textContent.toLowerCase();
    const matchesText = !textFilter || rowText.includes(textFilter);

    let matchesStage = true;
    if (stageFilter && stageIdx !== -1) {
      const stageText = (row.children[stageIdx]?.textContent || '').toLowerCase().trim();
      matchesStage = stageText === stageFilter;
    }

    let matchesDate = true;
    if ((startDateVal || endDateVal) && dateIdx !== -1) {
      const dateText = row.children[dateIdx]?.textContent.trim() || '';
      const rowDate = parseGvizDate({ v: dateText, f: dateText });

      if (rowDate && !isNaN(rowDate.getTime())) {
        if (startDateVal && rowDate < startDateVal) matchesDate = false;
        if (endDateVal && rowDate > endDateVal) matchesDate = false;
      } else {
        matchesDate = false;
      }
    }

    const isVisible = matchesText && matchesStage && matchesDate;
    row.style.display = isVisible ? '' : 'none';

    if (isVisible) {
      visibleCount++;
      if (amountIdx !== -1) {
        const cellText = row.children[amountIdx]?.textContent || '';
        const num = parseFloat(cellText.replace(/[^0-9.-]+/g, ''));
        if (!isNaN(num)) visibleAmount += num;
      }
    }
  });

  const countValElem = document.getElementById('count-val');
  const amountValElem = document.getElementById('amount-val');
  const totalAmountBox = document.getElementById('stat-total-amount');
  const totalCountBox = countValElem ? countValElem.parentElement : null;

  const sheetNameLower = currentActiveSheet ? currentActiveSheet.name.toLowerCase() : '';
  const isSiteOrOfficeExpense = sheetNameLower.includes('site expenses') || sheetNameLower.includes('office expenses');

  if (isSiteOrOfficeExpense) {
    if (isFilterActive) {
      if (totalCountBox) totalCountBox.style.display = '';
      if (countValElem) countValElem.innerText = visibleCount;

      if (amountIdx !== -1) {
        if (totalAmountBox) totalAmountBox.style.display = 'inline-block';
        if (amountValElem) {
          amountValElem.innerText = visibleAmount.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          });
        }
      }
    } else {
      if (totalCountBox) totalCountBox.style.display = 'none';
      if (totalAmountBox) totalAmountBox.style.display = 'none';
    }
  } else {
    if (countValElem) countValElem.innerText = visibleCount;
    if (amountValElem && amountIdx !== -1) {
      if (totalAmountBox) totalAmountBox.style.display = 'inline-block';
      amountValElem.innerText = visibleAmount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }
  }
}

function exportFilteredTableToExcel() {
  const table = document.getElementById('active-modal-table');
  if (!table) return;

  if (typeof XLSX === 'undefined') {
    alert('Excel export library (XLSX) is not loaded. Please include SheetJS in your HTML.');
    return;
  }

  const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
  const visibleRows = Array.from(table.querySelectorAll('tbody tr')).filter(
    row => row.style.display !== 'none'
  );

  if (visibleRows.length === 0) {
    alert('No records found for the selected date range to export.');
    return;
  }

  const excelData = [headers];

  visibleRows.forEach(row => {
    const rowData = Array.from(row.children).map(td => {
      const anchor = td.querySelector('a');
      if (anchor && anchor.href) {
        return anchor.href;
      }
      const text = td.textContent.trim();
      const cleanNum = text.replace(/,/g, '');
      if (cleanNum !== '' && !isNaN(cleanNum) && !text.includes('/') && !text.includes('-')) {
        return parseFloat(cleanNum);
      }
      return text;
    });
    excelData.push(rowData);
  });

  const worksheet = XLSX.utils.aoa_to_sheet(excelData);

  worksheet['!cols'] = headers.map((h, i) => {
    const maxLen = Math.max(
      h.length,
      ...excelData.slice(1).map(r => String(r[i] || '').length)
    );
    return { wch: Math.min(maxLen + 4, 45) };
  });

  const workbook = XLSX.utils.book_new();
  const sheetName = (currentActiveSheet?.name || 'Expenses').slice(0, 31);
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  const empSlug = (activeEmployee?.name || 'Employee').replace(/\s+/g, '_');
  const sheetSlug = (currentActiveSheet?.name || 'Expenses').replace(/\s+/g, '_');
  const startVal = document.getElementById('filter-start-date')?.value || 'All';
  const endVal = document.getElementById('filter-end-date')?.value || 'All';
  const fileName = `${empSlug}_${sheetSlug}_${startVal}_to_${endVal}.xlsx`;

  XLSX.writeFile(workbook, fileName);
}

function setupModalEvents() {
  const modal = document.getElementById('sheet-modal');
  const closeBtn = document.getElementById('close-modal-x');

  const closeModal = () => {
    if (modal) modal.classList.remove('show');
    const scriptTag = document.getElementById('jsonp-gviz-script');
    if (scriptTag) scriptTag.remove();
    const misScript = document.getElementById('mis-jsonp-script');
    if (misScript) misScript.remove();
    const container = document.getElementById('modal-table-container');
    if (container) container.innerHTML = '';
    renderExpenseFilterControls(false);
  };

  if (closeBtn) closeBtn.onclick = closeModal;

  window.onclick = (event) => {
    if (event.target === modal) closeModal();
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      const modal = document.getElementById('sheet-modal');
      if (modal && modal.classList.contains('show')) {
        closeModal();
      }
      const activePopups = document.querySelectorAll('.image-popup.show, .popup.show, .modal.show');
      activePopups.forEach(popup => {
        popup.classList.remove('show');
      });
    }
  });
}

const SHEET_CONFIG = {
  airlife: {
    sheetId: '1mdlwmrJtiK4UgtWRGXhnV4ooIu9ZKOq4upgm7V8DbQg',
    gid: '0',
    selectedColumns: [0, 1, 3, 4, 5] 
  },
  airtech: {
    sheetId: '18HE85rKQRsC70A37F6c1LCFSzCGpme3v_tceQMC3BxY',
    gid: '0',
    selectedColumns: [1, 2, 3, 4, 5] 
  },
  checklist: {
    sheetId: '1m_P5_eP9FvD9eaYvanmLlV833cscTvk2xJk_c39cbZw',
    gid: '2092959791',
    selectedColumns: [1, 5, 6, 7] 
  }
};

let currentTab = 'airlife';

function switchTab(event, tabKey) {
  currentTab = tabKey;

  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  if (event && event.target) {
    event.target.classList.add('active');
  }
  
  loadSheetDataPC(tabKey);
}

window.handlePCGvizResponse = function(response) {
  const scriptTag = document.getElementById('pc-jsonp-script');
  if (scriptTag) scriptTag.remove();

  const spinner = document.getElementById('loading-spinner');
  const table = document.getElementById('data-table');
  const thead = document.getElementById('table-head');
  const tbody = document.getElementById('table-body');

  const config = SHEET_CONFIG[currentTab];

  if (!response || response.status === 'error') {
    const errorMsg = response?.errors?.[0]?.detailed_message || "Access Denied or Sheet is Private.";
    if (spinner) spinner.innerText = 'Error loading sheet: ' + errorMsg;
    return;
  }

  const cols = response.table ? response.table.cols : [];
  const rows = response.table ? response.table.rows : [];

  if (thead) {
    thead.innerHTML = '<tr>' + 
      config.selectedColumns.map(colIndex => {
        const label = cols[colIndex] ? (cols[colIndex].label || `Col ${colIndex + 1}`) : '';
        return `<th>${escapeHtml(label)}</th>`;
      }).join('') + 
      '</tr>';
  }

  if (tbody) {
    tbody.innerHTML = '';
    const fragment = document.createDocumentFragment();

    rows.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = config.selectedColumns.map(colIndex => {
        const cell = row.c ? row.c[colIndex] : null;
        const cellValue = cell ? (cell.f || (cell.v !== null && cell.v !== undefined ? cell.v : '')) : '';
        return `<td>${escapeHtml(String(cellValue))}</td>`;
      }).join('');
      fragment.appendChild(tr);
    });

    tbody.appendChild(fragment);
  }

  if (spinner) spinner.style.display = 'none';
  if (table) table.style.display = 'table';
};

function loadSheetDataPC(tabKey) {
  currentTab = tabKey;
  const config = SHEET_CONFIG[tabKey];
  const spinner = document.getElementById('loading-spinner');
  const table = document.getElementById('data-table');

  if (!config) return;

  if (spinner) {
    spinner.style.display = 'block';
    spinner.innerText = 'Loading...';
  }
  if (table) table.style.display = 'none';

  const oldScript = document.getElementById('pc-jsonp-script');
  if (oldScript) oldScript.remove();

  const script = document.createElement('script');
  script.id = 'pc-jsonp-script';
  script.src = `https://docs.google.com/spreadsheets/d/${config.sheetId}/gviz/tq?gid=${config.gid}&headers=1&tqx=responseHandler:handlePCGvizResponse`;

  script.onerror = function() {
    if (spinner) {
      spinner.innerText = 'Error: Failed to fetch sheet. Check your internet or Sheet Link.';
    }
  };

  document.body.appendChild(script);
}

function escapeHtml(str) {
  return (str || '')
    .toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function parseGvizDate(cell) {
  if (!cell) return null;

  // 1. Google Sheets gviz Date(YYYY, M, D, ...) format
  if (typeof cell.v === 'string' && cell.v.startsWith('Date(')) {
    const parts = cell.v.match(/\d+/g);
    if (parts && parts.length >= 3) {
      return new Date(
        parseInt(parts[0], 10),
        parseInt(parts[1], 10),
        parseInt(parts[2], 10),
        parts[3] ? parseInt(parts[3], 10) : 0,
        parts[4] ? parseInt(parts[4], 10) : 0,
        parts[5] ? parseInt(parts[5], 10) : 0
      );
    }
  }

  if (cell.v instanceof Date && !isNaN(cell.v.getTime())) return cell.v;

  const valStr = String(cell.f || cell.v || '').trim();
  if (!valStr) return null;

  // 2. DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY (with optional time)
  const ddmmyyyy = valStr.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
  if (ddmmyyyy) {
    let year = parseInt(ddmmyyyy[3], 10);
    if (year < 100) year += 2000;
    return new Date(
      year,
      parseInt(ddmmyyyy[2], 10) - 1,
      parseInt(ddmmyyyy[1], 10),
      ddmmyyyy[4] ? parseInt(ddmmyyyy[4], 10) : 0,
      ddmmyyyy[5] ? parseInt(ddmmyyyy[5], 10) : 0,
      ddmmyyyy[6] ? parseInt(ddmmyyyy[6], 10) : 0
    );
  }

  // 3. YYYY-MM-DD (with optional time)
  const yyyymmdd = valStr.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
  if (yyyymmdd) {
    return new Date(
      parseInt(yyyymmdd[1], 10),
      parseInt(yyyymmdd[2], 10) - 1,
      parseInt(yyyymmdd[3], 10),
      yyyymmdd[4] ? parseInt(yyyymmdd[4], 10) : 0,
      yyyymmdd[5] ? parseInt(yyyymmdd[5], 10) : 0,
      yyyymmdd[6] ? parseInt(yyyymmdd[6], 10) : 0
    );
  }

  const parsed = Date.parse(valStr);
  if (!isNaN(parsed)) return new Date(parsed);

  return null;
}

document.addEventListener("DOMContentLoaded", function () {
  if (typeof renderEmployees === 'function') {
    renderEmployees();
  } else if (typeof initEmployeePage === 'function') {
    initEmployeePage();
  }
});

function logout() {
  sessionStorage.clear();
  window.location.href = 'login.html';
}

 function toggleNav() {
    document.getElementById('topnav').classList.toggle('open');
  }

document.addEventListener('DOMContentLoaded', () => {
  const dateElem = document.getElementById('current-date-display');
  if (dateElem) {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    dateElem.innerText = new Date().toLocaleDateString('en-US', options);
  }
});

const yearElem = document.getElementById("year");
if (yearElem) {
  yearElem.textContent = new Date().getFullYear();
}

// ==================== MIS SCORING REGISTRY & FUNCTIONS ====================
const misSheetGidRegistry = {
  "lokesh katariya": "1220193515",
};

const MIS_SPREADSHEET_ID = "1V9R9rJ848xIzODTdFZ4f_-OJpZMNbIqpYhX_9WNLJbM";

function getEmployeeMISGid(empName) {
  if (!empName) return null;
  const nameLower = empName.toLowerCase().trim();

  if (misSheetGidRegistry[nameLower]) {
    return misSheetGidRegistry[nameLower];
  }

  for (const [key, gid] of Object.entries(misSheetGidRegistry)) {
    if (nameLower.includes(key) || key.includes(nameLower)) {
      return gid;
    }
  }
  return null;
}

function renderEmployeeMISCard(empName) {
  const sheetsGrid = document.getElementById('employee-sheets-grid');
  if (!sheetsGrid) return;

  const existingCard = document.getElementById('dynamic-mis-card');
  if (existingCard) existingCard.remove();

  const gid = getEmployeeMISGid(empName);
  if (!gid) return;

  const misCard = document.createElement('div');
  misCard.className = 'sheet-card mis-sheet-card';
  misCard.id = 'dynamic-mis-card';
  misCard.innerHTML = `
    <div class="sheet-card-title">
      <i class="fa-solid fa-chart-line" style="color: #ee941f;"></i>
      <div>
        <h4>Weekly Performance Score</h4>
      </div>
    </div>
    <div class="sheet-card-actions">
      <button type="button" class="btn-action btn-view-sheet" id="btn-view-mis-popup" style="width: 100%; flex: 1;">
        <i class="fa-solid fa-table"></i> View Score
      </button>
    </div>
  `;

  sheetsGrid.prepend(misCard);

  const viewBtn = misCard.querySelector('#btn-view-mis-popup');
  if (viewBtn) {
    viewBtn.onclick = () => {
      fetchAndDisplayMISData(empName, gid);
    };
  }
}

function fetchAndDisplayMISData(empName, gid) {
  const modal = document.getElementById('sheet-modal');
  const title = document.getElementById('modal-sheet-title');
  const subtitle = document.getElementById('modal-sheet-subtitle');
  const loader = document.getElementById('modal-loader');
  const container = document.getElementById('modal-table-container');
  const toolbar = document.getElementById('modal-toolbar');

  if (!modal) return;

  if (title) title.innerText = `MIS Scoring: ${empName}`;
  if (subtitle) subtitle.innerText = "Weekly Performance Sheet";
  if (toolbar) toolbar.style.display = "none";
  if (loader) {
    loader.style.display = 'block';
    loader.innerHTML = '<p>Fetching MIS Scoring data...</p>';
  }
  if (container) container.innerHTML = '';

  modal.classList.add('show');

  const oldScript = document.getElementById('mis-jsonp-script');
  if (oldScript) oldScript.remove();

  const script = document.createElement('script');
  script.id = 'mis-jsonp-script';
  script.src = `https://docs.google.com/spreadsheets/d/${MIS_SPREADSHEET_ID}/gviz/tq?gid=${gid}&headers=1&tqx=responseHandler:handleMISGvizResponse`;

  script.onerror = function() {
    if (loader) loader.style.display = 'none';
    if (container) {
      container.innerHTML = `
        <div style="text-align:center; padding: 30px; color:#ef4444;">
          <p><strong>Failed to load MIS sheet data. Krupaya sheet permission check kara.</strong></p>
        </div>`;
    }
  };

  document.body.appendChild(script);
}

window.handleMISGvizResponse = function(response) {
  const scriptTag = document.getElementById('mis-jsonp-script');
  if (scriptTag) scriptTag.remove();

  const loader = document.getElementById('modal-loader');
  const container = document.getElementById('modal-table-container');

  if (loader) loader.style.display = 'none';
  if (!container) return;

  if (!response || response.status === 'error') {
    const errorMsg = response?.errors?.[0]?.detailed_message || "Access Denied or Sheet is Private.";
    container.innerHTML = `
      <div style="text-align:center; padding: 30px; color:#ef4444;">
        <i class="fa-solid fa-triangle-exclamation" style="font-size:2rem; margin-bottom:10px;"></i>
        <p><strong>Error Loading MIS Sheet:</strong> ${escapeHtml(errorMsg)}</p>
      </div>`;
    return;
  }

  const rows = response.table ? response.table.rows : [];
  if (!rows || rows.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:20px;">Sheet madhe data bhetla nahi.</p>`;
    return;
  }

  const parsedRows = rows.map(r => {
    const rowCells = [];
    for (let i = 0; i < 9; i++) {
      const cell = r.c ? r.c[i] : null;
      let val = '';
      if (cell) {
        val = cell.f !== undefined && cell.f !== null ? cell.f : (cell.v !== null && cell.v !== undefined ? cell.v : '');
      }
      rowCells.push(String(val).trim());
    }
    return rowCells;
  });

  let mainScoreRows = [];
  let naTaskRows = [];
  let isNATaskSection = false;

  parsedRows.forEach(row => {
    const cellA = row[0];
    const cellB = row[1];
    const cellC = row[2];

    if (row.every(v => v === '')) return;

    if (cellA.toLowerCase().includes('na task') || cellB.toLowerCase().includes('na task')) {
      isNATaskSection = true;
      return;
    }

    if (isNATaskSection) {
      if (cellA.toLowerCase() === 'task' && cellB.toLowerCase().includes('planned')) {
        return;
      }
      if (cellA !== '' || cellB !== '' || cellC !== '') {
        naTaskRows.push({
          task: cellA,
          plannedDate: cellB,
          status: cellC
        });
      }
    } else {
      if (cellA.toLowerCase() === 'tasks' && cellB.toLowerCase() === 'kra') return;
      mainScoreRows.push(row);
    }
  });

  let html = `
    <div class="mis-modal-table-wrap" style="margin-bottom: 25px;">
      <table class="mis-score-table">
        <thead>
          <tr>
            <th style="width: 10%;">Tasks</th>
            <th style="width: 20%;">KRA</th>
            <th style="width: 16%;">KPI</th>
            <th style="width: 8%;">Last Week<br>Actual %</th>
            <th style="width: 8%;">Current Week<br>Planned</th>
            <th style="width: 8%;">Current<br>Week Actual</th>
            <th style="width: 10%;">Current Week<br>Actual %</th>
            <th style="width: 10%;">Last Week<br>Commitment</th>
            <th style="width: 10%;">Next Week<br>Planned</th>
          </tr>
        </thead>
        <tbody>
  `;

  let currentCategory = '';
  const categoryGroups = [];

  mainScoreRows.forEach(r => {
    if (r[0] !== '') {
      currentCategory = r[0];
    }
    categoryGroups.push({
      category: currentCategory,
      kra: r[1],
      kpi: r[2],
      lastWeekActual: r[3],
      planned: r[4],
      actual: r[5],
      actualPct: r[6],
      commitment: r[7],
      nextPlanned: r[8]
    });
  });

  const categoryCounts = {};
  categoryGroups.forEach(item => {
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  });

  const printedCategories = {};

  const formatValue = (val) => {
    if (val === '' || val === null || val === undefined) return '';
    const num = parseFloat(val);
    if (!isNaN(num)) {
      if (num < 0) return `<span class="val-neg">${escapeHtml(val)}</span>`;
      if (num === 0) return `<span class="val-zero">${escapeHtml(val)}</span>`;
    }
    return escapeHtml(val);
  };

  categoryGroups.forEach(item => {
    html += `<tr>`;
    if (!printedCategories[item.category]) {
      const rowSpan = categoryCounts[item.category] || 1;
      html += `<td rowspan="${rowSpan}" class="cell-task-vertical">${escapeHtml(item.category)}</td>`;
      printedCategories[item.category] = true;
    }

    html += `
      <td class="align-left" style="font-weight: 600;">${escapeHtml(item.kra)}</td>
      <td class="align-left">${escapeHtml(item.kpi)}</td>
      <td>${formatValue(item.lastWeekActual)}</td>
      <td><strong>${escapeHtml(item.planned)}</strong></td>
      <td><strong>${escapeHtml(item.actual)}</strong></td>
      <td>${formatValue(item.actualPct)}</td>
      <td>${formatValue(item.commitment)}</td>
      <td>${escapeHtml(item.nextPlanned)}</td>
    </tr>`;
  });

  html += `</tbody></table></div>`;

  if (naTaskRows.length > 0) {
    html += `
      <div style="margin-top: 20px;">
        <h3 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin-bottom: 8px;">
          NA Task List
        </h3>
        <div class="mis-modal-table-wrap" style="max-width: 550px;">
          <table class="mis-score-table">
            <thead>
              <tr style="background-color: #f8fafc;">
                <th style="text-align: left; padding-left: 14px; width: 50%;">Task</th>
                <th style="width: 25%;">Planned Date</th>
                <th style="width: 25%;">Status</th>
              </tr>
            </thead>
            <tbody>
    `;

    naTaskRows.forEach(item => {
      html += `
        <tr>
          <td class="align-left" style="font-weight: 600; padding-left: 14px;">${escapeHtml(item.task)}</td>
          <td>${escapeHtml(item.plannedDate)}</td>
          <td><span style="font-weight: 700; color: #ea580c;">${escapeHtml(item.status || 'NA')}</span></td>
        </tr>
      `;
    });

    html += `</tbody></table></div></div>`;
  }

  container.innerHTML = html;
};

