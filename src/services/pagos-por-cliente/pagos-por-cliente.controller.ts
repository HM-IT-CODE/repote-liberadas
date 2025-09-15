/* eslint-disable prettier/prettier */
import { Controller, Post, Body, Res } from '@nestjs/common';
import { PagosPorClienteService } from './pagos-por-cliente.service';
import { PrinterService } from '../../printer/printer.service';
import type { Response } from 'express';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { ReportePorClienteDto } from 'src/services/pagos-por-cliente/reporte-por-cliente.dto';


@ApiTags('reportes/pagos-por-cliente')
@Controller('reportes/pagos-por-cliente')
export class PagosPorClienteController {
  constructor(
    private readonly service: PagosPorClienteService,
    private readonly printer: PrinterService,
  ) {}
  @ApiBody({ type: 
    ReportePorClienteDto
   })
  @Post('pdf')
  async generarReportePDF(@Body() body: any, @Res() res: Response) {
    const docDefinition = await this.service.generarReporte(body);
    const pdfDoc = this.printer.createPdf(docDefinition);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'inline; filename=pagos-por-cliente.pdf',
    );
    pdfDoc.pipe(res);
    pdfDoc.end();
  }

  @Post()
  async generarReporte(@Body() body: any) {
    return this.service.generarReporte(body);
  }
}
