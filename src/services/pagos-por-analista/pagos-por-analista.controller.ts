import { Controller, Post, Body, Res } from '@nestjs/common';
import { ApiQuery, ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorAnalistaDto } from './pagos-por-analista.dto';
import { PagosPorAnalistaService } from './pagos-por-analista.service';
import { PrinterService } from '../../printer/printer.service';

import type { Response } from 'express';

@ApiTags('reportes/pagos-por-analista')
@Controller('reportes/pagos-por-analista')
export class PagosPorAnalistaController {
  constructor(
    private readonly pagosPorAnalistaService: PagosPorAnalistaService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por analista.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  async getPdf(@Body() body: PagosPorAnalistaDto, @Res() res: Response) {
    // Generar la definición PDF directamente
    const docDefinition =
      await this.pagosPorAnalistaService.generarReporte(body);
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
}
