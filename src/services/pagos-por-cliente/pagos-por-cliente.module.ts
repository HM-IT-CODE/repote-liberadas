import { Module } from '@nestjs/common';
import { PagosPorClienteController } from './pagos-por-cliente.controller';
import { PagosPorClienteService } from './pagos-por-cliente.service';
import { PrinterModule } from '../../printer/printer.module'; // <--- IMPORTANTE
@Module({
  imports: [PrinterModule], // <--- AGREGA ESTO
  controllers: [PagosPorClienteController],
  providers: [PagosPorClienteService],
})
export class PagosPorClienteModule {}
