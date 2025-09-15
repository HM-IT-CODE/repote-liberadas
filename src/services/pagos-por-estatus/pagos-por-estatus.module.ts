import { Module } from '@nestjs/common';
import { PagosPorEstatusService } from './pagos-por-estatus.service';
import { PagosPorEstatusController } from './pagos-por-estatus.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorEstatusController],
  providers: [PagosPorEstatusService],
})
export class PagosPorEstatusModule {}
