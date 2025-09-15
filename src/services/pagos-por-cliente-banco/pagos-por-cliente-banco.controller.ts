import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorClienteBancoService } from './pagos-por-cliente-banco.service';
import { PagosPorClienteBancoDto } from './pagos-por-cliente-banco.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorClienteBancoPdfDefinition } from '../../reports/pagos-por-cliente-banco/pagos-por-cliente-banco.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-cliente-banco')
@Controller('reportes/pagos-por-cliente-banco')
export class PagosPorClienteBancoController {
  constructor(
    private readonly service: PagosPorClienteBancoService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por cliente y banco.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorClienteBancoDto })
  async getPdf(@Body() body: PagosPorClienteBancoDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorClienteBancoPdfDefinition(data, body);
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
  @ApiBody({ type: PagosPorClienteBancoDto })
  async generarReporte(@Body() body: PagosPorClienteBancoDto) {
    return this.service.generarReporte(body);
  }
}
