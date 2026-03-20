import prisma from "../config/database";
import type { Proyector } from "@prisma/client";

export type ProyectorInput = {
  codigo: string;
  marca: string;
  modelo: string;
  numeroSerie: string;
  resolucion: string;
  lumenes: number;
  tecnologia?: string;
  estado?: string;
  ubicacion?: string;
  responsable?: string;
  fechaAdquisicion: Date | string;
  observaciones?: string;
};

export class ProyectorModel {
  static async getAll(): Promise<Proyector[]> {
    return prisma.proyector.findMany({ orderBy: { id: "asc" } });
  }

  static async getById(id: number): Promise<Proyector | null> {
    return prisma.proyector.findUnique({ where: { id } });
  }

  static async create(data: ProyectorInput): Promise<Proyector> {
    return prisma.proyector.create({
      data: {
        ...data,
        fechaAdquisicion: new Date(data.fechaAdquisicion),
      },
    });
  }

  static async update(id: number, data: Partial<ProyectorInput>): Promise<Proyector> {
    const payload: Record<string, unknown> = { ...data };
    if (data.fechaAdquisicion) {
      payload["fechaAdquisicion"] = new Date(data.fechaAdquisicion);
    }
    return prisma.proyector.update({ where: { id }, data: payload });
  }

  static async delete(id: number): Promise<Proyector> {
    return prisma.proyector.delete({ where: { id } });
  }
}
