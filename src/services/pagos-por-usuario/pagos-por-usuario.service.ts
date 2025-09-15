import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorUsuarioDto } from './pagos-por-usuario.dto';

@Injectable()
export class PagosPorUsuarioService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorUsuarioDto) {
    const { fechaInicio, fechaFin, usuario } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (usuario) {
      // where.UsuarioConciliador = usuario; // Campo no existe en modelo Prisma
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar y sumar por UsuarioConciliador
    const totales: Record<string, number> = {};
    pagos.forEach((p) => {
      const key = p.Analista || 'Sin usuario';
      totales[key] = (totales[key] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    return Object.entries(totales).map(([UsuarioConciliador, TotalPagado]) => ({
      UsuarioConciliador,
      TotalPagado,
    }));
  }
}
