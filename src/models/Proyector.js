const db = require('../database/db');

class Proyector {
  static findAll(filters = {}) {
    let query = 'SELECT * FROM proyectores WHERE 1=1';
    const params = [];

    if (filters.estado) {
      query += ' AND estado = ?';
      params.push(filters.estado);
    }
    if (filters.tecnologia) {
      query += ' AND tecnologia = ?';
      params.push(filters.tecnologia);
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
    return db.prepare('SELECT * FROM proyectores WHERE id = ?').get(id);
  }

  static findBySerial(numero_serie) {
    return db.prepare('SELECT * FROM proyectores WHERE numero_serie = ?').get(numero_serie);
  }

  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO proyectores (numero_serie, marca, modelo, tecnologia, lumens, resolucion,
        puertos, estado, ubicacion, asignado_a, fecha_compra, horas_uso, observaciones)
      VALUES (@numero_serie, @marca, @modelo, @tecnologia, @lumens, @resolucion,
        @puertos, @estado, @ubicacion, @asignado_a, @fecha_compra, @horas_uso, @observaciones)
    `);
    const result = stmt.run(data);
    return result.lastInsertRowid;
  }

  static update(id, data) {
    const stmt = db.prepare(`
      UPDATE proyectores SET
        numero_serie = @numero_serie, marca = @marca, modelo = @modelo, tecnologia = @tecnologia,
        lumens = @lumens, resolucion = @resolucion, puertos = @puertos, estado = @estado,
        ubicacion = @ubicacion, asignado_a = @asignado_a, fecha_compra = @fecha_compra,
        horas_uso = @horas_uso, observaciones = @observaciones,
        updated_at = datetime('now','localtime')
      WHERE id = @id
    `);
    return stmt.run({ ...data, id });
  }

  static delete(id) {
    return db.prepare('DELETE FROM proyectores WHERE id = ?').run(id);
  }

  static count() {
    return db.prepare('SELECT COUNT(*) as total FROM proyectores').get();
  }

  static countByEstado() {
    return db.prepare('SELECT estado, COUNT(*) as total FROM proyectores GROUP BY estado').all();
  }
}

module.exports = Proyector;
