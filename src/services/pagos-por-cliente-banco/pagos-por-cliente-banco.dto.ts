import { ApiProperty } from '@nestjs/swagger';

export class PagosPorClienteBancoDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  @ApiProperty({ required: false })
  cliente?: string;

  @ApiProperty({ required: false })
  banco?: string;
}
