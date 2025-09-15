/* eslint-disable prettier/prettier */
import type { TDocumentDefinitions, StyleDictionary } from 'pdfmake/interfaces';
import { footerSection } from '../../reports/sections/footer.section';

export interface PagoPorCliente {
  Cliente: string;
  DescripcionCliente: string;
  Monto_Bolivares: number;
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

export function getPagosPorClienteReport(
  pagos: PagoPorCliente[],
): TDocumentDefinitions {
  return {
    styles,
    // Header visual como parte del content para alineación perfecta
    footer: footerSection,
    pageMargins: [40, 60, 40, 60],
    content: [
      {
        table: {
          widths: [90, '*', 110],
          body: [
            [
              // Logo a la izquierda
              {
                image: 'src/assets/logoQ.png',
                width: 65,
                height: 45,
                alignment: 'left',
                border: [false, false, false, false],
                margin: [0, 0, 0, 0],
              },
              // Títulos centrados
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
                    text: 'Pagos por Cliente',
                    alignment: 'center',
                    color: '#003366',
                    bold: true,
                    fontSize: 17,
                  },
                ],
                alignment: 'center',
                border: [false, false, false, false],
              },
              // Fecha a la derecha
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
      {
        table: {
          headerRows: 1,
          widths: ['*', '*', '*'],
          body: [
            [
              { text: 'Cliente', style: 'tableHeader' },
              { text: 'Descripción', style: 'tableHeader' },
              { text: 'Monto Bs.', style: 'tableHeader' },
            ],
            ...pagos.map((p) => [
              p.Cliente,
              p.DescripcionCliente,
              p.Monto_Bolivares.toLocaleString('es-VE', {
                style: 'currency',
                currency: 'VES',
              }),
            ]),
          ],
        },
        layout: 'lightHorizontalLines',
      },
    ],
  };
}
