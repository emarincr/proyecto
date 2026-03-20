const Proyector = require('../models/Proyector');

const ESTADOS = ['Activo', 'En Reparación', 'Dado de Baja', 'En Bodega'];
const TECNOLOGIAS = ['DLP', 'LCD', 'LED', 'Láser', 'LCoS'];

exports.index = (req, res) => {
  const filters = {
    estado: req.query.estado || '',
    tecnologia: req.query.tecnologia || '',
    search: req.query.search || ''
  };
  const proyectores = Proyector.findAll(filters);
  res.render('proyectores/index', {
    proyectores,
    filters,
    estados: ESTADOS,
    tecnologias: TECNOLOGIAS,
    title: 'Proyectores',
    activePage: 'proyectores'
  });
};

exports.nuevo = (req, res) => {
  res.render('proyectores/form', {
    proyector: {},
    estados: ESTADOS,
    tecnologias: TECNOLOGIAS,
    action: '/proyectores',
    method: 'POST',
    title: 'Nuevo Proyector',
    activePage: 'proyectores',
    errors: []
  });
};

exports.crear = (req, res) => {
  const errors = validarProyector(req.body);
  if (errors.length > 0) {
    return res.status(400).render('proyectores/form', {
      proyector: req.body,
      estados: ESTADOS,
      tecnologias: TECNOLOGIAS,
      action: '/proyectores',
      method: 'POST',
      title: 'Nuevo Proyector',
      activePage: 'proyectores',
      errors
    });
  }

  if (Proyector.findBySerial(req.body.numero_serie)) {
    return res.status(400).render('proyectores/form', {
      proyector: req.body,
      estados: ESTADOS,
      tecnologias: TECNOLOGIAS,
      action: '/proyectores',
      method: 'POST',
      title: 'Nuevo Proyector',
      activePage: 'proyectores',
      errors: [{ msg: 'Ya existe un proyector con ese número de serie.' }]
    });
  }

  Proyector.create(buildData(req.body));
  res.redirect('/proyectores?success=created');
};

exports.ver = (req, res) => {
  const proyector = Proyector.findById(req.params.id);
  if (!proyector) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('proyectores/detalle', {
    proyector,
    title: `Proyector - ${proyector.marca} ${proyector.modelo}`,
    activePage: 'proyectores'
  });
};

exports.editar = (req, res) => {
  const proyector = Proyector.findById(req.params.id);
  if (!proyector) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });
  res.render('proyectores/form', {
    proyector,
    estados: ESTADOS,
    tecnologias: TECNOLOGIAS,
    action: `/proyectores/${proyector.id}`,
    method: 'PUT',
    title: 'Editar Proyector',
    activePage: 'proyectores',
    errors: []
  });
};

exports.actualizar = (req, res) => {
  const proyector = Proyector.findById(req.params.id);
  if (!proyector) return res.status(404).render('404', { title: 'No encontrado', activePage: '' });

  const errors = validarProyector(req.body);
  if (errors.length > 0) {
    return res.status(400).render('proyectores/form', {
      proyector: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tecnologias: TECNOLOGIAS,
      action: `/proyectores/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Proyector',
      activePage: 'proyectores',
      errors
    });
  }

  const existing = Proyector.findBySerial(req.body.numero_serie);
  if (existing && existing.id !== Number(req.params.id)) {
    return res.status(400).render('proyectores/form', {
      proyector: { ...req.body, id: req.params.id },
      estados: ESTADOS,
      tecnologias: TECNOLOGIAS,
      action: `/proyectores/${req.params.id}`,
      method: 'PUT',
      title: 'Editar Proyector',
      activePage: 'proyectores',
      errors: [{ msg: 'Ya existe otro proyector con ese número de serie.' }]
    });
  }

  Proyector.update(req.params.id, buildData(req.body));
  res.redirect('/proyectores?success=updated');
};

exports.eliminar = (req, res) => {
  const proyector = Proyector.findById(req.params.id);
  if (!proyector) return res.status(404).json({ error: 'No encontrado' });
  Proyector.delete(req.params.id);
  res.redirect('/proyectores?success=deleted');
};

function buildData(body) {
  return {
    numero_serie: body.numero_serie?.trim(),
    marca: body.marca?.trim(),
    modelo: body.modelo?.trim(),
    tecnologia: body.tecnologia || null,
    lumens: body.lumens ? parseInt(body.lumens) : null,
    resolucion: body.resolucion?.trim() || null,
    puertos: body.puertos?.trim() || null,
    estado: body.estado || 'Activo',
    ubicacion: body.ubicacion?.trim() || null,
    asignado_a: body.asignado_a?.trim() || null,
    fecha_compra: body.fecha_compra || null,
    horas_uso: body.horas_uso ? parseInt(body.horas_uso) : 0,
    observaciones: body.observaciones?.trim() || null
  };
}

function validarProyector(body) {
  const errors = [];
  if (!body.numero_serie?.trim()) errors.push({ msg: 'El número de serie es requerido.' });
  if (!body.marca?.trim()) errors.push({ msg: 'La marca es requerida.' });
  if (!body.modelo?.trim()) errors.push({ msg: 'El modelo es requerido.' });
  if (!body.estado || !ESTADOS.includes(body.estado)) errors.push({ msg: 'El estado es inválido.' });
  return errors;
}
