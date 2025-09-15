import { Controller, Post, Body, Res } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MontoTotalPorClienteDto } from './monto-total-por-cliente.dto';
import { MontoTotalPorClienteService } from './monto-total-por-cliente.service';
import { PrinterService } from '../../printer/printer.service';
import { getMontoTotalPorClienteReport } from '../../reports/monto-total-por-cliente/monto-total-por-cliente';
import type { Response } from 'express';

@ApiTags('reportes/monto-total-por-cliente')
@Controller('reportes/monto-total-por-cliente')
export class MontoTotalPorClienteController {
  constructor(
    private readonly montoTotalPorClienteService: MontoTotalPorClienteService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de monto total por cliente.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  async getPdf(@Body() body: MontoTotalPorClienteDto, @Res() res: Response) {
    const data = await this.montoTotalPorClienteService.generarReporte(body);
    const docDefinition = getMontoTotalPorClienteReport(data, body);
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
