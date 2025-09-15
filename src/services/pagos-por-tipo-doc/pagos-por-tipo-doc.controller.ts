import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorTipoDocService } from './pagos-por-tipo-doc.service';
import { PagosPorTipoDocDto } from './pagos-por-tipo-doc.dto';
import { pagosPorTipoDocPdfDefinition } from '../../reports/pagos-por-tipo-doc/pagos-por-tipo-doc.report';
import { PrinterService } from '../../printer/printer.service';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-tipo-doc')
@Controller('reportes/pagos-por-tipo-doc')
export class PagosPorTipoDocController {
  constructor(
    private readonly service: PagosPorTipoDocService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por tipo de documento.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorTipoDocDto })
  async getPdf(@Body() body: PagosPorTipoDocDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorTipoDocPdfDefinition(data, body);
    const pdfDoc = this.printer.createPdf(docDefinition);
    const chunks: Buffer[] = [];
    pdfDoc.on('data', (chunk) => chunks.push(chunk));
    pdfDoc.on('end', () => {
      const pdfBuffer = Buffer.concat(chunks);
      res.set({ 'Content-Type': 'application/pdf' });
      res.send(pdfBuffer);
    });
    pdfDoc.end();
  }

  @Post()
  @ApiBody({ type: PagosPorTipoDocDto })
  async generarReporte(@Body() body: PagosPorTipoDocDto) {
    return this.service.generarReporte(body);
  }
}
