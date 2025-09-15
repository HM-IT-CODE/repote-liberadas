import { ApiProperty } from '@nestjs/swagger';

export class MontoTotalPorClienteDto {
  @ApiProperty({
    example: '2025-08-01',
    description: 'Fecha de inicio (YYYY-MM-DD)',
  })
  fechaInicio: string;

  @ApiProperty({
    example: '2025-08-25',
    description: 'Fecha de fin (YYYY-MM-DD)',
  })
  fechaFin: string;

  @ApiProperty({
    example: 'J40000001',
    required: false,
    description: 'RIF del cliente (opcional)',
  })
  cliente?: string;
}
