import { ApiProperty } from '@nestjs/swagger';

export class PagosConDiferenciaTasaDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false, description: 'Umbral de diferencia de tasa' })
  umbralDiferencia?: number;
}
