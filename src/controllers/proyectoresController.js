const Proyector = require('../models/Proyector');

const proyectoresController = {
  index(req, res) {
    try {
      const { q } = req.query;
      const proyectores = q ? Proyector.search(q) : Proyector.getAll();
      res.render('assets/proyectores/index', {
        title: 'Proyectores',
        proyectores,
        searchQuery: q || ''
      });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  new(req, res) {
    res.render('assets/proyectores/form', {
      title: 'Nuevo Proyector',
      proyector: {},
      action: '/proyectores',
      method: 'POST',
      errors: []
    });
  },

  create(req, res) {
    try {
      const data = sanitize(req.body);
      Proyector.create(data);
      res.redirect('/proyectores?success=Proyector+registrado+exitosamente');
    } catch (err) {
      res.render('assets/proyectores/form', {
        title: 'Nuevo Proyector',
        proyector: req.body,
        action: '/proyectores',
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  show(req, res) {
    try {
      const proyector = Proyector.getById(req.params.id);
      if (!proyector) return res.status(404).render('error', { title: 'No encontrado', message: 'Proyector no encontrado' });
      res.render('assets/proyectores/show', { title: `Proyector ${proyector.codigo_activo}`, proyector });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  edit(req, res) {
    try {
      const proyector = Proyector.getById(req.params.id);
      if (!proyector) return res.status(404).render('error', { title: 'No encontrado', message: 'Proyector no encontrado' });
      res.render('assets/proyectores/form', {
        title: 'Editar Proyector',
        proyector,
        action: `/proyectores/${proyector.id}?_method=PUT`,
        method: 'POST',
        errors: []
      });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  update(req, res) {
    try {
      const data = sanitize(req.body);
      Proyector.update(req.params.id, data);
      res.redirect(`/proyectores/${req.params.id}?success=Proyector+actualizado+exitosamente`);
    } catch (err) {
      const proyector = Proyector.getById(req.params.id) || req.body;
      res.render('assets/proyectores/form', {
        title: 'Editar Proyector',
        proyector: { ...proyector, ...req.body },
        action: `/proyectores/${req.params.id}?_method=PUT`,
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  delete(req, res) {
    try {
      Proyector.delete(req.params.id);
      res.redirect('/proyectores?success=Proyector+eliminado+exitosamente');
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  }
};

function sanitize(body) {
  return {
    codigo_activo: (body.codigo_activo || '').trim(),
    marca: (body.marca || '').trim(),
    modelo: (body.modelo || '').trim(),
    numero_serie: (body.numero_serie || '').trim(),
    resolucion: (body.resolucion || '').trim(),
    lumens: (body.lumens || '').trim(),
    tecnologia: (body.tecnologia || '').trim(),
    estado: body.estado || 'activo',
    ubicacion: (body.ubicacion || '').trim(),
    asignado_a: (body.asignado_a || '').trim(),
    fecha_adquisicion: body.fecha_adquisicion || null,
    notas: (body.notas || '').trim()
  };
}

module.exports = proyectoresController;
