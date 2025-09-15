import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorFormaService } from './pagos-por-forma.service';
import { PagosPorFormaDto } from './pagos-por-forma.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorFormaPdfDefinition } from '../../reports/pagos-por-forma/pagos-por-forma.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-forma')
@Controller('reportes/pagos-por-forma')
export class PagosPorFormaController {
  constructor(
    private readonly service: PagosPorFormaService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por forma de pago.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorFormaDto })
  async getPdf(@Body() body: PagosPorFormaDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorFormaPdfDefinition(data, body);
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
  @ApiBody({ type: PagosPorFormaDto })
  async generarReporte(@Body() body: PagosPorFormaDto) {
    return this.service.generarReporte(body);
  }
}
