import { ApiProperty } from '@nestjs/swagger';

export class PagosPorUsuarioDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  usuario?: string;
}
