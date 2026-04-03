import type { Request, Response } from "express";
import { KitTecladoMouseModel } from "../models/KitTecladoMouseModel";

export class KitTecladoMouseController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const kits = await KitTecladoMouseModel.getAll();
      res.json({ success: true, data: kits, total: kits.length });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener kits", error });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const kit = await KitTecladoMouseModel.getById(id);
      if (!kit) {
        res.status(404).json({ success: false, message: "Kit no encontrado" });
        return;
      }
      res.json({ success: true, data: kit });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al obtener kit", error });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const {
        codigo, marcaTeclado, modeloTeclado, marcaMouse,
        modeloMouse, tipoConexion, estado, ubicacion,
        responsable, fechaAdquisicion, observaciones,
      } = req.body as Record<string, unknown>;

      if (!codigo || !marcaTeclado || !modeloTeclado || !marcaMouse ||
          !modeloMouse || !tipoConexion || !fechaAdquisicion) {
        res.status(400).json({ success: false, message: "Faltan campos obligatorios" });
        return;
      }

      const kit = await KitTecladoMouseModel.create({
        codigo: String(codigo),
        marcaTeclado: String(marcaTeclado),
        modeloTeclado: String(modeloTeclado),
        marcaMouse: String(marcaMouse),
        modeloMouse: String(modeloMouse),
        tipoConexion: String(tipoConexion),
        estado: estado ? String(estado) : "Disponible",
        ubicacion: ubicacion ? String(ubicacion) : undefined,
        responsable: responsable ? String(responsable) : undefined,
        fechaAdquisicion: String(fechaAdquisicion),
        observaciones: observaciones ? String(observaciones) : undefined,
      });

      res.status(201).json({ success: true, data: kit, message: "Kit registrado exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Codigo ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al crear kit", error });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await KitTecladoMouseModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Kit no encontrado" });
        return;
      }

      const data = req.body as Record<string, unknown>;
      const updateData: Record<string, unknown> = {};
      const fields = ["codigo","marcaTeclado","modeloTeclado","marcaMouse","modeloMouse",
                      "tipoConexion","estado","ubicacion","responsable","fechaAdquisicion","observaciones"];

      for (const field of fields) {
        if (data[field] !== undefined) {
          updateData[field] = data[field];
        }
      }

      const kit = await KitTecladoMouseModel.update(id, updateData);
      res.json({ success: true, data: kit, message: "Kit actualizado exitosamente" });
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code === "P2002") {
        res.status(409).json({ success: false, message: "Codigo ya existe" });
        return;
      }
      res.status(500).json({ success: false, message: "Error al actualizar kit", error });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id ?? "0");
      const existing = await KitTecladoMouseModel.getById(id);
      if (!existing) {
        res.status(404).json({ success: false, message: "Kit no encontrado" });
        return;
      }
      await KitTecladoMouseModel.delete(id);
      res.json({ success: true, message: "Kit eliminado exitosamente" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error al eliminar kit", error });
    }
  }
}
