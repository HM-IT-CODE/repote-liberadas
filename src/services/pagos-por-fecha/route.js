import prisma from "../../../../lib/prisma";
import { getPdfMake } from "../../../../lib/pdfmakeFonts";
import getLogoBase64 from "../../../../lib/getLogoBase64";

export async function POST(req) {
  const { fechaInicio, fechaFin } = await req.json();
  const where = {};
  if (fechaInicio && fechaFin) {
    where.Fecha = { gte: fechaInicio, lte: fechaFin };
  }
  const pagos = await prisma.PK_Pagos.findMany({ where });

  // Leer logo y convertir a base64
  const logoBase64 = getLogoBase64();

  const columnas = [
    "correlativoId",
    "Analista",
    "Cliente",
    "DescripcionCliente",
    "Fecha",
    "Banco",
    "Monto_Bolivares",
    "Monto_Divisa_Cliente",
    "estatusConciliacion",
  ];
  const body = [
    columnas.map((col) => col.toUpperCase()),
    ...pagos.map((p) => columnas.map((col) => p[col] ?? "")),
  ];

  const docDefinition = {
    content: [
      {
        columns: [
          { image: `data:image/png;base64,${logoBase64}`, width: 80 },
          {
            text: "Reporte de Pagos por Fecha",
            style: "header",
            alignment: "right",
          },
        ],
      },
      {
        text: `Rango: ${fechaInicio || "-"} a ${fechaFin || "-"}`,
        margin: [0, 0, 0, 8],
      },
      {
        table: {
          headerRows: 1,
          body,
        },
        layout: "lightHorizontalLines",
      },
    ],
    styles: { header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] } },
    defaultStyle: { fontSize: 9 },
  };

  return new Promise((resolve) => {
    const pdfMake = getPdfMake();
    pdfMake.createPdf(docDefinition).getBuffer((buffer) => {
      resolve(
        new Response(buffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition":
              'attachment; filename="reporte-pagos-por-fecha.pdf"',
          },
        })
      );
    });
  });
}
