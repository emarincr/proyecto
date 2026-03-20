const db = require('../database/db');

class Computadora {
  static findAll(filters = {}) {
    let query = 'SELECT * FROM computadoras WHERE 1=1';
    const params = [];

    if (filters.estado) {
      query += ' AND estado = ?';
      params.push(filters.estado);
    }
    if (filters.tipo) {
      query += ' AND tipo = ?';
      params.push(filters.tipo);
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
    return db.prepare('SELECT * FROM computadoras WHERE id = ?').get(id);
  }

  static findBySerial(numero_serie) {
    return db.prepare('SELECT * FROM computadoras WHERE numero_serie = ?').get(numero_serie);
  }

  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO computadoras (numero_serie, marca, modelo, procesador, ram_gb, almacenamiento_gb,
        tipo_almacenamiento, sistema_operativo, tipo, estado, ubicacion, asignado_a, fecha_compra, observaciones)
      VALUES (@numero_serie, @marca, @modelo, @procesador, @ram_gb, @almacenamiento_gb,
        @tipo_almacenamiento, @sistema_operativo, @tipo, @estado, @ubicacion, @asignado_a, @fecha_compra, @observaciones)
    `);
    const result = stmt.run(data);
    return result.lastInsertRowid;
  }

  static update(id, data) {
    const stmt = db.prepare(`
      UPDATE computadoras SET
        numero_serie = @numero_serie, marca = @marca, modelo = @modelo, procesador = @procesador,
        ram_gb = @ram_gb, almacenamiento_gb = @almacenamiento_gb, tipo_almacenamiento = @tipo_almacenamiento,
        sistema_operativo = @sistema_operativo, tipo = @tipo, estado = @estado, ubicacion = @ubicacion,
        asignado_a = @asignado_a, fecha_compra = @fecha_compra, observaciones = @observaciones,
        updated_at = datetime('now','localtime')
      WHERE id = @id
    `);
    return stmt.run({ ...data, id });
  }

  static delete(id) {
    return db.prepare('DELETE FROM computadoras WHERE id = ?').run(id);
  }

  static count() {
    return db.prepare('SELECT COUNT(*) as total FROM computadoras').get();
  }

  static countByEstado() {
    return db.prepare('SELECT estado, COUNT(*) as total FROM computadoras GROUP BY estado').all();
  }
}

module.exports = Computadora;
