import { ApiProperty } from '@nestjs/swagger';

export class PagosPorEstatusDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  estatusConciliacion?: string;
}
