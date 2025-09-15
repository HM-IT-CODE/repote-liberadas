import type { TDocumentDefinitions, StyleDictionary } from 'pdfmake/interfaces';
import { footerSection } from '../sections/footer.section';

interface PagosPorFormaRow {
  FormaPago: string;
  TotalPagado: number;
}

interface PagosPorFormaFiltros {
  fechaInicio?: string;
  fechaFin?: string;
  formaPago?: string;
}

const styles: StyleDictionary = {
  header: {
    fontSize: 18,
    bold: true,
    margin: [0, 0, 0, 10],
    alignment: 'center',
  },
  tableHeader: {
    bold: true,
    fontSize: 13,
    color: 'black',
    alignment: 'center',
  },
};

export function pagosPorFormaPdfDefinition(
  data: PagosPorFormaRow[],
  filtros: PagosPorFormaFiltros,
): TDocumentDefinitions {
  const fechaHoy = new Date().toLocaleDateString('es-VE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const content: any[] = [];
  content.push({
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
                text: 'Pagos por Forma de Pago',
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
            text: fechaHoy,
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
  });
  if (filtros && (filtros.fechaInicio || filtros.fechaFin)) {
    content.push({
      text: `Rango: ${filtros.fechaInicio || '-'} a ${filtros.fechaFin || '-'}`,
      margin: [0, 0, 0, 2],
      alignment: 'center',
    });
  }
  if (filtros && filtros.formaPago) {
    content.push({
      text: `Forma de pago: ${filtros.formaPago}`,
      alignment: 'center',
      margin: [0, 0, 0, 2],
    });
  }
  content.push({
    text: `Total registros: ${data.length}`,
    alignment: 'center',
    margin: [0, 0, 0, 8],
  });
  content.push({
    table: {
      headerRows: 1,
      widths: ['*', '*'],
      body: [
        [
          { text: 'Forma de Pago', style: 'tableHeader', alignment: 'center' },
          { text: 'Total Pagado', style: 'tableHeader', alignment: 'center' },
        ],
        ...data.map((row) => [
          { text: row.FormaPago, alignment: 'center' },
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
  });
  return {
    styles,
    pageMargins: [40, 60, 40, 60],
    footer: footerSection,
    content,
  };
}
