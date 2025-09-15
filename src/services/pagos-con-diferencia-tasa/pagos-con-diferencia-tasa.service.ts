import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosConDiferenciaTasaDto } from './pagos-con-diferencia-tasa.dto';

@Injectable()
export class PagosConDiferenciaTasaService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosConDiferenciaTasaDto) {
    const { fechaInicio, fechaFin, umbralDiferencia } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Filtrar por diferencia de tasa significativa
    const umbral = umbralDiferencia ?? 0;
    return pagos
      .filter((p) => Math.abs(Number(p.DiferenciaValor_Dolares) || 0) >= umbral)
      .map((p) => ({
        Cliente: p.Cliente ?? '',
        DiferenciaTasa: Number(p.DiferenciaValor_Dolares) || 0,
        Monto_Bolivares: Number(p.Monto_Bolivares) || 0,
      }));
  }
}
