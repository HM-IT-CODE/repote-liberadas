import { ApiProperty } from '@nestjs/swagger';

export class PagosPorTipoDocDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  tipoDocumento?: string;
}
