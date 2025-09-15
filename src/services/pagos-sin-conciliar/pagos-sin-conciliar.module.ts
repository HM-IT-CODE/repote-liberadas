import { Module } from '@nestjs/common';
import { PagosSinConciliarService } from './pagos-sin-conciliar.service';
import { PagosSinConciliarController } from './pagos-sin-conciliar.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosSinConciliarController],
  providers: [PagosSinConciliarService],
})
export class PagosSinConciliarModule {}
