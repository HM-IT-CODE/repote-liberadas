import { ApiProperty } from '@nestjs/swagger';

export class PagosPorBancoDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  banco?: string;
}
