import type { Request, Response } from "express";
import { ComputadoraModel } from "../models/ComputadoraModel";

export class ComputadoraController {
  // GET /api/computadoras
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const computadoras = await ComputadoraModel.getAll();
      res.json({ success: true, data: computadoras, total: computadoras.length });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener computadoras", error });
    }
  }

  // GET /api/computadoras/:id
  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const computadora = await ComputadoraModel.getById(id);
      if (!computadora) {
        res.status(404).json({ success: false, message: "Computadora no encontrada" });
        return;
      }
      res.json({ success: true, data: computadora });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener computadora", error });
    }
  }

  // POST /api/computadoras
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const {
        codigo, marca, modelo, numeroSerie, procesador,
        ramGB, almacenamientoGB, sistemaOperativo, estado,
        ubicacion, responsable, fechaAdquisicion, observaciones,
      } = req.body as Record<string, unknown>;

      if (!codigo || !marca || !modelo || !numeroSerie || !procesador ||
          !ramGB || !almacenamientoGB || !sistemaOperativo || !fechaAdquisicion) {
        res.status(400).json({ success: false, message: "Faltan campos obligatorios" });
        return;
      }

      const computadora = await ComputadoraModel.create({
        codigo: String(codigo),
        marca: String(marca),
        modelo: String(modelo),
        numeroSerie: String(numeroSerie),
        procesador: String(procesador),
        ramGB: Number(ramGB),
        almacenamientoGB: Number(almacenamientoGB),
        sistemaOperativo: String(sistemaOperativo),
        estado: estado ? String(estado) : "Disponible",
        ubicacion: ubicacion ? String(ubicacion) : undefined,
        responsable: responsable ? String(responsable) : undefined,
        fechaAdquisicion: String(fechaAdquisicion),
        observaciones: observaciones ? String(observaciones) : undefined,
      });

      res.status(201).json({ success: true, data: computadora, message: "Computadora registrada exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Código o número de serie ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al crear computadora", error });
    }
  }

  // PUT /api/computadoras/:id
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await ComputadoraModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Computadora no encontrada" });
        return;
      }

      const data = req.body as Record<string, unknown>;
      const updateData: Record<string, unknown> = {};
      const fields = ["codigo","marca","modelo","numeroSerie","procesador","ramGB",
                      "almacenamientoGB","sistemaOperativo","estado","ubicacion",
                      "responsable","fechaAdquisicion","observaciones"];

      for (const field of fields) {
        if (data[field] !== undefined) {
          if (field === "ramGB" || field === "almacenamientoGB") {
            updateData[field] = Number(data[field]);
          } else {
            updateData[field] = data[field];
          }
        }
      }

      const computadora = await ComputadoraModel.update(id, updateData);
      res.json({ success: true, data: computadora, message: "Computadora actualizada exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Código o número de serie ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al actualizar computadora", error });
    }
  }

  // DELETE /api/computadoras/:id
  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await ComputadoraModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Computadora no encontrada" });
        return;
      }
      await ComputadoraModel.delete(id);
      res.json({ success: true, message: "Computadora eliminada exitosamente" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al eliminar computadora", error });
    }
  }
}
