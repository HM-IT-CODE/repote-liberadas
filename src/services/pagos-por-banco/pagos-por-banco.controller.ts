import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorBancoService } from './pagos-por-banco.service';
import { PagosPorBancoDto } from './pagos-por-banco.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorBancoPdfDefinition } from '../../reports/pagos-por-banco/pagos-por-banco.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-banco')
@Controller('reportes/pagos-por-banco')
export class PagosPorBancoController {
  constructor(
    private readonly service: PagosPorBancoService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por banco.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorBancoDto })
  async getPdf(@Body() body: PagosPorBancoDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorBancoPdfDefinition(data, body);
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
  @ApiBody({ type: PagosPorBancoDto })
  async generarReporte(@Body() body: PagosPorBancoDto) {
    return this.service.generarReporte(body);
  }
}
