import express, { type Request, type Response } from "express";
import path from "path";
import prisma from "./config/database";

// Importar rutas
import computadoraRoutes from "./routes/computadoraRoutes";
import monitorRoutes from "./routes/monitorRoutes";
import kitTecladoMouseRoutes from "./routes/kitTecladoMouseRoutes";
import proyectorRoutes from "./routes/proyectorRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, "views/public")));

// Rutas de la API
app.use("/api/computadoras", computadoraRoutes);
app.use("/api/monitores", monitorRoutes);
app.use("/api/kits-teclado-mouse", kitTecladoMouseRoutes);
app.use("/api/proyectores", proyectorRoutes);

// Ruta principal - Servir página HTML
app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Rutas para vistas específicas
app.get("/computadoras", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "views", "computadoras.html"));
});

app.get("/monitores", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "views", "monitores.html"));
});

app.get("/kits", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "views", "kits.html"));
});

app.get("/proyectores", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "views", "proyectores.html"));
});

// Ruta de salud del servidor
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    message: "Sistema de Control de Inventario de Activos Tecnológicos",
    timestamp: new Date().toISOString()
  });
});

// Manejo de rutas no encontradas
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Ruta no encontrada"
  });
});

// Iniciar servidor
async function startServer() {
  try {
    // Verificar conexión con la base de datos
    await prisma.$connect();
    console.log("✅ Conexión a la base de datos establecida");

    app.listen(PORT, () => {
      console.log("🚀 Servidor iniciado correctamente");
      console.log(`📡 URL: http://localhost:${PORT}`);
      console.log(`🗄️  Base de datos: SQLite (Prisma)`);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("Endpoints disponibles:");
      console.log("  GET    /                           → Página principal");
      console.log("  GET    /health                     → Estado del servidor");
      console.log("  GET    /api/computadoras           → Listar computadoras");
      console.log("  POST   /api/computadoras           → Crear computadora");
      console.log("  GET    /api/computadoras/:id       → Obtener computadora");
      console.log("  PUT    /api/computadoras/:id       → Actualizar computadora");
      console.log("  DELETE /api/computadoras/:id       → Eliminar computadora");
      console.log("  (Similar para monitores, kits, proyectores)");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error);
    process.exit(1);
  }
}

// Manejo de cierre graceful
process.on("SIGINT", async () => {
  console.log("\n🛑 Cerrando servidor...");
  await prisma.$disconnect();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("\n🛑 Cerrando servidor...");
  await prisma.$disconnect();
  process.exit(0);
});

startServer();
