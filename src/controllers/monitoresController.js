const Monitor = require('../models/Monitor');

const monitoresController = {
  index(req, res) {
    try {
      const { q } = req.query;
      const monitores = q ? Monitor.search(q) : Monitor.getAll();
      res.render('assets/monitores/index', {
        title: 'Monitores',
        monitores,
        searchQuery: q || ''
      });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  new(req, res) {
    res.render('assets/monitores/form', {
      title: 'Nuevo Monitor',
      monitor: {},
      action: '/monitores',
      method: 'POST',
      errors: []
    });
  },

  create(req, res) {
    try {
      const data = sanitize(req.body);
      Monitor.create(data);
      res.redirect('/monitores?success=Monitor+registrado+exitosamente');
    } catch (err) {
      res.render('assets/monitores/form', {
        title: 'Nuevo Monitor',
        monitor: req.body,
        action: '/monitores',
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  show(req, res) {
    try {
      const monitor = Monitor.getById(req.params.id);
      if (!monitor) return res.status(404).render('error', { title: 'No encontrado', message: 'Monitor no encontrado' });
      res.render('assets/monitores/show', { title: `Monitor ${monitor.codigo_activo}`, monitor });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  edit(req, res) {
    try {
      const monitor = Monitor.getById(req.params.id);
      if (!monitor) return res.status(404).render('error', { title: 'No encontrado', message: 'Monitor no encontrado' });
      res.render('assets/monitores/form', {
        title: 'Editar Monitor',
        monitor,
        action: `/monitores/${monitor.id}?_method=PUT`,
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
      Monitor.update(req.params.id, data);
      res.redirect(`/monitores/${req.params.id}?success=Monitor+actualizado+exitosamente`);
    } catch (err) {
      const monitor = Monitor.getById(req.params.id) || req.body;
      res.render('assets/monitores/form', {
        title: 'Editar Monitor',
        monitor: { ...monitor, ...req.body },
        action: `/monitores/${req.params.id}?_method=PUT`,
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  delete(req, res) {
    try {
      Monitor.delete(req.params.id);
      res.redirect('/monitores?success=Monitor+eliminado+exitosamente');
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
    tamano_pantalla: (body.tamano_pantalla || '').trim(),
    resolucion: (body.resolucion || '').trim(),
    tipo_panel: (body.tipo_panel || '').trim(),
    estado: body.estado || 'activo',
    ubicacion: (body.ubicacion || '').trim(),
    asignado_a: (body.asignado_a || '').trim(),
    fecha_adquisicion: body.fecha_adquisicion || null,
    notas: (body.notas || '').trim()
  };
}

module.exports = monitoresController;
