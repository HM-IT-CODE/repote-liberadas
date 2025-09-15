import { Module } from '@nestjs/common';
import { PagosConDiferenciaTasaService } from './pagos-con-diferencia-tasa.service';
import { PagosConDiferenciaTasaController } from './pagos-con-diferencia-tasa.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosConDiferenciaTasaController],
  providers: [PagosConDiferenciaTasaService],
})
export class PagosConDiferenciaTasaModule {}
