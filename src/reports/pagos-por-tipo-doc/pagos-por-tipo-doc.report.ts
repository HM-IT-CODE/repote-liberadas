import type { TDocumentDefinitions, StyleDictionary } from 'pdfmake/interfaces';
import { footerSection } from '../sections/footer.section';

// PRI Modular: Definición de tipos estrictos para filtros y filas
export interface PagosPorTipoDocFiltros {
  fechaInicio?: string;
  fechaFin?: string;
  tipoDocumento?: string;
}

export interface PagosPorTipoDocRow {
  TipoDocumento: string;
  TotalPagado: number;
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

// Definición profesionalizada del PDF, igual a los demás reportes
export function pagosPorTipoDocPdfDefinition(
  data: PagosPorTipoDocRow[],
  filtros: PagosPorTipoDocFiltros,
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
                text: 'Pagos por Tipo de Documento',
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
  if (filtros && filtros.tipoDocumento) {
    content.push({
      text: `Tipo de documento: ${filtros.tipoDocumento}`,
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
          {
            text: 'Tipo de Documento',
            style: 'tableHeader',
            alignment: 'center',
          },
          { text: 'Total Pagado', style: 'tableHeader', alignment: 'center' },
        ],
        ...data.map((row) => [
          { text: row.TipoDocumento, alignment: 'center' },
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
