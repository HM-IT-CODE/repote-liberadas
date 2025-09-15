import { Module } from '@nestjs/common';
import { PagosPorUsuarioService } from './pagos-por-usuario.service';
import { PagosPorUsuarioController } from './pagos-por-usuario.controller';
import { PrinterModule } from '../../printer/printer.module';

@Module({
  imports: [PrinterModule],
  controllers: [PagosPorUsuarioController],
  providers: [PagosPorUsuarioService],
})
export class PagosPorUsuarioModule {}
