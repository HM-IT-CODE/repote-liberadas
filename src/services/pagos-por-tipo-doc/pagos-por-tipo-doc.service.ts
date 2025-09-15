import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorTipoDocDto } from './pagos-por-tipo-doc.dto';

@Injectable()
export class PagosPorTipoDocService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorTipoDocDto) {
    const { fechaInicio, fechaFin, tipoDocumento } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (tipoDocumento) {
      where.Tipo_doc = tipoDocumento;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por tipo de documento
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.Tipo_doc;
      if (!key) return;
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    return Object.entries(totales).map(([tipoDocumento, total]) => ({
      TipoDocumento: tipoDocumento,
      TotalPagado: total,
    }));
  }
}
