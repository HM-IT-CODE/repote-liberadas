import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { PagosPorClienteModule } from './services/pagos-por-cliente/pagos-por-cliente.module';
import { PagosPorAnalistaModule } from './services/pagos-por-analista/pagos-por-analista.module';
import { MontoTotalPorClienteModule } from './services/monto-total-por-cliente/monto-total-por-cliente.module';
import { PagosPorBancoModule } from './services/pagos-por-banco/pagos-por-banco.module';
import { PagosPorTipoDocModule } from './services/pagos-por-tipo-doc/pagos-por-tipo-doc.module';
import { PagosPorMonedaModule } from './services/pagos-por-moneda/pagos-por-moneda.module';
import { PagosPorEstatusModule } from './services/pagos-por-estatus/pagos-por-estatus.module';
import { PagosPorFechaModule } from './services/pagos-por-fecha/pagos-por-fecha.module';
import { PagosPorFormaModule } from './services/pagos-por-forma/pagos-por-forma.module';
import { PagosConDiferenciaTasaModule } from './services/pagos-con-diferencia-tasa/pagos-con-diferencia-tasa.module';
import { PagosSinConciliarModule } from './services/pagos-sin-conciliar/pagos-sin-conciliar.module';
import { PagosPorUsuarioModule } from './services/pagos-por-usuario/pagos-por-usuario.module';
import { PagosPorClienteBancoModule } from './services/pagos-por-cliente-banco/pagos-por-cliente-banco.module';
import { PagosAnuladosPorAnalistaModule } from './services/pagos-anulados-por-analista/pagos-anulados-por-analista.module';

@Module({
  imports: [
    PagosAnuladosPorAnalistaModule,
    PagosPorClienteModule,
    PagosPorAnalistaModule,
    MontoTotalPorClienteModule,
    PagosPorBancoModule,
    PagosPorTipoDocModule,
    PagosPorMonedaModule,
    PagosPorEstatusModule,
    PagosPorFechaModule,
    PagosPorFormaModule,
    PagosConDiferenciaTasaModule,
    PagosSinConciliarModule,
    PagosPorUsuarioModule,
    PagosPorClienteBancoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
