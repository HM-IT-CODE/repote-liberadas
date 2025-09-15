### Archivos estáticos y fuentes

Si tu app usa archivos estáticos (por ejemplo, fuentes de pdfmake, plantillas, imágenes, archivos de datos), debes copiarlos manualmente a la carpeta `dist/` después del build optimizado.

Ya tienes un script automático:

```bash
yarn esbuild
# Esto compila y copia las fuentes a dist/fonts/
```

Si necesitas copiar más archivos, agrega más comandos al script `copy-static` en tu `package.json`.

## Build optimizado y bundle único con esbuild

Para generar un bundle minificado y ultra rápido para producción:

1. Instala esbuild (ya en devDependencies):

   ```bash
   yarn add -D esbuild
   ```

2. Ejecuta el build optimizado:

   ```bash
   yarn esbuild
   ```

3. El archivo generado estará en `dist/bundle.js`.

4. Ejecuta tu app en producción:
   ```bash
   node dist/bundle.js
   ```

Esto te da un solo archivo, minificado y listo para despliegue rápido.

# Documentación del Proyecto de Reportes (NestJS + Prisma + PDFMake)

## Estructura principal

- **services/**: Lógica de negocio, consultas a la base de datos y procesamiento de datos (ejemplo: `pagos-por-cliente.service.ts`).
- **reportes/**: Definición de reportes PDF, cada uno en su propio archivo (ejemplo: `pagos-por-cliente.report.ts`).
- **printer/**: Servicio reutilizable para generar PDFs usando PDFMake (`printer.service.ts`, `printer.module.ts`).
- **reports/sections/**: Componentes reutilizables para encabezado y pie de página de los reportes (`header.section.ts`, `footer.section.ts`).

## Flujo de generación de un reporte

1. **Controlador**: Recibe la petición HTTP (POST), toma los parámetros y llama al servicio correspondiente.
2. **Servicio**: Usa Prisma para consultar la base de datos, mapea los datos y llama a la función de generación de reporte.
3. **Reporte**: Recibe los datos y arma el `docDefinition` de pdfmake, usando header y footer reutilizables.
4. **PrinterService**: Genera el PDF a partir del `docDefinition` y lo envía como respuesta HTTP.

## Ejemplo de endpoint

- `POST /reportes/pagos-por-cliente` → Devuelve el docDefinition (estructura JSON del PDF).
- `POST /reportes/pagos-por-cliente/pdf` → Devuelve el PDF generado.

## Librerías principales utilizadas

- **@nestjs/common**: Framework backend modular y escalable.
- **@prisma/client** y **prisma**: ORM para acceso a base de datos SQL Server.
- **pdfmake**: Generación de PDFs en Node.js.
- **@types/pdfmake**: Tipado para pdfmake.

## Buenas prácticas implementadas

- Separación de lógica de negocio y presentación.
- Tipado estricto con TypeScript.
- Uso de servicios y módulos reutilizables.
- Conversión de saltos de línea a formato Unix para evitar problemas de compatibilidad.
- Uso de Prettier para mantener el formato del código.

## Cómo agregar un nuevo reporte

1. Crea el servicio en `services/` para la lógica de negocio y consulta de datos.
2. Crea el archivo de definición del reporte en `reportes/` siguiendo el patrón de los existentes.
3. Crea el controlador y módulo correspondiente.
4. Registra el módulo en `app.module.ts`.
5. (Opcional) Usa el `PrinterService` para exponer un endpoint que devuelva el PDF.

---

¿Dudas? ¡Revisa los ejemplos de `pagos-por-cliente` y reutiliza la estructura para tus nuevos reportes!
