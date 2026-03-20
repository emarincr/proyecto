const KitTecladoMouse = require('../models/KitTecladoMouse');

const ESTADOS = ['Activo', 'En Reparación', 'Dado de Baja', 'En Bodega'];
const TIPOS_CONEXION = ['USB', 'Inalámbrico', 'Bluetooth'];

exports.index = (req, res) => {
  const filters = {
    estado: req.query.estado || '',
    tipo_conexion: req.query.tipo_conexion || '',
    search: req.query.search || ''
  };
  const kits = KitTecladoMouse.findAll(filters);
  res.render('kits/index', {
    kits,
    filters,
    estados: ESTADOS,
    tiposConexion: TIPOS_CONEXION,
    title: 'Kits Teclado y Mouse',
    activePage: 'kits'
  });
};

exports.nuevo = (req, res) => {
  res.render('kits/form', {
    kit: {},
    estados: ESTADOS,
    tiposConexion: TIPOS_CONEXION,
    action: '/kits',
    method: 'POST',
    title: 'Nuevo Kit Teclado/Mouse',
    activePage: 'kits',
    errors: []
  });
};

exports.crear = (req, res) => {
  const errors = validarKit(req.body);
  if (errors.length > 0) {
    return res.status(400).render('kits/form', {
      kit: req.body,
      estados: ESTADOS,
      tiposConexion: TIPOS_CONEXION,
      action: '/kits',
      method: 'POST',
      title: 'Nuevo Kit Teclado/Mouse',
      activePage: 'kits',
      errors
    });
  }

  if (KitTecladoMouse.findBySerial(req.body.numero_serie)) {
    return res.status(400).render('kits/form', {
      kit: req.body,
      estados: ESTADOS,
      tiposConexion: TIPOS_CONEXION,
      action: '/kits',
      method: 'POST',
      title: 'Nuevo Kit Teclado/Mouse',
      activePage: 'kits',
      errors: [{ msg: 'Ya existe un kit con ese número de serie.' }]
    });
  }

  KitTecladoMouse.create(buildData(req.body));
  res.redirect('/kits?success=created');
};

exports.ver = (req, res) => {
  const kit = KitTecladoMouse.findById(req.params.id);
  if (!kit) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('kits/detalle', {
    kit,
    title: `Kit - ${kit.marca} ${kit.modelo}`,
    activePage: 'kits'
  });
};

exports.editar = (req, res) => {
  const kit = KitTecladoMouse.findById(req.params.id);
  if (!kit) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('kits/form', {
    kit,
    estados: ESTADOS,
    tiposConexion: TIPOS_CONEXION,
    action: `/kits/${kit.id}`,
    method: 'PUT',
    title: 'Editar Kit Teclado/Mouse',
    activePage: 'kits',
    errors: []
  });
};

exports.actualizar = (req, res) => {
  const kit = KitTecladoMouse.findById(req.params.id);
  if (!kit) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });

  const errors = validarKit(req.body);
  if (errors.length > 0) {
    return res.status(400).render('kits/form', {
      kit: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tiposConexion: TIPOS_CONEXION,
      action: `/kits/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Kit Teclado/Mouse',
      activePage: 'kits',
      errors
    });
  }

  const existing = KitTecladoMouse.findBySerial(req.body.numero_serie);
  if (existing && existing.id !== Number(req.params.id)) {
    return res.status(400).render('kits/form', {
      kit: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tiposConexion: TIPOS_CONEXION,
      action: `/kits/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Kit Teclado/Mouse',
      activePage: 'kits',
      errors: [{ msg: 'Ya existe otro kit con ese número de serie.' }]
    });
  }

  KitTecladoMouse.update(req.params.id, buildData(req.body));
  res.redirect('/kits?success=updated');
};

exports.eliminar = (req, res) => {
  const kit = KitTecladoMouse.findById(req.params.id);
  if (!kit) return res.status(404).json({ error: 'No encontrado' });
  KitTecladoMouse.delete(req.params.id);
  res.redirect('/kits?success=deleted');
};

function buildData(body) {
  return {
    numero_serie: body.numero_serie?.trim(),
    marca: body.marca?.trim(),
    modelo: body.modelo?.trim(),
    tipo_conexion: body.tipo_conexion || null,
    incluye_teclado: body.incluye_teclado ? 1 : 0,
    incluye_mouse: body.incluye_mouse ? 1 : 0,
    idioma_teclado: body.idioma_teclado?.trim() || 'Español',
    estado: body.estado || 'Activo',
    ubicacion: body.ubicacion?.trim() || null,
    asignado_a: body.asignado_a?.trim() || null,
    fecha_compra: body.fecha_compra || null,
    observaciones: body.observaciones?.trim() || null
  };
}

function validarKit(body) {
  const errors = [];
  if (!body.numero_serie?.trim()) errors.push({ msg: 'El número de serie es requerido.' });
  if (!body.marca?.trim()) errors.push({ msg: 'La marca es requerida.' });
  if (!body.modelo?.trim()) errors.push({ msg: 'El modelo es requerido.' });
  if (!body.estado || !ESTADOS.includes(body.estado)) errors.push({ msg: 'El estado es inválido.' });
  return errors;
}
