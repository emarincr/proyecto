import type { Request, Response } from "express";
import { MonitorModel } from "../models/MonitorModel";

export class MonitorController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const monitors = await MonitorModel.getAll();
      res.json({ success: true, data: monitors, total: monitors.length });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener monitores", error });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const monitor = await MonitorModel.getById(id);
      if (!monitor) {
        res.status(404).json({ success: false, message: "Monitor no encontrado" });
        return;
      }
      res.json({ success: true, data: monitor });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener monitor", error });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const {
        codigo, marca, modelo, numeroSerie, pulgadas,
        resolucion, tipoPanel, estado, ubicacion,
        responsable, fechaAdquisicion, observaciones,
      } = req.body as Record<string, unknown>;

      if (!codigo || !marca || !modelo || !numeroSerie || !pulgadas || !resolucion || !fechaAdquisicion) {
        res.status(400).json({ success: false, message: "Faltan campos obligatorios" });
        return;
      }

      const monitor = await MonitorModel.create({
        codigo: String(codigo),
        marca: String(marca),
        modelo: String(modelo),
        numeroSerie: String(numeroSerie),
        pulgadas: Number(pulgadas),
        resolucion: String(resolucion),
        tipoPanel: tipoPanel ? String(tipoPanel) : undefined,
        estado: estado ? String(estado) : "Disponible",
        ubicacion: ubicacion ? String(ubicacion) : undefined,
        responsable: responsable ? String(responsable) : undefined,
        fechaAdquisicion: String(fechaAdquisicion),
        observaciones: observaciones ? String(observaciones) : undefined,
      });

      res.status(201).json({ success: true, data: monitor, message: "Monitor registrado exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Código o número de serie ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al crear monitor", error });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await MonitorModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Monitor no encontrado" });
        return;
      }

      const data = req.body as Record<string, unknown>;
      const updateData: Record<string, unknown> = {};
      const fields = ["codigo","marca","modelo","numeroSerie","pulgadas","resolucion",
                      "tipoPanel","estado","ubicacion","responsable","fechaAdquisicion","observaciones"];

      for (const field of fields) {
        if (data[field] !== undefined) {
          if (field === "pulgadas") {
            updateData[field] = Number(data[field]);
          } else {
            updateData[field] = data[field];
          }
        }
      }

      const monitor = await MonitorModel.update(id, updateData);
      res.json({ success: true, data: monitor, message: "Monitor actualizado exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Código o número de serie ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al actualizar monitor", error });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await MonitorModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Monitor no encontrado" });
        return;
      }
      await MonitorModel.delete(id);
      res.json({ success: true, message: "Monitor eliminado exitosamente" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al eliminar monitor", error });
    }
  }
}
