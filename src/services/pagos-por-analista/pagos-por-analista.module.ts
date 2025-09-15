import { Module } from '@nestjs/common';
import { PagosPorAnalistaService } from './pagos-por-analista.service';
import { PagosPorAnalistaController } from './pagos-por-analista.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorAnalistaController],
  providers: [PagosPorAnalistaService],
})
export class PagosPorAnalistaModule {}
