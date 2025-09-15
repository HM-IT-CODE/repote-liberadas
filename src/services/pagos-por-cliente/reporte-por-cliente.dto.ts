import { ApiPropertyOptional } from '@nestjs/swagger';

export class ReportePorClienteDto {
  @ApiPropertyOptional({ example: '2025-08-01' })
  fechaInicio?: string;

  @ApiPropertyOptional({ example: '2025-08-22' })
  fechaFin?: string;

  @ApiPropertyOptional({ example: 'J400391016' })
  cliente?: string;
}
