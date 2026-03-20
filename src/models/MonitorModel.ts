import prisma from "../config/database";
import type { Monitor } from "@prisma/client";

export type MonitorInput = {
  codigo: string;
  marca: string;
  modelo: string;
  numeroSerie: string;
  pulgadas: number;
  resolucion: string;
  tipoPanel?: string;
  estado?: string;
  ubicacion?: string;
  responsable?: string;
  fechaAdquisicion: Date | string;
  observaciones?: string;
};

export class MonitorModel {
  static async getAll(): Promise<Monitor[]> {
    return prisma.monitor.findMany({ orderBy: { id: "asc" } });
  }

  static async getById(id: number): Promise<Monitor | null> {
    return prisma.monitor.findUnique({ where: { id } });
  }

  static async create(data: MonitorInput): Promise<Monitor> {
    return prisma.monitor.create({
      data: {
        ...data,
        fechaAdquisicion: new Date(data.fechaAdquisicion),
      },
    });
  }

  static async update(id: number, data: Partial<MonitorInput>): Promise<Monitor> {
    const payload: Record<string, unknown> = { ...data };
    if (data.fechaAdquisicion) {
      payload["fechaAdquisicion"] = new Date(data.fechaAdquisicion);
    }
    return prisma.monitor.update({ where: { id }, data: payload });
  }

  static async delete(id: number): Promise<Monitor> {
    return prisma.monitor.delete({ where: { id } });
  }
}
