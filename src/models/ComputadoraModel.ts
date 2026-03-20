import prisma from "../config/database";
import type { Computadora } from "@prisma/client";

export type ComputadoraInput = {
  codigo: string;
  marca: string;
  modelo: string;
  numeroSerie: string;
  procesador: string;
  ramGB: number;
  almacenamientoGB: number;
  sistemaOperativo: string;
  estado?: string;
  ubicacion?: string;
  responsable?: string;
  fechaAdquisicion: Date | string;
  observaciones?: string;
};

export class ComputadoraModel {
  static async getAll(): Promise<Computadora[]> {
    return prisma.computadora.findMany({ orderBy: { id: "asc" } });
  }

  static async getById(id: number): Promise<Computadora | null> {
    return prisma.computadora.findUnique({ where: { id } });
  }

  static async getByCodigo(codigo: string): Promise<Computadora | null> {
    return prisma.computadora.findUnique({ where: { codigo } });
  }

  static async create(data: ComputadoraInput): Promise<Computadora> {
    return prisma.computadora.create({
      data: {
        ...data,
        fechaAdquisicion: new Date(data.fechaAdquisicion),
      },
    });
  }

  static async update(id: number, data: Partial<ComputadoraInput>): Promise<Computadora> {
    const payload: Record<string, unknown> = { ...data };
    if (data.fechaAdquisicion) {
      payload["fechaAdquisicion"] = new Date(data.fechaAdquisicion);
    }
    return prisma.computadora.update({ where: { id }, data: payload });
  }

  static async delete(id: number): Promise<Computadora> {
    return prisma.computadora.delete({ where: { id } });
  }
}
