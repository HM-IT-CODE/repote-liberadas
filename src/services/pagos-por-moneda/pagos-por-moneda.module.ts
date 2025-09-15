import { Module } from '@nestjs/common';
import { PagosPorMonedaService } from './pagos-por-moneda.service';
import { PagosPorMonedaController } from './pagos-por-moneda.controller';
import { PrinterModule } from 'src/printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorMonedaController],
  providers: [PagosPorMonedaService],
})
export class PagosPorMonedaModule {}
