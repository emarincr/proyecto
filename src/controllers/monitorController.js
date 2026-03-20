const Monitor = require('../models/Monitor');

const ESTADOS = ['Activo', 'En Reparación', 'Dado de Baja', 'En Bodega'];
const TIPOS_PANEL = ['IPS', 'VA', 'TN', 'OLED', 'LED'];

exports.index = (req, res) => {
  const filters = {
    estado: req.query.estado || '',
    tipo_panel: req.query.tipo_panel || '',
    search: req.query.search || ''
  };
  const monitores = Monitor.findAll(filters);
  res.render('monitores/index', {
    monitores,
    filters,
    estados: ESTADOS,
    tiposPanel: TIPOS_PANEL,
    title: 'Monitores',
    activePage: 'monitores'
  });
};

exports.nuevo = (req, res) => {
  res.render('monitores/form', {
    monitor: {},
    estados: ESTADOS,
    tiposPanel: TIPOS_PANEL,
    action: '/monitores',
    method: 'POST',
    title: 'Nuevo Monitor',
    activePage: 'monitores',
    errors: []
  });
};

exports.crear = (req, res) => {
  const errors = validarMonitor(req.body);
  if (errors.length > 0) {
    return res.status(400).render('monitores/form', {
      monitor: req.body,
      estados: ESTADOS,
      tiposPanel: TIPOS_PANEL,
      action: '/monitores',
      method: 'POST',
      title: 'Nuevo Monitor',
      activePage: 'monitores',
      errors
    });
  }

  if (Monitor.findBySerial(req.body.numero_serie)) {
    return res.status(400).render('monitores/form', {
      monitor: req.body,
      estados: ESTADOS,
      tiposPanel: TIPOS_PANEL,
      action: '/monitores',
      method: 'POST',
      title: 'Nuevo Monitor',
      activePage: 'monitores',
      errors: [{ msg: 'Ya existe un monitor con ese número de serie.' }]
    });
  }

  const data = buildData(req.body);
  Monitor.create(data);
  res.redirect('/monitores?success=created');
};

exports.ver = (req, res) => {
  const monitor = Monitor.findById(req.params.id);
  if (!monitor) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('monitores/detalle', {
    monitor,
    title: `Monitor - ${monitor.marca} ${monitor.modelo}`,
    activePage: 'monitores'
  });
};

exports.editar = (req, res) => {
  const monitor = Monitor.findById(req.params.id);
  if (!monitor) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('monitores/form', {
    monitor,
    estados: ESTADOS,
    tiposPanel: TIPOS_PANEL,
    action: `/monitores/${monitor.id}`,
    method: 'PUT',
    title: 'Editar Monitor',
    activePage: 'monitores',
    errors: []
  });
};

exports.actualizar = (req, res) => {
  const monitor = Monitor.findById(req.params.id);
  if (!monitor) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });

  const errors = validarMonitor(req.body);
  if (errors.length > 0) {
    return res.status(400).render('monitores/form', {
      monitor: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tiposPanel: TIPOS_PANEL,
      action: `/monitores/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Monitor',
      activePage: 'monitores',
      errors
    });
  }

  const existing = Monitor.findBySerial(req.body.numero_serie);
  if (existing && existing.id !== Number(req.params.id)) {
    return res.status(400).render('monitores/form', {
      monitor: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tiposPanel: TIPOS_PANEL,
      action: `/monitores/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Monitor',
      activePage: 'monitores',
      errors: [{ msg: 'Ya existe otro monitor con ese número de serie.' }]
    });
  }

  Monitor.update(req.params.id, buildData(req.body));
  res.redirect('/monitores?success=updated');
};

exports.eliminar = (req, res) => {
  const monitor = Monitor.findById(req.params.id);
  if (!monitor) return res.status(404).json({ error: 'No encontrado' });
  Monitor.delete(req.params.id);
  res.redirect('/monitores?success=deleted');
};

function buildData(body) {
  return {
    numero_serie: body.numero_serie?.trim(),
    marca: body.marca?.trim(),
    modelo: body.modelo?.trim(),
    tamano_pulgadas: body.tamano_pulgadas ? parseFloat(body.tamano_pulgadas) : null,
    resolucion: body.resolucion?.trim() || null,
    tipo_panel: body.tipo_panel || null,
    puertos: body.puertos?.trim() || null,
    estado: body.estado || 'Activo',
    ubicacion: body.ubicacion?.trim() || null,
    asignado_a: body.asignado_a?.trim() || null,
    fecha_compra: body.fecha_compra || null,
    observaciones: body.observaciones?.trim() || null
  };
}

function validarMonitor(body) {
  const errors = [];
  if (!body.numero_serie?.trim()) errors.push({ msg: 'El número de serie es requerido.' });
  if (!body.marca?.trim()) errors.push({ msg: 'La marca es requerida.' });
  if (!body.modelo?.trim()) errors.push({ msg: 'El modelo es requerido.' });
  if (!body.estado || !ESTADOS.includes(body.estado)) errors.push({ msg: 'El estado es inválido.' });
  return errors;
}
