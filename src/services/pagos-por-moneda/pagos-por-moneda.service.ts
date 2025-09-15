import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorMonedaDto } from './pagos-por-moneda.dto';

@Injectable()
export class PagosPorMonedaService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorMonedaDto) {
    const { fechaInicio, fechaFin, moneda } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (moneda) {
      where.TipoMoneda = moneda;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por moneda
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.TipoMoneda;
      if (!key) return;
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    return Object.entries(totales).map(([moneda, total]) => ({
      Moneda: moneda,
      TotalPagado: total,
    }));
  }
}
