import { Module } from '@nestjs/common';
import { PagosAnuladosPorAnalistaService } from './pagos-anulados-por-analista.service';
import { PagosAnuladosPorAnalistaController } from './pagos-anulados-por-analista.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosAnuladosPorAnalistaController],
  providers: [PagosAnuladosPorAnalistaService],
})
export class PagosAnuladosPorAnalistaModule {}
