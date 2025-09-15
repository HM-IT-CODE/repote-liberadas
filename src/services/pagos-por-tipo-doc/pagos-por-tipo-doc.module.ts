import { Module } from '@nestjs/common';
import { PagosPorTipoDocService } from './pagos-por-tipo-doc.service';
import { PagosPorTipoDocController } from './pagos-por-tipo-doc.controller';
import { PrinterModule } from 'src/printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorTipoDocController],
  providers: [PagosPorTipoDocService],
})
export class PagosPorTipoDocModule {}
