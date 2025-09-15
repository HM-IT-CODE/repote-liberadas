import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { PagosPorClienteBancoDto } from './pagos-por-cliente-banco.dto';

@Injectable()
export class PagosPorClienteBancoService {
  private prisma = new PrismaClient();

  async generarReporte(body: PagosPorClienteBancoDto) {
    const { fechaInicio, fechaFin, cliente, banco } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z').toISOString(),
        lte: new Date(fechaFin + 'T23:59:59.999Z').toISOString(),
      };
    }
    if (cliente) {
      where.Cliente = cliente;
    }
    if (banco) {
      where.Banco = banco;
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Agrupar por cliente y banco
    const totales: Record<string, Record<string, number>> = {};
    pagos.forEach((p) => {
      const clienteKey = p.Cliente || 'Sin Cliente';
      const bancoKey = p.Banco || 'Sin Banco';
      if (!totales[clienteKey]) totales[clienteKey] = {};
      totales[clienteKey][bancoKey] =
        (totales[clienteKey][bancoKey] || 0) + (Number(p.Monto_Bolivares) || 0);
    });
    // Convertir a array para el PDF
    const resultado: { Cliente: string; Banco: string; TotalPagado: number }[] =
      [];
    for (const cliente in totales) {
      for (const banco in totales[cliente]) {
        resultado.push({
          Cliente: cliente,
          Banco: banco,
          TotalPagado: totales[cliente][banco],
        });
      }
    }
    return resultado;
  }
}
