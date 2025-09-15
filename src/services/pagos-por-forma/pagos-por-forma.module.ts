import { Module } from '@nestjs/common';
import { PagosPorFormaService } from './pagos-por-forma.service';
import { PagosPorFormaController } from './pagos-por-forma.controller';
import { PrinterModule } from 'src/printer/printer.module';


@Module({
  imports: [PrinterModule],
  controllers: [PagosPorFormaController],
  providers: [PagosPorFormaService],
})
export class PagosPorFormaModule {}
