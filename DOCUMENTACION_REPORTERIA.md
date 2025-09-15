# Documentación del Proyecto Backend de Reportería

## Resumen General

Este proyecto es un backend de reportería profesional construido con **NestJS**, **Prisma** y generación de PDFs con **pdfmake**. Permite exponer reportes vía endpoints, consumir datos de SQL Server y entregar reportes en PDF con diseño corporativo, alineación profesional y modularidad para múltiples tipos de reportes.

---

## Estructura del Proyecto

- **NestJS**: Framework principal para la API y modularización.
- **Prisma**: ORM para acceso y modelado de base de datos SQL Server.
- **pdfmake**: Generador de PDFs, usado para reportes visuales y exportables.
- **Swagger**: Documentación automática de endpoints y DTOs.
- **Prettier/dos2unix**: Herramientas para formato y saltos de línea.

### Carpetas y Archivos Clave

- `src/reports/`: Definiciones de reportes PDF.
- `src/reports/sections/`: Componentes reutilizables de header/footer.
- `src/basic-reports/`, `src/reportes/`: Módulos de reportes.
- `src/helpers/`: Utilidades de formato y helpers.
- `prisma/schema.prisma`: Esquema de base de datos.

---

## Flujo de Generación de Reporte PDF

1. **Endpoint**: El usuario accede a un endpoint de reporte (por ejemplo, `/reportes/pagos-por-cliente/pdf`).
2. **Servicio**: El servicio consulta la base de datos usando Prisma y prepara los datos.
3. **Definición PDF**: Se construye el PDF usando pdfmake, con header, tabla de datos y footer.
4. **Header Visual**: Ahora el header se define como parte del `content` usando una tabla de 3 columnas:
   - **Izquierda**: Logo corporativo.
   - **Centro**: Título principal (gris, pequeño, mayúsculas) y subtítulo (azul, grande, negrita), ambos centrados.
   - **Derecha**: Fecha del reporte, alineada a la derecha.
5. **Tabla de Datos**: Se muestra la información consultada, con estilos y formato profesional.
6. **Footer**: Número de página y/o información adicional.

---

## Ejemplo de Definición de Header Visual en PDFMake

```typescript
{
  table: {
    widths: [90, '*', 110],
    body: [[
      // Logo
      { image: 'src/assets/logoQ.png', width: 65, height: 45, alignment: 'left', border: [false, false, false, false] },
      // Títulos
      { stack: [
          { text: 'REPORTE', alignment: 'center', color: '#888888', bold: false, fontSize: 11, margin: [0,0,0,2] },
          { text: 'Pagos por Cliente', alignment: 'center', color: '#003366', bold: true, fontSize: 17 }
        ], alignment: 'center', border: [false, false, false, false] },
      // Fecha
      { text: '22 de agosto de 2025', alignment: 'right', fontSize: 10, color: '#222', border: [false, false, false, false] }
    ]]
  },
  layout: 'noBorders',
  margin: [0, 0, 0, 18],
}
```

---

## Buenas Prácticas y Recomendaciones

- **Header en content**: Permite alineación perfecta y control visual total.
- **Componentes reutilizables**: Usa helpers y secciones para header/footer.
- **Estilos corporativos**: Colores, márgenes y fuentes ajustados a la identidad visual.
- **Modularidad**: Cada reporte tiene su propio módulo, servicio y definición PDF.
- **Documentación**: Usa Swagger y DTOs para documentar y validar los endpoints.
- **Formato**: Usa Prettier y dos2unix para mantener el código limpio y portable.

---

## Ejemplo de Endpoint de Reporte

```typescript
@Get('pdf')
@ApiOkResponse({ description: 'PDF generado correctamente.' })
@ApiQuery({ name: 'fechaInicio', required: false })
async getPdf(@Query() dto: PagosPorClienteDto, @Res() res: Response) {
  const buffer = await this.pagosPorClienteService.generarPdf(dto);
  res.set({ 'Content-Type': 'application/pdf' });
  res.send(buffer);
}
```

---

## Personalización y Ajustes Visuales

- Puedes modificar el color, tamaño y alineación de los títulos en la definición del header.
- El logo y la fecha pueden ajustarse en tamaño y posición según la necesidad del reporte.
- El layout de la tabla de datos puede personalizarse para cada reporte.

---

## Créditos y Soporte

Desarrollado por el equipo de reportería. Para dudas o mejoras, contactar a soporte técnico o al responsable del backend.

---

> **¡Listo para imprimir y compartir!**
