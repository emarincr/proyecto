const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '../../data/inventario.db');

const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS computadoras (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_serie TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    procesador TEXT,
    ram_gb INTEGER,
    almacenamiento_gb INTEGER,
    tipo_almacenamiento TEXT CHECK(tipo_almacenamiento IN ('HDD', 'SSD', 'NVMe')),
    sistema_operativo TEXT,
    tipo TEXT NOT NULL CHECK(tipo IN ('Desktop', 'Laptop', 'All-in-One', 'Workstation')),
    estado TEXT NOT NULL DEFAULT 'Activo' CHECK(estado IN ('Activo', 'En Reparación', 'Dado de Baja', 'En Bodega')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_compra TEXT,
    observaciones TEXT,
    created_at TEXT DEFAULT (datetime('now','localtime')),
    updated_at TEXT DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS monitores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_serie TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    tamano_pulgadas REAL,
    resolucion TEXT,
    tipo_panel TEXT CHECK(tipo_panel IN ('IPS', 'VA', 'TN', 'OLED', 'LED')),
    puertos TEXT,
    estado TEXT NOT NULL DEFAULT 'Activo' CHECK(estado IN ('Activo', 'En Reparación', 'Dado de Baja', 'En Bodega')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_compra TEXT,
    observaciones TEXT,
    created_at TEXT DEFAULT (datetime('now','localtime')),
    updated_at TEXT DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS kits_teclado_mouse (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_serie TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    tipo_conexion TEXT CHECK(tipo_conexion IN ('USB', 'Inalámbrico', 'Bluetooth')),
    incluye_teclado INTEGER DEFAULT 1,
    incluye_mouse INTEGER DEFAULT 1,
    idioma_teclado TEXT DEFAULT 'Español',
    estado TEXT NOT NULL DEFAULT 'Activo' CHECK(estado IN ('Activo', 'En Reparación', 'Dado de Baja', 'En Bodega')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_compra TEXT,
    observaciones TEXT,
    created_at TEXT DEFAULT (datetime('now','localtime')),
    updated_at TEXT DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS proyectores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_serie TEXT NOT NULL UNIQUE,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    tecnologia TEXT CHECK(tecnologia IN ('DLP', 'LCD', 'LED', 'Láser', 'LCoS')),
    lumens INTEGER,
    resolucion TEXT,
    puertos TEXT,
    estado TEXT NOT NULL DEFAULT 'Activo' CHECK(estado IN ('Activo', 'En Reparación', 'Dado de Baja', 'En Bodega')),
    ubicacion TEXT,
    asignado_a TEXT,
    fecha_compra TEXT,
    horas_uso INTEGER DEFAULT 0,
    observaciones TEXT,
    created_at TEXT DEFAULT (datetime('now','localtime')),
    updated_at TEXT DEFAULT (datetime('now','localtime'))
  );
`);

module.exports = db;
