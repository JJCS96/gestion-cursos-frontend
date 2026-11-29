import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { CourseList } from './components/course-list/course-list';
import { CourseForm } from './components/course-form/course-form';
import { Footer } from './components/footer/footer';
import { Curso } from './models/curso';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, CourseList, CourseForm, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Datos de ejemplo; los mismos cursos iniciales que el backend
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web Avanzado', docente: 'Joel Barba', activo: true },
    { id: 2, nombre: 'Base de Datos', docente: 'Maria Lopez', activo: true },
    { id: 3, nombre: 'Programación Orientada a Objetos', docente: 'Carlos Ruiz', activo: false },
  ];

  agregarCurso(nuevo: Curso) {
    // El id se asigna en secuencia: el mayor actual + 1
    const siguienteId = Math.max(0, ...this.cursos.map((c) => c.id)) + 1;
    this.cursos = [...this.cursos, { ...nuevo, id: siguienteId }];
  }
}
