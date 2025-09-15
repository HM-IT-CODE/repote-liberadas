import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosPorMonedaService } from './pagos-por-moneda.service';
import { PagosPorMonedaDto } from './pagos-por-moneda.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorMonedaPdfDefinition } from '../../reports/pagos-por-moneda/pagos-por-moneda.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-por-moneda')
@Controller('reportes/pagos-por-moneda')
export class PagosPorMonedaController {
  constructor(
    private readonly service: PagosPorMonedaService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary: 'Genera y descarga el reporte PDF de pagos por moneda.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosPorMonedaDto })
  async getPdf(@Body() body: PagosPorMonedaDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorMonedaPdfDefinition(data, body);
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
  @ApiBody({ type: PagosPorMonedaDto })
  async generarReporte(@Body() body: PagosPorMonedaDto) {
    return this.service.generarReporte(body);
  }
}
