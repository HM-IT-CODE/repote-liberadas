import type { TDocumentDefinitions, StyleDictionary } from 'pdfmake/interfaces';

import { footerSection } from '../sections/footer.section';

export interface MontoTotalPorCliente {
  Cliente: string;
  TotalPagado: number;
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
    alignment: 'center',
  },
};

export function getMontoTotalPorClienteReport(
  data: MontoTotalPorCliente[],
  params: { fechaInicio?: string; fechaFin?: string; cliente?: string },
): TDocumentDefinitions {
  const { fechaInicio, fechaFin, cliente } = params;
  return {
    styles,
    pageMargins: [40, 60, 40, 60],
    // header: headerSection({
    //   title: 'REPORTE',
    //   subTitle: 'Monto Total por Cliente',
    //   showLogo: true,
    //   showDate: true,
    // }),
    footer: footerSection,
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
                    text: 'Monto Total por Cliente',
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
      {
        text: `Rango: ${fechaInicio || '-'} a ${fechaFin || '-'}`,
        alignment: 'center',
        margin: [0, 0, 0, 2],
      },
      {
        text: cliente
          ? `Cliente: ${cliente}`
          : `Total clientes: ${data.length}`,
        alignment: 'center',
        margin: [0, 0, 0, 8],
      },
      { text: '\n' },
      {
        table: {
          headerRows: 1,
          widths: ['*', 120],
          body: [
            [
              { text: 'RIF', style: 'tableHeader', alignment: 'center' },
              {
                text: 'Total Pagado Bs.',
                style: 'tableHeader',
                alignment: 'center',
              },
            ],
            ...data.map((row) => [
              { text: row.Cliente, alignment: 'center' },
              {
                text: row.TotalPagado.toLocaleString('es-VE', {
                  style: 'currency',
                  currency: 'VES',
                }),
                alignment: 'center',
              },
            ]),
          ],
        },
        layout: 'lightHorizontalLines',
      },
    ],
  };
}
