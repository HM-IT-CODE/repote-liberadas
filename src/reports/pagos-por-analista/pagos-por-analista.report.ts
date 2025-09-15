import type { TDocumentDefinitions, StyleDictionary } from 'pdfmake/interfaces';
import { footerSection } from '../../reports/sections/footer.section';

export interface PagoPorAnalista {
  Analista: string;
  Cliente: string;
  DescripcionCliente: string;
  Fecha: string;
  Banco: string;
  Monto_Bolivares: number;
  estatusConciliacion: string;
}

const styles: StyleDictionary = {
  header: {
    fontSize: 18,
    bold: true,
    margin: [0, 0, 0, 10],
  },
  tableHeader: {
    bold: true,
    fontSize: 13,
    color: 'black',
  },
};

export function getPagosPorAnalistaReport(
  pagos: PagoPorAnalista[],
  params: { fechaInicio?: string; fechaFin?: string; analista?: string },
): TDocumentDefinitions {
  const { fechaInicio, fechaFin, analista } = params;
  return {
    styles,
    footer: footerSection,
    pageMargins: [40, 60, 40, 60],
    content: [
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
                    text: 'Pagos por Analista',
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
      { text: `Rango: ${fechaInicio || '-'} a ${fechaFin || '-'}` },
      { text: `Analista: ${analista || 'Todos'}` },
      { text: `Total registros: ${pagos.length}` },
      { text: '\n' },
      {
        table: {
          headerRows: 1,
          widths: [80, 80, 80, '*', 60, 60, 60, 60],
          body: [
            [
              { text: 'RIF', style: 'tableHeader', alignment: 'center' },
              { text: 'Cliente', style: 'tableHeader', alignment: 'center' },
              { text: 'Fecha', style: 'tableHeader', alignment: 'center' },
              { text: 'Banco', style: 'tableHeader', alignment: 'center' },
              { text: 'Monto Bs.', style: 'tableHeader', alignment: 'center' },
              { text: 'Estatus', style: 'tableHeader', alignment: 'center' },
            ],
            ...pagos.map((p) => [
              { text: p.Cliente, alignment: 'center' },
              { text: p.DescripcionCliente, alignment: 'center' },
              { text: p.Fecha, alignment: 'center' },
              { text: p.Banco, alignment: 'center' },
              {
                text: p.Monto_Bolivares.toLocaleString('es-VE', {
                  style: 'currency',
                  currency: 'VES',
                }),
                alignment: 'center',
              },
              { text: p.estatusConciliacion, alignment: 'center' },
            ]),
          ],
        },
        layout: 'lightHorizontalLines',
      },
    ],
  };
}
