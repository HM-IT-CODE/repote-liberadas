import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiTags, ApiBody, ApiOperation } from '@nestjs/swagger';
import { PagosPorUsuarioService } from './pagos-por-usuario.service';
import { PagosPorUsuarioDto } from './pagos-por-usuario.dto';
import { PrinterService } from '../../printer/printer.service';
import { pagosPorUsuarioPdfDefinition } from '../../reports/pagos-por-usuario/pagos-por-usuario.report';
import type { Response } from 'express';

@ApiTags('reportes')
@Controller('reportes/pagos-por-usuario')
export class PagosPorUsuarioController {
  constructor(
    private readonly service: PagosPorUsuarioService,
    private readonly printer: PrinterService,
  ) {}

  @Post()
  @ApiBody({ type: PagosPorUsuarioDto })
  @ApiOperation({ summary: 'Obtener datos de pagos por usuario conciliador' })
  async generarReporte(@Body() body: PagosPorUsuarioDto) {
    return this.service.generarReporte(body);
  }

  @Post('pdf')
  @ApiBody({ type: PagosPorUsuarioDto })
  @ApiOperation({ summary: 'Descargar PDF de pagos por usuario conciliador' })
  async getPdf(@Body() body: PagosPorUsuarioDto, @Res() res: Response) {
    const data = await this.service.generarReporte(body);
    const docDefinition = pagosPorUsuarioPdfDefinition(data, body);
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
