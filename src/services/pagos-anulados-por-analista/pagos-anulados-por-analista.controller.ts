import { Controller, Post, Body, Res } from '@nestjs/common';
import type { Response } from 'express';
import { PrinterService } from '../../printer/printer.service';
import { PagosAnuladosPorAnalistaService } from './pagos-anulados-por-analista.service';
import { PagosAnuladosPorAnalistaDto } from './pagos-anulados-por-analista.dto';

@Controller('reportes/pagos-anulados-por-analista')
export class PagosAnuladosPorAnalistaController {
  constructor(
    private readonly service: PagosAnuladosPorAnalistaService,
    private readonly printerService: PrinterService,
  ) {}

  @Post('pdf')
  async generarPdf(
    @Body() dto: PagosAnuladosPorAnalistaDto,
    @Res() res: Response,
  ) {
    const rows = await this.service.getPagosAnuladosPorAnalista(dto);
    const filtros: Record<string, unknown> = { ...dto };
    const docDefinition = this.service.buildReport(rows, filtros);
    const pdfDoc = this.printerService.createPdf(docDefinition);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename=pagos-anulados-por-analista.pdf',
    });
    pdfDoc.pipe(res);
    pdfDoc.end();
  }
}
