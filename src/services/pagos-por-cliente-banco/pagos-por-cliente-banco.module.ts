import { Module } from '@nestjs/common';
import { PagosPorClienteBancoService } from './pagos-por-cliente-banco.service';
import { PagosPorClienteBancoController } from './pagos-por-cliente-banco.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorClienteBancoController],
  providers: [PagosPorClienteBancoService],
})
export class PagosPorClienteBancoModule {}
