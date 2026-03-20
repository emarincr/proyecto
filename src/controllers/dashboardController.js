const Computadora = require('../models/Computadora');
const Monitor = require('../models/Monitor');
const TecladoMouse = require('../models/TecladoMouse');
const Proyector = require('../models/Proyector');

const dashboardController = {
  index(req, res) {
    try {
      const computadoras = Computadora.getAll();
      const monitores = Monitor.getAll();
      const teclados = TecladoMouse.getAll();
      const proyectores = Proyector.getAll();

      const stats = {
        computadoras: {
          total: computadoras.length,
          activos: computadoras.filter(c => c.estado === 'activo').length,
          mantenimiento: computadoras.filter(c => c.estado === 'mantenimiento').length,
          inactivos: computadoras.filter(c => c.estado === 'inactivo').length
        },
        monitores: {
          total: monitores.length,
          activos: monitores.filter(m => m.estado === 'activo').length,
          mantenimiento: monitores.filter(m => m.estado === 'mantenimiento').length,
          inactivos: monitores.filter(m => m.estado === 'inactivo').length
        },
        teclados: {
          total: teclados.length,
          activos: teclados.filter(t => t.estado === 'activo').length,
          mantenimiento: teclados.filter(t => t.estado === 'mantenimiento').length,
          inactivos: teclados.filter(t => t.estado === 'inactivo').length
        },
        proyectores: {
          total: proyectores.length,
          activos: proyectores.filter(p => p.estado === 'activo').length,
          mantenimiento: proyectores.filter(p => p.estado === 'mantenimiento').length,
          inactivos: proyectores.filter(p => p.estado === 'inactivo').length
        }
      };

      const totalActivos = computadoras.length + monitores.length + teclados.length + proyectores.length;

      res.render('dashboard', { title: 'Dashboard - Inventario', stats, totalActivos });
    } catch (err) {
      res.status(500).render('error', { title: 'Error', message: err.message });
    }
  }
};

module.exports = dashboardController;
