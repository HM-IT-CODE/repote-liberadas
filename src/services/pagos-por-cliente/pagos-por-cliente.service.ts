import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { getPagosPorClienteReport } from '../../reports/pagos-por-cliente/pagos-por-cliente.report';

interface ReportePorClienteParams {
  fechaInicio: string;
  fechaFin: string;
  cliente: string;
}

@Injectable()
export class PagosPorClienteService {
  private prisma = new PrismaClient();

  async generarReporte(body: ReportePorClienteParams) {
    const { fechaInicio, fechaFin, cliente } = body;
    const where: Record<string, any> = {};
    if (fechaInicio && fechaFin) {
      const fechaInicioFull = new Date(fechaInicio + 'T00:00:00.000Z');
      const fechaFinFull = new Date(fechaFin + 'T23:59:59.999Z');
      where.Fecha = {
        gte: fechaInicioFull.toISOString(),
        lte: fechaFinFull.toISOString(),
      };
    }
    if (cliente) {
      where.Cliente = { equals: cliente.trim().toUpperCase() };
    }
    const pagos = await this.prisma.pagos.findMany({ where });
    // Limpiar nulls para cumplir con la interfaz PagoPorCliente
    const pagosLimpios = pagos.map((p) => ({
      Cliente: p.Cliente ?? '',
      DescripcionCliente: p.DescripcionCliente ?? '',
      Monto_Bolivares:
        typeof p.Monto_Bolivares === 'object' &&
        p.Monto_Bolivares !== null &&
        typeof p.Monto_Bolivares.toNumber === 'function'
          ? p.Monto_Bolivares.toNumber()
          : Number(p.Monto_Bolivares ?? 0),
    }));
    return getPagosPorClienteReport(pagosLimpios);
  }
}
