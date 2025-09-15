import { Injectable } from '@nestjs/common';
import { PrismaClient, Prisma } from '../../../generated/prisma';
import { toNumberDecimal, formatYMD } from '../../helpers';
import {
  buildPagosAnuladosPorAnalistaReport,
  PagoAnuladoPorAnalistaRow,
} from '../../reports/pagos-anulados-por-analista/pagos-anulados-por-analista.report';
import { PagosAnuladosPorAnalistaDto } from './pagos-anulados-por-analista.dto';

@Injectable()
export class PagosAnuladosPorAnalistaService {
  private prisma = new PrismaClient();

  async getPagosAnuladosPorAnalista(
    dto: PagosAnuladosPorAnalistaDto,
  ): Promise<PagoAnuladoPorAnalistaRow[]> {
    const { fechaInicio, fechaFin, analista } = dto;
    const where: Prisma.PagosWhereInput = { estatusPago: 'ANULADO' };
    if (fechaInicio && fechaFin) {
      where.Fecha = {
        gte: new Date(fechaInicio + 'T00:00:00.000Z'),
        lte: new Date(fechaFin + 'T23:59:59.999Z'),
      };
    }
    // Si el analista es MARTHA o JULIAN, no filtrar por analista
    const adminAnalistas = ['MARTHA', 'JULEAN'];
    if (analista && !adminAnalistas.includes(analista.trim().toUpperCase())) {
      where.Analista = { equals: analista.trim().toUpperCase() };
    }
    const pagos = await this.prisma.pagos.findMany({
      where,
      select: {
        PK_Pagos: true,
        correlativoId: true,
        Analista: true,
        Cliente: true,
        DescripcionCliente: true,
        Fecha: true,
        Banco: true,
        Tipo_doc: true,
        Forma: true,
        TipoMoneda: true,
        Monto_Bolivares: true,
        Monto_Divisa_Cliente: true,
        Monto_Divisa_Sistema: true,
        Referencia: true,
        NroDocumento: true,
        TasaCliente: true,
        TasaSistema: true,
        DiferenciaValor_Dolares: true,
        estatusConciliacion: true,
        AnalistaConciliacion: true,
        codigoBanco: true,
        fechaConciliacionAnalista: true,
        tasaAnalista: true,
        MovimientosPago: {
          select: {
            id: true,
            tipoDocumento: true,
            numeroDocumento: true,
            vendedorAsociado: true,
          },
        },
      },
      orderBy: { Fecha: 'asc' },
    });

    // Consulta adicional para los logs de anulación por cada pago
    const pagosConLog: PagoAnuladoPorAnalistaRow[] = await Promise.all(
      pagos.map(async (p) => {
        const logs = await this.prisma.logPagos.findMany({
          where: { pagoId: p.PK_Pagos },
          orderBy: { fechaEliminacion: 'desc' },
          take: 1, // solo el más reciente si solo se usa el primero
        });
        const log = logs[0];
        return {
          correlativoId: p.correlativoId ?? p.PK_Pagos,
          analista: p.Analista ?? '',
          cliente: p.Cliente ?? '',
          descripcionCliente: p.DescripcionCliente ?? '',
          fecha: formatYMD(p.Fecha),
          banco: p.Banco ?? '',
          tipoDoc: p.Tipo_doc ?? '',
          forma: p.Forma ?? '',
          tipoMoneda: p.TipoMoneda ?? '',
          montoBolivares: toNumberDecimal(p.Monto_Bolivares),
          montoDivisaCliente: p.Monto_Divisa_Cliente
            ? toNumberDecimal(p.Monto_Divisa_Cliente)
            : null,
          montoDivisaSistema: p.Monto_Divisa_Sistema
            ? toNumberDecimal(p.Monto_Divisa_Sistema)
            : null,
          referencia: p.Referencia ?? '',
          nroDocumento: p.NroDocumento ? String(p.NroDocumento) : '',
          tasaCliente: toNumberDecimal(p.TasaCliente),
          tasaSistema: toNumberDecimal(p.TasaSistema),
          diferenciaValorDolares: toNumberDecimal(p.DiferenciaValor_Dolares),
          estatusConciliacion: p.estatusConciliacion ?? '',
          analistaConciliacion: p.AnalistaConciliacion ?? '',
          codigoBanco: p.codigoBanco ? String(p.codigoBanco) : '',
          fechaConciliacionAnalista: formatYMD(p.fechaConciliacionAnalista),
          tasaAnalista: toNumberDecimal(p.tasaAnalista),
          motivoAnulacion: log?.motivo ?? '',
          fechaAnulacion: log?.fechaEliminacion
            ? (log.fechaEliminacion instanceof Date
                ? log.fechaEliminacion
                : new Date(log.fechaEliminacion)
              )
                .toISOString()
                .slice(0, 10)
            : '',
        };
      }),
    );
    return pagosConLog;
  }

  buildReport(
    rows: PagoAnuladoPorAnalistaRow[],
    filtros: Record<string, unknown>,
  ) {
    return buildPagosAnuladosPorAnalistaReport(
      rows,
      filtros as Record<string, any>,
    );
  }
}
