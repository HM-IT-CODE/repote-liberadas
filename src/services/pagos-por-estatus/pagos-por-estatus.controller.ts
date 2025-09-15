import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorEstatusService } from './pagos-por-estatus.service';
import { PagosPorEstatusDto } from './pagos-por-estatus.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorEstatusPdfDefinition } from '../../reports/pagos-por-estatus/pagos-por-estatus.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-estatus')
@Controller('reportes/pagos-por-estatus')
export class PagosPorEstatusController {
  constructor(
    private readonly service: PagosPorEstatusService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por estatus.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorEstatusDto })
  async getPdf(@Body() body: PagosPorEstatusDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorEstatusPdfDefinition(data, body);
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
  @ApiBody({ type: PagosPorEstatusDto })
  async generarReporte(@Body() body: PagosPorEstatusDto) {
    return this.service.generarReporte(body);
  }
}
