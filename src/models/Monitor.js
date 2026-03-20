const db = require('../database/db');

class Monitor {
  static findAll(filters = {}) {
    let query = 'SELECT * FROM monitores WHERE 1=1';
    const params = [];

    if (filters.estado) {
      query += ' AND estado = ?';
      params.push(filters.estado);
    }
    if (filters.tipo_panel) {
      query += ' AND tipo_panel = ?';
      params.push(filters.tipo_panel);
    }
    if (filters.search) {
      query += ' AND (numero_serie LIKE ? OR marca LIKE ? OR modelo LIKE ? OR asignado_a LIKE ?)';
      const s = `%${filters.search}%`;
      params.push(s, s, s, s);
    }

    query += ' ORDER BY created_at DESC';
    return db.prepare(query).all(...params);
  }

  static findById(id) {
    return db.prepare('SELECT * FROM monitores WHERE id = ?').get(id);
  }

  static findBySerial(numero_serie) {
    return db.prepare('SELECT * FROM monitores WHERE numero_serie = ?').get(numero_serie);
  }

  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO monitores (numero_serie, marca, modelo, tamano_pulgadas, resolucion, tipo_panel,
        puertos, estado, ubicacion, asignado_a, fecha_compra, observaciones)
      VALUES (@numero_serie, @marca, @modelo, @tamano_pulgadas, @resolucion, @tipo_panel,
        @puertos, @estado, @ubicacion, @asignado_a, @fecha_compra, @observaciones)
    `);
    const result = stmt.run(data);
    return result.lastInsertRowid;
  }

  static update(id, data) {
    const stmt = db.prepare(`
      UPDATE monitores SET
        numero_serie = @numero_serie, marca = @marca, modelo = @modelo, tamano_pulgadas = @tamano_pulgadas,
        resolucion = @resolucion, tipo_panel = @tipo_panel, puertos = @puertos, estado = @estado,
        ubicacion = @ubicacion, asignado_a = @asignado_a, fecha_compra = @fecha_compra,
        observaciones = @observaciones, updated_at = datetime('now','localtime')
      WHERE id = @id
    `);
    return stmt.run({ ...data, id });
  }

  static delete(id) {
    return db.prepare('DELETE FROM monitores WHERE id = ?').run(id);
  }

  static count() {
    return db.prepare('SELECT COUNT(*) as total FROM monitores').get();
  }

  static countByEstado() {
    return db.prepare('SELECT estado, COUNT(*) as total FROM monitores GROUP BY estado').all();
  }
}

module.exports = Monitor;
