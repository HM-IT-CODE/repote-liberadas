import { Injectable } from '@nestjs/common';
import { PrismaClient, Prisma } from '../../../generated/prisma';
import { toNumberDecimal, formatYMD } from '../../helpers';
import { getPagosPorAnalistaReport } from '../../reports/pagos-por-analista/pagos-por-analista.report';

interface ReportePorAnalistaParams {
  fechaInicio: string;
  fechaFin: string;
  analista?: string;
}

@Injectable()
export class PagosPorAnalistaService {
  private prisma = new PrismaClient();

  async generarReporte(body: ReportePorAnalistaParams) {
    const { fechaInicio, fechaFin, analista } = body;
    const where: Prisma.PagosWhereInput = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z'),
        lte: new Date(fechaFin + 'T23:59:59.999Z'),
      };
    }
    if (analista) {
      where.Analista = { equals: analista.trim().toUpperCase() };
    }
    const pagos = await this.prisma.pagos.findMany({
      where,
      select: {
        correlativoId: true,
        Analista: true,
        Cliente: true,
        DescripcionCliente: true,
        Fecha: true,
        Banco: true,
        Monto_Bolivares: true,
        estatusConciliacion: true,
      },
      orderBy: { Fecha: 'asc' },
    });
    const pagosLimpios = pagos.map((p) => ({
      correlativoId: p.correlativoId ?? 0,
      Analista: p.Analista ?? '',
      Cliente: p.Cliente ?? '',
      DescripcionCliente: p.DescripcionCliente ?? '',
      Fecha: formatYMD(p.Fecha),
      Banco: p.Banco ?? '',
      Monto_Bolivares: toNumberDecimal(p.Monto_Bolivares),
      estatusConciliacion: p.estatusConciliacion ?? '',
    }));
    return getPagosPorAnalistaReport(pagosLimpios, body);
  }
}
