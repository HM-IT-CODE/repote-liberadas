import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorFechaDto } from './pagos-por-fecha.dto';

@Injectable()
export class PagosPorFechaService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorFechaDto) {
    const { fechaInicio, fechaFin, moneda } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar por fecha (solo día), sumar según parámetro 'moneda', y contar pagos
    const totales: Record<string, number> = {};
    const conteos: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.Fecha
        ? new Date(p.Fecha).toISOString().slice(0, 10)
        : 'Sin Fecha';
      let monto = 0;
      if (moneda === 'bs') {
        monto =
          p.Monto_Bolivares !== null && p.Monto_Bolivares !== undefined
            ? Number(p.Monto_Bolivares)
            : 0;
      } else if (moneda === 'usd') {
        monto =
          p.Monto_Divisa_Cliente !== null &&
          p.Monto_Divisa_Cliente !== undefined
            ? Number(p.Monto_Divisa_Cliente)
            : 0;
      } else {
        // Si no se especifica moneda, sumar ambos si existen
        if (p.Monto_Bolivares !== null && p.Monto_Bolivares !== undefined) {
          monto = Number(p.Monto_Bolivares);
        } else if (
          p.Monto_Divisa_Cliente !== null &&
          p.Monto_Divisa_Cliente !== undefined
        ) {
          monto = Number(p.Monto_Divisa_Cliente);
        } else {
          monto = 0;
        }
      }
      totales[key] = (totales[key] || 0) + monto;
      conteos[key] = (conteos[key] || 0) + 1;
    });
    return Object.entries(totales).map(([fecha, total]) => ({
      Fecha: fecha,
      TotalPagado: total,
      CantidadPagos: conteos[fecha],
    }));
  }
}
