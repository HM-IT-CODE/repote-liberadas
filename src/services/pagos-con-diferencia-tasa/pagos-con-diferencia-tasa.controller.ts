import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PagosConDiferenciaTasaService } from './pagos-con-diferencia-tasa.service';
import { PagosConDiferenciaTasaDto } from './pagos-con-diferencia-tasa.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosConDiferenciaTasaReport } from '../../reports/pagos-con-diferencia-tasa/pagos-con-diferencia-tasa.report';
import type { Response } from 'express';

@ApiTags('reportes/pagos-con-diferencia-tasa')
@Controller('reportes/pagos-con-diferencia-tasa')
export class PagosConDiferenciaTasaController {
  constructor(
    private readonly service: PagosConDiferenciaTasaService,
    private readonly printer: PrinterService,
  ) {}

  @Post('pdf')
  @ApiOperation({
    summary:
      'Genera y descarga el reporte PDF de pagos con diferencia de tasa.',
  })
  @ApiResponse({
    status: 200,
    description: 'PDF generado correctamente.',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } },
    },
  })
  @ApiBody({ type: PagosConDiferenciaTasaDto })
  async getPdf(@Body() body: PagosConDiferenciaTasaDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosConDiferenciaTasaReport(data, body);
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
  @ApiBody({ type: PagosConDiferenciaTasaDto })
  async generarReporte(@Body() body: PagosConDiferenciaTasaDto) {
    return this.service.generarReporte(body);
  }
}
