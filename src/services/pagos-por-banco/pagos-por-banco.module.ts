import { Module } from '@nestjs/common';
import { PagosPorBancoService } from './pagos-por-banco.service';
import { PagosPorBancoController } from './pagos-por-banco.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorBancoController],
  providers: [PagosPorBancoService],
})
export class PagosPorBancoModule {}
