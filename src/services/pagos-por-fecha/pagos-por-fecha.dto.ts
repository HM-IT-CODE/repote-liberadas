import { ApiProperty } from '@nestjs/swagger';

export class PagosPorFechaDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({
    required: false,
    enum: ['bs', 'usd'],
    description: 'Filtrar por moneda: "bs" para bolívares, "usd" para dólares',
  })
  moneda?: 'bs' | 'usd';
}
