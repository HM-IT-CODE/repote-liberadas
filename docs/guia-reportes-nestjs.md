# 📝 Guía para Crear un Reporte Modular en NestJS + Swagger + PDF

## 1. Crear el DTO

- Ubicación: `/src/services/mi-reporte/mi-reporte.dto.ts`
- Define los parámetros de entrada, usando `@ApiProperty` para Swagger.

```typescript
import { ApiProperty } from '@nestjs/swagger';

export class MiReporteDto {
  @ApiProperty()
  fechaInicio: string;

  @ApiProperty()
  fechaFin: string;

  // Otros filtros...
}
```

---

## 2. Crear el Servicio

- Ubicación: `/src/services/mi-reporte/mi-reporte.service.ts`
- Lógica de consulta, agrupación y formato de datos.

```typescript
import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma';
import { MiReporteDto } from './mi-reporte.dto';

@Injectable()
export class MiReporteService {
  private prisma = new PrismaClient();

  async generarReporte(body: MiReporteDto) {
    // Lógica de filtrado y agrupación
    // return datos para el PDF
  }
}
```

---

## 3. Crear el Controlador

- Ubicación: `/src/services/mi-reporte/mi-reporte.controller.ts`
- Expone el endpoint POST, documentado con Swagger.

```typescript
import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiBody } from '@nestjs/swagger';
import { MiReporteService } from './mi-reporte.service';
import { MiReporteDto } from './mi-reporte.dto';

@ApiTags('reportes')
@Controller('reportes/mi-reporte')
export class MiReporteController {
  constructor(private readonly service: MiReporteService) {}

  @Post()
  @ApiBody({ type: MiReporteDto })
  async generarReporte(@Body() body: MiReporteDto) {
    return this.service.generarReporte(body);
  }
}
```

---

## 4. Crear el Módulo

- Ubicación: `/src/services/mi-reporte/mi-reporte.module.ts`
- Importa y exporta el servicio y controlador.

```typescript
import { Module } from '@nestjs/common';
import { MiReporteService } from './mi-reporte.service';
import { MiReporteController } from './mi-reporte.controller';

@Module({
  controllers: [MiReporteController],
  providers: [MiReporteService],
})
export class MiReporteModule {}
```

---

## 5. Crear la Definición PDF

- Ubicación: `/src/reports/mi-reporte/mi-reporte.report.ts`
- Define el layout y contenido del PDF usando pdfmake.

```typescript
export function miReportePdfDefinition(data: any, filtros: any) {
  return {
    content: [
      // Header, tabla, footer, etc.
    ],
    // Opciones de pdfmake
  };
}
```

---

## 6. Integrar en el AppModule

- Ubicación: `/src/app.module.ts`
- Importa el módulo del reporte para exponerlo en la API.

```typescript
import { MiReporteModule } from './services/mi-reporte/mi-reporte.module';

@Module({
  imports: [
    // ...otros módulos
    MiReporteModule,
  ],
  // ...
})
export class AppModule {}
```

---

## 7. Flujo de Llamada

1. El usuario hace un POST a `/reportes/mi-reporte` con el DTO.
2. El controlador recibe el body, llama al servicio.
3. El servicio consulta y agrupa los datos.
4. El controlador puede llamar a la definición PDF y devolver el PDF (o los datos).
5. Todo el endpoint queda documentado en Swagger automáticamente.

---
