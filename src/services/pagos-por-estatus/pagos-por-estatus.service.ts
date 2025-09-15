import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorEstatusDto } from './pagos-por-estatus.dto';

@Injectable()
export class PagosPorEstatusService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorEstatusDto) {
    const { fechaInicio, fechaFin, estatusConciliacion } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (estatusConciliacion) {
      where.EstatusConciliacion = estatusConciliacion;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por estatus de conciliación
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.estatusConciliacion;
      if (!key) return;
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    return Object.entries(totales).map(([estatus, total]) => ({
      EstatusConciliacion: estatus,
      TotalPagado: total,
    }));
  }
}
