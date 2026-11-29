# Gestión de Cursos: Frontend

Aplicación en Angular que muestra una lista de cursos, permite cambiar su estado (activo o inactivo) y agregar cursos nuevos. El diseño usa Bootstrap, con tipografía Poppins y Roboto.

## Componentes

- **header:** encabezado con el nombre del sistema y el subtítulo de la asignatura.
- **course-list:** tabla de cursos con id, nombre, docente y estado. Usa `*ngFor`, `*ngIf` y `(click)`.
- **course-form:** formulario para registrar un curso. Usa `ngModel` y envía el curso nuevo a la página principal con `@Output`.
- **footer:** pie de página institucional.

Los datos son de ejemplo y están en `src/app/app.ts`. Esta versión no se conecta al backend.

## Cómo ejecutarlo

```powershell
npm install
npm start
```

Luego abre http://localhost:4200 en el navegador.

## Pruebas

```powershell
npm test
```
