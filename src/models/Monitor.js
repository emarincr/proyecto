const db = require('../database');

class Monitor {
  static getAll() {
    return db.prepare('SELECT * FROM monitores ORDER BY created_at DESC').all();
  }

  static getById(id) {
    return db.prepare('SELECT * FROM monitores WHERE id = ?').get(id);
  }

  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO monitores
        (codigo_activo, marca, modelo, numero_serie, tamano_pantalla, resolucion, tipo_panel, estado, ubicacion, asignado_a, fecha_adquisicion, notas)
      VALUES
        (@codigo_activo, @marca, @modelo, @numero_serie, @tamano_pantalla, @resolucion, @tipo_panel, @estado, @ubicacion, @asignado_a, @fecha_adquisicion, @notas)
    `);
    const result = stmt.run(data);
    return result.lastInsertRowid;
  }

  static update(id, data) {
    const stmt = db.prepare(`
      UPDATE monitores SET
        codigo_activo = @codigo_activo,
        marca = @marca,
        modelo = @modelo,
        numero_serie = @numero_serie,
        tamano_pantalla = @tamano_pantalla,
        resolucion = @resolucion,
        tipo_panel = @tipo_panel,
        estado = @estado,
        ubicacion = @ubicacion,
        asignado_a = @asignado_a,
        fecha_adquisicion = @fecha_adquisicion,
        notas = @notas,
        updated_at = datetime('now')
      WHERE id = @id
    `);
    return stmt.run({ ...data, id });
  }

  static delete(id) {
    return db.prepare('DELETE FROM monitores WHERE id = ?').run(id);
  }

  static search(query) {
    const like = `%${query}%`;
    return db.prepare(`
      SELECT * FROM monitores
      WHERE codigo_activo LIKE ? OR marca LIKE ? OR modelo LIKE ? OR asignado_a LIKE ? OR ubicacion LIKE ?
      ORDER BY created_at DESC
    `).all(like, like, like, like, like);
  }

  static countByStatus() {
    return db.prepare(`
      SELECT estado, COUNT(*) as total FROM monitores GROUP BY estado
    `).all();
  }
}

module.exports = Monitor;
