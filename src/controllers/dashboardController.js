const Computadora = require('../models/Computadora');
const Monitor = require('../models/Monitor');
const KitTecladoMouse = require('../models/KitTecladoMouse');
const Proyector = require('../models/Proyector');

exports.index = (req, res) => {
  const stats = {
    computadoras: {
      total: Computadora.count().total,
      porEstado: Computadora.countByEstado()
    },
    monitores: {
      total: Monitor.count().total,
      porEstado: Monitor.countByEstado()
    },
    kits: {
      total: KitTecladoMouse.count().total,
      porEstado: KitTecladoMouse.countByEstado()
    },
    proyectores: {
      total: Proyector.count().total,
      porEstado: Proyector.countByEstado()
    }
  };

  const totalActivos =
    (stats.computadoras.porEstado.find(e => e.estado === 'Activo')?.total || 0) +
    (stats.monitores.porEstado.find(e => e.estado === 'Activo')?.total || 0) +
    (stats.kits.porEstado.find(e => e.estado === 'Activo')?.total || 0) +
    (stats.proyectores.porEstado.find(e => e.estado === 'Activo')?.total || 0);

  const totalEnReparacion =
    (stats.computadoras.porEstado.find(e => e.estado === 'En Reparación')?.total || 0) +
    (stats.monitores.porEstado.find(e => e.estado === 'En Reparación')?.total || 0) +
    (stats.kits.porEstado.find(e => e.estado === 'En Reparación')?.total || 0) +
    (stats.proyectores.porEstado.find(e => e.estado === 'En Reparación')?.total || 0);

  const totalGeneral =
    stats.computadoras.total + stats.monitores.total +
    stats.kits.total + stats.proyectores.total;

  res.render('dashboard', {
    stats,
    totalGeneral,
    totalActivos,
    totalEnReparacion,
    title: 'Dashboard - Inventario de Activos',
    activePage: 'dashboard'
  });
};
