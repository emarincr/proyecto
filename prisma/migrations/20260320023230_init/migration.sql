-- CreateTable
CREATE TABLE "Computadora" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "codigo" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "numeroSerie" TEXT NOT NULL,
    "procesador" TEXT NOT NULL,
    "ramGB" INTEGER NOT NULL,
    "almacenamientoGB" INTEGER NOT NULL,
    "sistemaOperativo" TEXT NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'Disponible',
    "ubicacion" TEXT,
    "responsable" TEXT,
    "fechaAdquisicion" DATETIME NOT NULL,
    "observaciones" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Monitor" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "codigo" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "numeroSerie" TEXT NOT NULL,
    "pulgadas" REAL NOT NULL,
    "resolucion" TEXT NOT NULL,
    "tipoPanel" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'Disponible',
    "ubicacion" TEXT,
    "responsable" TEXT,
    "fechaAdquisicion" DATETIME NOT NULL,
    "observaciones" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "KitTecladoMouse" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "codigo" TEXT NOT NULL,
    "marcaTeclado" TEXT NOT NULL,
    "modeloTeclado" TEXT NOT NULL,
    "marcaMouse" TEXT NOT NULL,
    "modeloMouse" TEXT NOT NULL,
    "tipoConexion" TEXT NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'Disponible',
    "ubicacion" TEXT,
    "responsable" TEXT,
    "fechaAdquisicion" DATETIME NOT NULL,
    "observaciones" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Proyector" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "codigo" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "numeroSerie" TEXT NOT NULL,
    "resolucion" TEXT NOT NULL,
    "lumenes" INTEGER NOT NULL,
    "tecnologia" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'Disponible',
    "ubicacion" TEXT,
    "responsable" TEXT,
    "fechaAdquisicion" DATETIME NOT NULL,
    "observaciones" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Computadora_codigo_key" ON "Computadora"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Computadora_numeroSerie_key" ON "Computadora"("numeroSerie");

-- CreateIndex
CREATE UNIQUE INDEX "Monitor_codigo_key" ON "Monitor"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Monitor_numeroSerie_key" ON "Monitor"("numeroSerie");

-- CreateIndex
CREATE UNIQUE INDEX "KitTecladoMouse_codigo_key" ON "KitTecladoMouse"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Proyector_codigo_key" ON "Proyector"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Proyector_numeroSerie_key" ON "Proyector"("numeroSerie");
