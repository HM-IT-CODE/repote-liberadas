import { Module } from '@nestjs/common';
import { MontoTotalPorClienteController } from './monto-total-por-cliente.controller';
import { MontoTotalPorClienteService } from './monto-total-por-cliente.service';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [MontoTotalPorClienteController],
  providers: [MontoTotalPorClienteService],
})
export class MontoTotalPorClienteModule {}
