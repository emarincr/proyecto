const Computadora = require('../models/Computadora');

const ESTADOS = ['Activo', 'En Reparación', 'Dado de Baja', 'En Bodega'];
const TIPOS = ['Desktop', 'Laptop', 'All-in-One', 'Workstation'];
const TIPOS_ALMACENAMIENTO = ['HDD', 'SSD', 'NVMe'];

// GET /computadoras
exports.index = (req, res) => {
  const filters = {
    estado: req.query.estado || '',
    tipo: req.query.tipo || '',
    search: req.query.search || ''
  };
  const computadoras = Computadora.findAll(filters);
  res.render('computadoras/index', {
    computadoras,
    filters,
    estados: ESTADOS,
    tipos: TIPOS,
    title: 'Computadoras',
    activePage: 'computadoras'
  });
};

// GET /computadoras/nueva
exports.nueva = (req, res) => {
  res.render('computadoras/form', {
    computadora: {},
    estados: ESTADOS,
    tipos: TIPOS,
    tiposAlmacenamiento: TIPOS_ALMACENAMIENTO,
    action: '/computadoras',
    method: 'POST',
    title: 'Nueva Computadora',
    activePage: 'computadoras',
    errors: []
  });
};

// POST /computadoras
exports.crear = (req, res) => {
  const errors = validarComputadora(req.body);
  if (errors.length > 0) {
    return res.status(400).render('computadoras/form', {
      computadora: req.body,
      estados: ESTADOS,
      tipos: TIPOS,
      tiposAlmacenamiento: TIPOS_ALMACENAMIENTO,
      action: '/computadoras',
      method: 'POST',
      title: 'Nueva Computadora',
      activePage: 'computadoras',
      errors
    });
  }

  // Check for duplicate serial
  if (Computadora.findBySerial(req.body.numero_serie)) {
    return res.status(400).render('computadoras/form', {
      computadora: req.body,
      estados: ESTADOS,
      tipos: TIPOS,
      tiposAlmacenamiento: TIPOS_ALMACENAMIENTO,
      action: '/computadoras',
      method: 'POST',
      title: 'Nueva Computadora',
      activePage: 'computadoras',
      errors: [{ msg: 'Ya existe una computadora con ese número de serie.' }]
    });
  }

  const data = buildData(req.body);
  Computadora.create(data);
  res.redirect('/computadoras?success=created');
};

// GET /computadoras/:id
exports.ver = (req, res) => {
  const computadora = Computadora.findById(req.params.id);
  if (!computadora) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('computadoras/detalle', {
    computadora,
    title: `Computadora - ${computadora.marca} ${computadora.modelo}`,
    activePage: 'computadoras'
  });
};

// GET /computadoras/:id/editar
exports.editar = (req, res) => {
  const computadora = Computadora.findById(req.params.id);
  if (!computadora) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('computadoras/form', {
    computadora,
    estados: ESTADOS,
    tipos: TIPOS,
    tiposAlmacenamiento: TIPOS_ALMACENAMIENTO,
    action: `/computadoras/${computadora.id}`,
    method: 'PUT',
    title: 'Editar Computadora',
    activePage: 'computadoras',
    errors: []
  });
};

// PUT /computadoras/:id
exports.actualizar = (req, res) => {
  const computadora = Computadora.findById(req.params.id);
  if (!computadora) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });

  const errors = validarComputadora(req.body);
  if (errors.length > 0) {
    return res.status(400).render('computadoras/form', {
      computadora: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tipos: TIPOS,
      tiposAlmacenamiento: TIPOS_ALMACENAMIENTO,
      action: `/computadoras/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Computadora',
      activePage: 'computadoras',
      errors
    });
  }

  // Check for duplicate serial (excluding current record)
  const existing = Computadora.findBySerial(req.body.numero_serie);
  if (existing && existing.id !== Number(req.params.id)) {
    return res.status(400).render('computadoras/form', {
      computadora: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tipos: TIPOS,
      tiposAlmacenamiento: TIPOS_ALMACENAMIENTO,
      action: `/computadoras/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Computadora',
      activePage: 'computadoras',
      errors: [{ msg: 'Ya existe otra computadora con ese número de serie.' }]
    });
  }

  const data = buildData(req.body);
  Computadora.update(req.params.id, data);
  res.redirect('/computadoras?success=updated');
};

// DELETE /computadoras/:id
exports.eliminar = (req, res) => {
  const computadora = Computadora.findById(req.params.id);
  if (!computadora) return res.status(404).json({ error: 'No encontrado' });
  Computadora.delete(req.params.id);
  res.redirect('/computadoras?success=deleted');
};

// Helper: build clean data object
function buildData(body) {
  return {
    numero_serie: body.numero_serie?.trim(),
    marca: body.marca?.trim(),
    modelo: body.modelo?.trim(),
    procesador: body.procesador?.trim() || null,
    ram_gb: body.ram_gb ? parseInt(body.ram_gb) : null,
    almacenamiento_gb: body.almacenamiento_gb ? parseInt(body.almacenamiento_gb) : null,
    tipo_almacenamiento: body.tipo_almacenamiento || null,
    sistema_operativo: body.sistema_operativo?.trim() || null,
    tipo: body.tipo,
    estado: body.estado || 'Activo',
    ubicacion: body.ubicacion?.trim() || null,
    asignado_a: body.asignado_a?.trim() || null,
    fecha_compra: body.fecha_compra || null,
    observaciones: body.observaciones?.trim() || null
  };
}

function validarComputadora(body) {
  const errors = [];
  if (!body.numero_serie?.trim()) errors.push({ msg: 'El número de serie es requerido.' });
  if (!body.marca?.trim()) errors.push({ msg: 'La marca es requerida.' });
  if (!body.modelo?.trim()) errors.push({ msg: 'El modelo es requerido.' });
  if (!body.tipo || !TIPOS.includes(body.tipo)) errors.push({ msg: 'El tipo es inválido.' });
  if (!body.estado || !ESTADOS.includes(body.estado)) errors.push({ msg: 'El estado es inválido.' });
  return errors;
}
