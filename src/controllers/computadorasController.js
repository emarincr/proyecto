const Computadora = require('../models/Computadora');

const computadorasController = {
  // GET /computadoras
  index(req, res) {
    try {
      const { q } = req.query;
      const computadoras = q ? Computadora.search(q) : Computadora.getAll();
      res.render('assets/computadoras/index', {
        title: 'Computadoras',
        computadoras,
        searchQuery: q || ''
      });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  // GET /computadoras/nueva
  new(req, res) {
    res.render('assets/computadoras/form', {
      title: 'Nueva Computadora',
      computadora: {},
      action: '/computadoras',
      method: 'POST',
      errors: []
    });
  },

  // POST /computadoras
  create(req, res) {
    try {
      const data = sanitize(req.body);
      Computadora.create(data);
      res.redirect('/computadoras?success=Computadora+registrada+exitosamente');
    } catch (err) {
      res.render('assets/computadoras/form', {
        title: 'Nueva Computadora',
        computadora: req.body,
        action: '/computadoras',
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  // GET /computadoras/:id
  show(req, res) {
    try {
      const computadora = Computadora.getById(req.params.id);
      if (!computadora) return res.status(404).render('error', { title: 'No encontrado', message: 'Computadora no encontrada' });
      res.render('assets/computadoras/show', { title: `Computadora ${computadora.codigo_activo}`, computadora });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  // GET /computadoras/:id/editar
  edit(req, res) {
    try {
      const computadora = Computadora.getById(req.params.id);
      if (!computadora) return res.status(404).render('error', { title: 'No encontrado', message: 'Computadora no encontrada' });
      res.render('assets/computadoras/form', {
        title: 'Editar Computadora',
        computadora,
        action: `/computadoras/${computadora.id}?_method=PUT`,
        method: 'POST',
        errors: []
      });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  // PUT /computadoras/:id
  update(req, res) {
    try {
      const data = sanitize(req.body);
      Computadora.update(req.params.id, data);
      res.redirect(`/computadoras/${req.params.id}?success=Computadora+actualizada+exitosamente`);
    } catch (err) {
      const computadora = Computadora.getById(req.params.id) || req.body;
      res.render('assets/computadoras/form', {
        title: 'Editar Computadora',
        computadora: { ...computadora, ...req.body },
        action: `/computadoras/${req.params.id}?_method=PUT`,
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  // DELETE /computadoras/:id
  delete(req, res) {
    try {
      Computadora.delete(req.params.id);
      res.redirect('/computadoras?success=Computadora+eliminada+exitosamente');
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
    procesador: (body.procesador || '').trim(),
    ram: (body.ram || '').trim(),
    disco_duro: (body.disco_duro || '').trim(),
    sistema_operativo: (body.sistema_operativo || '').trim(),
    estado: body.estado || 'activo',
    ubicacion: (body.ubicacion || '').trim(),
    asignado_a: (body.asignado_a || '').trim(),
    fecha_adquisicion: body.fecha_adquisicion || null,
    notas: (body.notas || '').trim()
  };
}

module.exports = computadorasController;
