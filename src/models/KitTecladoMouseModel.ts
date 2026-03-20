import prisma from "../config/database";
import type { KitTecladoMouse } from "@prisma/client";

export type KitTecladoMouseInput = {
  codigo: string;
  marcaTeclado: string;
  modeloTeclado: string;
  marcaMouse: string;
  modeloMouse: string;
  tipoConexion: string;
  estado?: string;
  ubicacion?: string;
  responsable?: string;
  fechaAdquisicion: Date | string;
  observaciones?: string;
};

export class KitTecladoMouseModel {
  static async getAll(): Promise<KitTecladoMouse[]> {
    return prisma.kitTecladoMouse.findMany({ orderBy: { id: "asc" } });
  }

  static async getById(id: number): Promise<KitTecladoMouse | null> {
    return prisma.kitTecladoMouse.findUnique({ where: { id } });
  }

  static async create(data: KitTecladoMouseInput): Promise<KitTecladoMouse> {
    return prisma.kitTecladoMouse.create({
      data: {
        ...data,
        fechaAdquisicion: new Date(data.fechaAdquisicion),
      },
    });
  }

  static async update(id: number, data: Partial<KitTecladoMouseInput>): Promise<KitTecladoMouse> {
    const payload: Record<string, unknown> = { ...data };
    if (data.fechaAdquisicion) {
      payload["fechaAdquisicion"] = new Date(data.fechaAdquisicion);
    }
    return prisma.kitTecladoMouse.update({ where: { id }, data: payload });
  }

  static async delete(id: number): Promise<KitTecladoMouse> {
    return prisma.kitTecladoMouse.delete({ where: { id } });
  }
}
