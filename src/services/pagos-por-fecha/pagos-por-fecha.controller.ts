import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorFechaService } from './pagos-por-fecha.service';
import { PagosPorFechaDto } from './pagos-por-fecha.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorFechaPdfDefinition } from '../../reports/pagos-por-fecha/pagos-por-fecha.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-fecha')
@Controller('reportes/pagos-por-fecha')
export class PagosPorFechaController {
  constructor(
    private readonly service: PagosPorFechaService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por fecha.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorFechaDto })
  async getPdf(@Body() body: PagosPorFechaDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorFechaPdfDefinition(data, body);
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
  @ApiBody({ type: PagosPorFechaDto })
  async generarReporte(@Body() body: PagosPorFechaDto) {
    return this.service.generarReporte(body);
  }
}
