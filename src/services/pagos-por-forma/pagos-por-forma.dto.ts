import { ApiProperty } from '@nestjs/swagger';

export class PagosPorFormaDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  formaPago?: string;
}
