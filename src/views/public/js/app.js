// ========================================================
// Sistema de Control de Inventario de Activos Tecnológicos
// ========================================================

const API = '/api';
let currentSection = 'dashboard';
let editingId = null;
let currentAssetType = null;

// ─── Navigation ──────────────────────────────────────────
function navigate(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById(`section-${section}`);
  if (el) el.classList.add('active');
  const nav = document.querySelector(`[data-section="${section}"]`);
  if (nav) nav.classList.add('active');
  currentSection = section;

  const titles = {
    dashboard: ['Dashboard', 'Resumen del inventario'],
    computadoras: ['Computadoras', 'Gestión de equipos de cómputo'],
    monitores: ['Monitores', 'Gestión de monitores'],
    kits: ['Kits Teclado & Mouse', 'Gestión de kits de teclado y mouse'],
    proyectores: ['Proyectores', 'Gestión de proyectores'],
  };
  const [t, s] = titles[section] || ['', ''];
  document.getElementById('topbar-title').textContent = t;
  document.getElementById('topbar-subtitle').textContent = s;

  if (section === 'dashboard') loadDashboard();
  else if (section === 'computadoras') loadTable('computadoras');
  else if (section === 'monitores') loadTable('monitores');
  else if (section === 'kits') loadTable('kits');
  else if (section === 'proyectores') loadTable('proyectores');
}

// ─── Dashboard ───────────────────────────────────────────
async function loadDashboard() {
  const endpoints = ['computadoras','monitores','kits','proyectores'];
  const labels = ['Computadoras','Monitores','Kits Teclado/Mouse','Proyectores'];
  const icons  = ['💻','🖥️','⌨️','📽️'];
  const ids    = ['stat-computadoras','stat-monitores','stat-kits','stat-proyectores'];

  const results = await Promise.allSettled(endpoints.map(e => fetchJSON(`${API}/${e}`)));
  results.forEach((res, i) => {
    const el = document.getElementById(ids[i]);
    if (el) el.textContent = res.status === 'fulfilled' ? res.value.total : '-';
  });

  // Latest assets table
  const tbody = document.getElementById('recent-tbody');
  tbody.innerHTML = '<tr><td colspan="5" class="loading">Cargando...</td></tr>';
  const rows = [];
  for (let i = 0; i < results.length; i++) {
    if (results[i].status === 'fulfilled') {
      const items = results[i].value.data.slice(-5).reverse();
      items.forEach(item => rows.push({ ...item, tipo: labels[i] }));
    }
  }
  rows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><span class="icon">📦</span>No hay activos registrados</td></tr>';
    return;
  }
  tbody.innerHTML = rows.slice(0, 10).map(r => `
    <tr>
      <td>${r.codigo}</td>
      <td>${r.tipo}</td>
      <td>${r.marca || (r.marcaTeclado + ' / ' + r.marcaMouse)}</td>
      <td>${badgeEstado(r.estado)}</td>
      <td>${r.responsable || '<span style="color:#94a3b8">—</span>'}</td>
    </tr>
  `).join('');
}

// ─── Tables ──────────────────────────────────────────────
async function loadTable(type) {
  const tbody = document.getElementById(`tbody-${type}`);
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="20" class="loading">Cargando...</td></tr>`;
  const data = await fetchJSON(`${API}/${type}`);
  renderTable(type, data.data || []);
}

function renderTable(type, items) {
  const tbody = document.getElementById(`tbody-${type}`);
  if (!tbody) return;
  if (items.length === 0) {
    const cols = { computadoras:10, monitores:9, kits:8, proyectores:9 };
    tbody.innerHTML = `<tr><td colspan="${cols[type]}" class="empty-state"><span class="icon">📦</span>No hay registros aún. Haz clic en "Nuevo" para agregar.</td></tr>`;
    return;
  }
  tbody.innerHTML = items.map(item => rowHtml(type, item)).join('');
}

function rowHtml(type, item) {
  const fecha = item.fechaAdquisicion ? new Date(item.fechaAdquisicion).toLocaleDateString('es-CR') : '-';
  const acciones = `
    <button class="btn btn-sm btn-secondary" onclick="openEdit('${type}', ${item.id})">✏️ Editar</button>
    <button class="btn btn-sm btn-danger"    onclick="confirmDelete('${type}', ${item.id}, '${item.codigo}')">🗑️</button>
  `;

  if (type === 'computadoras') return `<tr>
    <td>${item.codigo}</td><td>${item.marca}</td><td>${item.modelo}</td>
    <td>${item.procesador}</td><td>${item.ramGB} GB</td><td>${item.almacenamientoGB} GB</td>
    <td>${item.sistemaOperativo}</td><td>${badgeEstado(item.estado)}</td>
    <td>${item.responsable || '—'}</td><td>${acciones}</td>
  </tr>`;

  if (type === 'monitores') return `<tr>
    <td>${item.codigo}</td><td>${item.marca}</td><td>${item.modelo}</td>
    <td>${item.pulgadas}"</td><td>${item.resolucion}</td>
    <td>${item.tipoPanel || '—'}</td><td>${badgeEstado(item.estado)}</td>
    <td>${item.responsable || '—'}</td><td>${acciones}</td>
  </tr>`;

  if (type === 'kits') return `<tr>
    <td>${item.codigo}</td>
    <td>${item.marcaTeclado} ${item.modeloTeclado}</td>
    <td>${item.marcaMouse} ${item.modeloMouse}</td>
    <td>${item.tipoConexion}</td><td>${badgeEstado(item.estado)}</td>
    <td>${item.ubicacion || '—'}</td>
    <td>${item.responsable || '—'}</td><td>${acciones}</td>
  </tr>`;

  if (type === 'proyectores') return `<tr>
    <td>${item.codigo}</td><td>${item.marca}</td><td>${item.modelo}</td>
    <td>${item.resolucion}</td><td>${item.lumenes} lm</td>
    <td>${item.tecnologia || '—'}</td><td>${badgeEstado(item.estado)}</td>
    <td>${item.responsable || '—'}</td><td>${acciones}</td>
  </tr>`;

  return '';
}

function badgeEstado(estado) {
  const map = {
    'Disponible': 'badge-green',
    'Asignado': 'badge-blue',
    'En mantenimiento': 'badge-yellow',
    'Dado de baja': 'badge-red',
  };
  return `<span class="badge ${map[estado] || 'badge-green'}">${estado}</span>`;
}

// ─── Search ──────────────────────────────────────────────
function filterTable(type, value) {
  const tbody = document.getElementById(`tbody-${type}`);
  const rows = tbody.querySelectorAll('tr');
  const q = value.toLowerCase();
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

// ─── Modal ───────────────────────────────────────────────
function openCreate(type) {
  editingId = null;
  currentAssetType = type;
  const modal = document.getElementById(`modal-${type}`);
  const form  = document.getElementById(`form-${type}`);
  const title = document.getElementById(`modal-title-${type}`);
  form.reset();
  title.textContent = {
    computadoras: 'Nueva Computadora',
    monitores: 'Nuevo Monitor',
    kits: 'Nuevo Kit Teclado & Mouse',
    proyectores: 'Nuevo Proyector',
  }[type];
  modal.classList.remove('hidden');
}

async function openEdit(type, id) {
  editingId = id;
  currentAssetType = type;
  const modal = document.getElementById(`modal-${type}`);
  const title = document.getElementById(`modal-title-${type}`);
  title.textContent = {
    computadoras: 'Editar Computadora',
    monitores: 'Editar Monitor',
    kits: 'Editar Kit Teclado & Mouse',
    proyectores: 'Editar Proyector',
  }[type];

  const res = await fetchJSON(`${API}/${type}/${id}`);
  if (!res.success) { showToast('Error al cargar el registro', 'error'); return; }
  populateForm(type, res.data);
  modal.classList.remove('hidden');
}

function closeModal(type) {
  document.getElementById(`modal-${type}`).classList.add('hidden');
  editingId = null;
  currentAssetType = null;
}

function populateForm(type, data) {
  const form = document.getElementById(`form-${type}`);
  Object.keys(data).forEach(key => {
    const el = form.querySelector(`[name="${key}"]`);
    if (!el) return;
    if (key === 'fechaAdquisicion') {
      el.value = data[key] ? data[key].substring(0, 10) : '';
    } else {
      el.value = data[key] ?? '';
    }
  });
}

async function submitForm(type) {
  const form = document.getElementById(`form-${type}`);
  const formData = new FormData(form);
  const body = {};
  formData.forEach((v, k) => { if (v !== '') body[k] = v; });

  const method = editingId ? 'PUT' : 'POST';
  const url = editingId ? `${API}/${type}/${editingId}` : `${API}/${type}`;

  const res = await fetchJSON(url, { method, headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });

  if (res.success) {
    showToast(res.message, 'success');
    closeModal(type);
    loadTable(type);
    if (currentSection === 'dashboard') loadDashboard();
  } else {
    showToast(res.message || 'Error al guardar', 'error');
  }
}

// ─── Delete ──────────────────────────────────────────────
let pendingDelete = null;

function confirmDelete(type, id, codigo) {
  pendingDelete = { type, id };
  document.getElementById('delete-codigo').textContent = codigo;
  document.getElementById('modal-delete').classList.remove('hidden');
}

async function executeDelete() {
  if (!pendingDelete) return;
  const { type, id } = pendingDelete;
  const res = await fetchJSON(`${API}/${type}/${id}`, { method: 'DELETE' });
  if (res.success) {
    showToast(res.message, 'success');
    loadTable(type);
    if (currentSection === 'dashboard') loadDashboard();
  } else {
    showToast(res.message || 'Error al eliminar', 'error');
  }
  closeDeleteModal();
}

function closeDeleteModal() {
  document.getElementById('modal-delete').classList.add('hidden');
  pendingDelete = null;
}

// ─── Utils ───────────────────────────────────────────────
async function fetchJSON(url, options = {}) {
  try {
    const res = await fetch(url, options);
    return await res.json();
  } catch (e) {
    return { success: false, message: 'Error de conexión' };
  }
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// Init
navigate('dashboard');
