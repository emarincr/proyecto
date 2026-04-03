import express from "express";
import path from "path";
import computadoraRoutes from "./routes/computadoraRoutes";
import monitorRoutes from "./routes/monitorRoutes";
import kitTecladoMouseRoutes from "./routes/kitTecladoMouseRoutes";
import proyectorRoutes from "./routes/proyectorRoutes";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "views/public")));

// Routes
app.use("/api/computadoras", computadoraRoutes);
app.use("/api/monitores", monitorRoutes);
app.use("/api/kits", kitTecladoMouseRoutes);
app.use("/api/proyectores", proyectorRoutes);

// Root route - serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

export default app;
