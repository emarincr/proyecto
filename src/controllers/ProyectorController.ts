import type { Request, Response } from "express";
import { ProyectorModel } from "../models/ProyectorModel";

export class ProyectorController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const proyectores = await ProyectorModel.getAll();
      res.json({ success: true, data: proyectores, total: proyectores.length });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener proyectores", error });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const proyector = await ProyectorModel.getById(id);
      if (!proyector) {
        res.status(404).json({ success: false, message: "Proyector no encontrado" });
        return;
      }
      res.json({ success: true, data: proyector });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener proyector", error });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const {
        codigo, marca, modelo, numeroSerie, resolucion,
        lumenes, tecnologia, estado, ubicacion,
        responsable, fechaAdquisicion, observaciones,
      } = req.body as Record<string, unknown>;

      if (!codigo || !marca || !modelo || !numeroSerie || !resolucion || !lumenes || !fechaAdquisicion) {
        res.status(400).json({ success: false, message: "Faltan campos obligatorios" });
        return;
      }

      const proyector = await ProyectorModel.create({
        codigo: String(codigo),
        marca: String(marca),
        modelo: String(modelo),
        numeroSerie: String(numeroSerie),
        resolucion: String(resolucion),
        lumenes: Number(lumenes),
        tecnologia: tecnologia ? String(tecnologia) : undefined,
        estado: estado ? String(estado) : "Disponible",
        ubicacion: ubicacion ? String(ubicacion) : undefined,
        responsable: responsable ? String(responsable) : undefined,
        fechaAdquisicion: String(fechaAdquisicion),
        observaciones: observaciones ? String(observaciones) : undefined,
      });

      res.status(201).json({ success: true, data: proyector, message: "Proyector registrado exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Código o número de serie ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al crear proyector", error });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await ProyectorModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Proyector no encontrado" });
        return;
      }

      const data = req.body as Record<string, unknown>;
      const updateData: Record<string, unknown> = {};
      const fields = ["codigo","marca","modelo","numeroSerie","resolucion","lumenes",
                      "tecnologia","estado","ubicacion","responsable","fechaAdquisicion","observaciones"];

      for (const field of fields) {
        if (data[field] !== undefined) {
          if (field === "lumenes") {
            updateData[field] = Number(data[field]);
          } else {
            updateData[field] = data[field];
          }
        }
      }

      const proyector = await ProyectorModel.update(id, updateData);
      res.json({ success: true, data: proyector, message: "Proyector actualizado exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Código o número de serie ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al actualizar proyector", error });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await ProyectorModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Proyector no encontrado" });
        return;
      }
      await ProyectorModel.delete(id);
      res.json({ success: true, message: "Proyector eliminado exitosamente" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al eliminar proyector", error });
    }
  }
}
