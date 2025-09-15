import { ApiProperty } from '@nestjs/swagger';

export class PagosAnuladosPorAnalistaDto {
  @ApiProperty({
    example: '2025-08-01',
    description: 'Fecha de inicio (YYYY-MM-DD)',
  })
  fechaInicio: string;

  @ApiProperty({
    example: '2025-08-31',
    description: 'Fecha de fin (YYYY-MM-DD)',
  })
  fechaFin: string;

  @ApiProperty({
    example: 'JUAN',
    required: false,
    description: 'Nombre del analista (opcional)',
  })
  analista?: string;
}
