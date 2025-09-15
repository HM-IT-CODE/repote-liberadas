import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorBancoDto } from './pagos-por-banco.dto';

@Injectable()
export class PagosPorBancoService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorBancoDto) {
    const { fechaInicio, fechaFin, banco } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (banco) {
      where.Banco = banco;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por banco
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.Banco;
      if (!key) return;
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    return Object.entries(totales).map(([banco, total]) => ({
      Banco: banco,
      TotalPagado: total,
    }));
  }
}
