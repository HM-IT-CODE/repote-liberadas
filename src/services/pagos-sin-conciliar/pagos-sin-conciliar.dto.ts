import { ApiProperty } from '@nestjs/swagger';

export class PagosSinConciliarDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;
}
