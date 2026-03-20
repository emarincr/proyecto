const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'inventario.db');

// Ensure data directory exists
const fs = require('fs');
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS computadoras (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_activo TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    numero_serie TEXT,
    procesador TEXT,
    ram TEXT,
    disco_duro TEXT,
    sistema_operativo TEXT,
    estado TEXT NOT NULL DEFAULT 'activo' CHECK(estado IN ('activo', 'inactivo', 'mantenimiento', 'dado_de_baja')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_adquisicion TEXT,
    notas TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS monitores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_activo TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    numero_serie TEXT,
    tamano_pantalla TEXT,
    resolucion TEXT,
    tipo_panel TEXT,
    estado TEXT NOT NULL DEFAULT 'activo' CHECK(estado IN ('activo', 'inactivo', 'mantenimiento', 'dado_de_baja')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_adquisicion TEXT,
    notas TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS teclados_mouse (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_activo TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    numero_serie TEXT,
    tipo TEXT NOT NULL DEFAULT 'kit' CHECK(tipo IN ('kit', 'teclado', 'mouse')),
    conectividad TEXT,
    estado TEXT NOT NULL DEFAULT 'activo' CHECK(estado IN ('activo', 'inactivo', 'mantenimiento', 'dado_de_baja')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_adquisicion TEXT,
    notas TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS proyectores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_activo TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    numero_serie TEXT,
    resolucion TEXT,
    lumens TEXT,
    tecnologia TEXT,
    estado TEXT NOT NULL DEFAULT 'activo' CHECK(estado IN ('activo', 'inactivo', 'mantenimiento', 'dado_de_baja')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_adquisicion TEXT,
    notas TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );
`);

module.exports = db;
