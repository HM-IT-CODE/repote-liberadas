import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosSinConciliarService } from './pagos-sin-conciliar.service';
import { PagosSinConciliarDto } from './pagos-sin-conciliar.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosSinConciliarPdfDefinition } from '../../reports/pagos-sin-conciliar/pagos-sin-conciliar.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-sin-conciliar')
@Controller('reportes/pagos-sin-conciliar')
export class PagosSinConciliarController {
  constructor(
    private readonly service: PagosSinConciliarService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos sin conciliar.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosSinConciliarDto })
  async getPdf(@Body() body: PagosSinConciliarDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosSinConciliarPdfDefinition(data, body);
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
  @ApiBody({ type: PagosSinConciliarDto })
  @ApiOperation({ summary: 'Obtener datos de pagos sin conciliar' })
  async generarReporte(@Body() body: PagosSinConciliarDto) {
    return this.service.generarReporte(body);
  }
}
