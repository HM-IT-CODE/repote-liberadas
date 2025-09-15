import { Module } from '@nestjs/common';
import { PagosPorFechaService } from './pagos-por-fecha.service';
import { PagosPorFechaController } from './pagos-por-fecha.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorFechaController],
  providers: [PagosPorFechaService],
})
export class PagosPorFechaModule {}
