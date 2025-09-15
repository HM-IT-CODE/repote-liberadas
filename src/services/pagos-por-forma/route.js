import prisma from "../../../../lib/prisma";
import { getPdfMake } from "../../../../lib/pdfmakeFonts";
import getLogoBase64 from "../../../../lib/getLogoBase64";

export async function POST(req) {
  const { fechaInicio, fechaFin, forma } = await req.json();
  const where = {};
  if (fechaInicio && fechaFin) {
    const fechaInicioFull = new Date(fechaInicio + "T00:00:00.000Z");
    const fechaFinFull = new Date(fechaFin + "T23:59:59.999Z");
    where.Fecha = {
      gte: fechaInicioFull.toISOString(),
      lte: fechaFinFull.toISOString(),
    };
  }
  if (forma) {
    where.Forma = { equals: forma.trim().toUpperCase() };
  }
  const pagos = await prisma.pagos.findMany({ where });
  const logoBase64 = getLogoBase64();
  const columnas = ["Forma", "Cliente", "Monto_Bolivares"];
  const encabezados = ["Forma de Pago", "Cliente", "Monto Bs."];
  const body = [
    encabezados,
    ...pagos.map((p) =>
      columnas.map((col) => (p[col] != null ? String(p[col]) : ""))
    ),
  ];
  const docDefinition = {
    content: [
      {
        columns: [
          {
            width: "*",
            stack: [
              { text: "Pagos por Forma de Pago", style: "header" },
              { text: `Rango: ${fechaInicio || "-"} a ${fechaFin || "-"}` },
              { text: `Forma: ${forma || "Todas"}` },
              { text: `Total registros: ${pagos.length}` },
            ],
          },
          {
            width: 100,
            alignment: "right",
            image: `data:image/png;base64,${logoBase64}`,
            fit: [80, 80],
          },
        ],
      },
      { text: "\n" },
      {
        table: { headerRows: 1, body },
        layout: "lightHorizontalLines",
      },
    ],
    styles: { header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] } },
    defaultStyle: { fontSize: 9, font: "Roboto" },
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
              'attachment; filename="reporte-pagos-por-forma.pdf"',
          },
        })
      );
    });
  });
}
