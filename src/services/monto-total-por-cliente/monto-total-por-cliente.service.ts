import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { MontoTotalPorClienteDto } from './monto-total-por-cliente.dto';

@Injectable()
export class MontoTotalPorClienteService {
  private prisma = new PrismaClient();

  async generarReporte(body: MontoTotalPorClienteDto) {
    const { fechaInicio, fechaFin, cliente } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (cliente) {
      where.Cliente = cliente;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por cliente
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.Cliente;
      if (!key) return; // Ignorar registros sin cliente
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    // Devuelve un array de objetos para el PDF
    return Object.entries(totales).map(([cliente, total]) => ({
      Cliente: cliente,
      TotalPagado: total,
    }));
  }
}
