import { ApiProperty } from '@nestjs/swagger';

export class PagosPorMonedaDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  moneda?: string;
}
