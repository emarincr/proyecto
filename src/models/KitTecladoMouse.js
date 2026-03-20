const db = require('../database/db');

class KitTecladoMouse {
  static findAll(filters = {}) {
    let query = 'SELECT * FROM kits_teclado_mouse WHERE 1=1';
    const params = [];

    if (filters.estado) {
      query += ' AND estado = ?';
      params.push(filters.estado);
    }
    if (filters.tipo_conexion) {
      query += ' AND tipo_conexion = ?';
      params.push(filters.tipo_conexion);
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
    return db.prepare('SELECT * FROM kits_teclado_mouse WHERE id = ?').get(id);
  }

  static findBySerial(numero_serie) {
    return db.prepare('SELECT * FROM kits_teclado_mouse WHERE numero_serie = ?').get(numero_serie);
  }

  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO kits_teclado_mouse (numero_serie, marca, modelo, tipo_conexion, incluye_teclado,
        incluye_mouse, idioma_teclado, estado, ubicacion, asignado_a, fecha_compra, observaciones)
      VALUES (@numero_serie, @marca, @modelo, @tipo_conexion, @incluye_teclado,
        @incluye_mouse, @idioma_teclado, @estado, @ubicacion, @asignado_a, @fecha_compra, @observaciones)
    `);
    const result = stmt.run(data);
    return result.lastInsertRowid;
  }

  static update(id, data) {
    const stmt = db.prepare(`
      UPDATE kits_teclado_mouse SET
        numero_serie = @numero_serie, marca = @marca, modelo = @modelo, tipo_conexion = @tipo_conexion,
        incluye_teclado = @incluye_teclado, incluye_mouse = @incluye_mouse, idioma_teclado = @idioma_teclado,
        estado = @estado, ubicacion = @ubicacion, asignado_a = @asignado_a,
        fecha_compra = @fecha_compra, observaciones = @observaciones,
        updated_at = datetime('now','localtime')
      WHERE id = @id
    `);
    return stmt.run({ ...data, id });
  }

  static delete(id) {
    return db.prepare('DELETE FROM kits_teclado_mouse WHERE id = ?').run(id);
  }

  static count() {
    return db.prepare('SELECT COUNT(*) as total FROM kits_teclado_mouse').get();
  }

  static countByEstado() {
    return db.prepare('SELECT estado, COUNT(*) as total FROM kits_teclado_mouse GROUP BY estado').all();
  }
}

module.exports = KitTecladoMouse;
