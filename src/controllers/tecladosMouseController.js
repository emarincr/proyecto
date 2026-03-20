const TecladoMouse = require('../models/TecladoMouse');

const tecladosMouseController = {
  index(req, res) {
    try {
      const { q } = req.query;
      const teclados = q ? TecladoMouse.search(q) : TecladoMouse.getAll();
      res.render('assets/teclados/index', {
        title: 'Teclados y Mouse',
        teclados,
        searchQuery: q || ''
      });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  new(req, res) {
    res.render('assets/teclados/form', {
      title: 'Nuevo Teclado/Mouse',
      teclado: {},
      action: '/teclados',
      method: 'POST',
      errors: []
    });
  },

  create(req, res) {
    try {
      const data = sanitize(req.body);
      TecladoMouse.create(data);
      res.redirect('/teclados?success=Registro+creado+exitosamente');
    } catch (err) {
      res.render('assets/teclados/form', {
        title: 'Nuevo Teclado/Mouse',
        teclado: req.body,
        action: '/teclados',
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  show(req, res) {
    try {
      const teclado = TecladoMouse.getById(req.params.id);
      if (!teclado) return res.status(404).render('error', { title: 'No encontrado', message: 'Registro no encontrado' });
      res.render('assets/teclados/show', { title: `Kit ${teclado.codigo_activo}`, teclado });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  },

  edit(req, res) {
    try {
      const teclado = TecladoMouse.getById(req.params.id);
      if (!teclado) return res.status(404).render('error', { title: 'No encontrado', message: 'Registro no encontrado' });
      res.render('assets/teclados/form', {
        title: 'Editar Teclado/Mouse',
        teclado,
        action: `/teclados/${teclado.id}?_method=PUT`,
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
      TecladoMouse.update(req.params.id, data);
      res.redirect(`/teclados/${req.params.id}?success=Registro+actualizado+exitosamente`);
    } catch (err) {
      const teclado = TecladoMouse.getById(req.params.id) || req.body;
      res.render('assets/teclados/form', {
        title: 'Editar Teclado/Mouse',
        teclado: { ...teclado, ...req.body },
        action: `/teclados/${req.params.id}?_method=PUT`,
        method: 'POST',
        errors: [{ msg: err.message }]
      });
    }
  },

  delete(req, res) {
    try {
      TecladoMouse.delete(req.params.id);
      res.redirect('/teclados?success=Registro+eliminado+exitosamente');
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
    tipo: body.tipo || 'kit',
    conectividad: (body.conectividad || '').trim(),
    estado: body.estado || 'activo',
    ubicacion: (body.ubicacion || '').trim(),
    asignado_a: (body.asignado_a || '').trim(),
    fecha_adquisicion: body.fecha_adquisicion || null,
    notas: (body.notas || '').trim()
  };
}

module.exports = tecladosMouseController;
