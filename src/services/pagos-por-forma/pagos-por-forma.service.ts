import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorFormaDto } from './pagos-por-forma.dto';

@Injectable()
export class PagosPorFormaService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorFormaDto) {
    const { fechaInicio, fechaFin, formaPago } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (formaPago) {
      where.Forma = formaPago;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por forma de pago
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.Forma;
      if (!key) return;
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    return Object.entries(totales).map(([formaPago, total]) => ({
      FormaPago: formaPago,
      TotalPagado: total,
    }));
  }
}
