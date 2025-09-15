import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosSinConciliarDto } from './pagos-sin-conciliar.dto';
import { PagosSinConciliarRow } from '../../reports/pagos-sin-conciliar/pagos-sin-conciliar.report';

@Injectable()
export class PagosSinConciliarService {
  private prisma = new PrismaClient();

  async generarReporte(
    body: PagosSinConciliarDto,
  ): Promise<PagosSinConciliarRow[]> {
    const { fechaInicio, fechaFin } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    where.estatusConciliacion = 'NO_CONFIRMADO';
    const pagos = await this.prisma.pagos.findMany({ where });
    return pagos.map((p) => ({
      Cliente: p.Cliente ?? '',
      Banco: p.Banco ?? '',
      Monto_Bolivares: Number(p.Monto_Bolivares) || 0,
    }));
  }
}
