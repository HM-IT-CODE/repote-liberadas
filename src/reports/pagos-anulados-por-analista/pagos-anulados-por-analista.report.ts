import type { TDocumentDefinitions, StyleDictionary } from 'pdfmake/interfaces';
import { footerSection } from '../sections/footer.section';

export interface PagoAnuladoPorAnalistaRow {
  correlativoId: number;
  analista: string;
  cliente: string;
  descripcionCliente: string;
  fecha: string;
  banco: string;
  tipoDoc: string;
  forma: string;
  tipoMoneda: string;
  montoBolivares: number;
  montoDivisaCliente: number | null;
  montoDivisaSistema: number | null;
  referencia: string;
  nroDocumento: string;
  tasaCliente: number;
  tasaSistema: number;
  diferenciaValorDolares: number;
  estatusConciliacion: string;
  analistaConciliacion: string;
  codigoBanco: string;
  fechaConciliacionAnalista: string;
  tasaAnalista: number;
  motivoAnulacion: string;
  fechaAnulacion: string;
}

// Tipos extendidos para movimientos y logs
interface MovimientoPago {
  tipoDocumento?: string;
  numeroDocumento?: string;
  vendedorAsociado?: string;
  id?: number;
}
interface LogPago {
  fechaEliminacion?: string | Date;
  usuario?: string;
  motivo?: string;
  id?: number;
}
interface PagoAnuladoPorAnalistaRowExtendido extends PagoAnuladoPorAnalistaRow {
  MovimientosPago?: MovimientoPago[];
  LogPagos?: LogPago[];
}

export function buildPagosAnuladosPorAnalistaReport(
  rows: PagoAnuladoPorAnalistaRowExtendido[],
  filtros: Record<string, any>,
): TDocumentDefinitions {
  const styles: StyleDictionary = {
    header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] },
    subheader: { fontSize: 12, margin: [0, 0, 0, 5] },
    tableHeader: { bold: true, fontSize: 11, color: 'black' },
  };
  return {
    styles,
    footer: footerSection,
    pageMargins: [40, 60, 40, 60],
    content: [
      // Encabezado con logo y fecha
      {
        table: {
          widths: [90, '*', 110],
          body: [
            [
              {
                image: 'src/assets/logoQ.png',
                width: 65,
                height: 45,
                alignment: 'left',
                border: [false, false, false, false],
                margin: [0, 0, 0, 0],
              },
              {
                stack: [
                  {
                    text: 'REPORTE',
                    alignment: 'center',
                    color: '#888888',
                    bold: false,
                    fontSize: 11,
                    margin: [0, 0, 0, 2],
                  },
                  {
                    text: 'Pagos Anulados por Analista',
                    alignment: 'center',
                    color: '#003366',
                    bold: true,
                    fontSize: 17,
                  },
                ],
                alignment: 'center',
                border: [false, false, false, false],
              },
              {
                text: new Date().toLocaleDateString('es-VE', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                }),
                alignment: 'right',
                fontSize: 10,
                color: '#222',
                border: [false, false, false, false],
                margin: [0, 6, 0, 0],
              },
            ],
          ],
        },
        layout: 'noBorders',
        margin: [0, 0, 0, 18],
      },
      // Tabla principal simplificada
      {
        table: {
          headerRows: 1,
          widths: [30, 60, 60, 80, 60, 60, 60, 60],
          body: [
            [
              'ID',
              'Analista',
              'Cliente',
              'Descripción',
              'Fecha',
              'Banco',
              'Monto Bs',
              'Estatus',
            ],
            ...rows.map((row) => [
              row.correlativoId ?? '',
              row.analista ?? '',
              row.cliente ?? '',
              row.descripcionCliente ?? '',
              row.fecha ?? '',
              row.banco ?? '',
              row.montoBolivares ?? '',
              'ANULADO',
            ]),
          ],
        },
        layout: 'lightHorizontalLines',
        margin: [0, 0, 0, 20],
      },
      // Detalles por cada pago
      ...rows.flatMap((row) => {
        const movimientos: MovimientoPago[] = Array.isArray(row.MovimientosPago)
          ? row.MovimientosPago
          : [];
        const log: LogPago[] = Array.isArray(row.LogPagos) ? row.LogPagos : [];
        const detalles: any[] = [];
        detalles.push({
          text: `Detalles del Pago ID: ${row.correlativoId ?? ''}`,
          style: 'subheader',
          margin: [0, 10, 0, 2],
        });
        // Detalle extendido del pago
        detalles.push({
          table: {
            widths: ['*', '*', '*', '*'],
            body: [
              [
                { text: 'Tipo Doc', style: 'tableHeader' },
                { text: 'Forma', style: 'tableHeader' },
                { text: 'Moneda', style: 'tableHeader' },
                { text: 'Referencia', style: 'tableHeader' },
              ],
              [
                row.tipoDoc ?? '',
                row.forma ?? '',
                row.tipoMoneda ?? '',
                row.referencia ?? '',
              ],
              [
                { text: 'Nro Doc', style: 'tableHeader' },
                { text: 'Tasa Cliente', style: 'tableHeader' },
                { text: 'Tasa Sistema', style: 'tableHeader' },
                { text: 'Dif $', style: 'tableHeader' },
              ],
              [
                row.nroDocumento ?? '',
                row.tasaCliente ?? '',
                row.tasaSistema ?? '',
                row.diferenciaValorDolares ?? '',
              ],
            ],
          },
          layout: 'lightHorizontalLines',
          margin: [0, 0, 0, 5],
        });
        if (movimientos.length > 0) {
          detalles.push({
            table: {
              headerRows: 1,
              widths: ['*', '*', '*', '*'],
              body: [
                [
                  { text: 'Tipo Documento', style: 'tableHeader' },
                  { text: 'Número Documento', style: 'tableHeader' },
                  { text: 'Vendedor Asociado', style: 'tableHeader' },
                  { text: 'ID Movimiento', style: 'tableHeader' },
                ],
                ...movimientos.map((m) => [
                  m.tipoDocumento ?? '',
                  m.numeroDocumento ?? '',
                  m.vendedorAsociado ?? '',
                  m.id !== undefined ? m.id : '',
                ]),
              ],
            },
            layout: 'lightHorizontalLines',
            margin: [0, 0, 0, 5],
          });
        } else {
          detalles.push({
            text: 'Sin movimientos asociados',
            italics: true,
            fontSize: 10,
            margin: [0, 0, 0, 5],
          });
        }
        if (log.length > 0) {
          detalles.push({
            table: {
              headerRows: 1,
              widths: ['auto', 'auto', '*', 'auto', 'auto'],
              body: [
                [
                  { text: 'ID', style: 'tableHeader' },
                  { text: 'PagoId', style: 'tableHeader' },
                  { text: 'Motivo', style: 'tableHeader' },
                  { text: 'Usuario', style: 'tableHeader' },
                  { text: 'Fecha', style: 'tableHeader' },
                ],
                ...log.map((l) => [
                  l.id ?? '',
                  row.correlativoId ?? '',
                  l.motivo ?? '',
                  l.usuario ?? '',
                  l.fechaEliminacion
                    ? typeof l.fechaEliminacion === 'string'
                      ? l.fechaEliminacion
                      : new Date(
                          l.fechaEliminacion as Date,
                        ).toLocaleDateString()
                    : '',
                ]),
              ],
            },
            layout: 'lightHorizontalLines',
            margin: [0, 0, 0, 10],
          });
        } else {
          detalles.push({
            text: 'Sin log de anulación',
            italics: true,
            fontSize: 10,
            margin: [0, 0, 0, 10],
          });
        }
        return detalles;
      }),
    ],
  };
}
// ...fin de la función principal, no debe haber código duplicado ni bloques fuera de lugar...
