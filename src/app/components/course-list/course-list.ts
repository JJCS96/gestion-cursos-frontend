import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Curso } from '../../models/curso';

@Component({
  imports: [CommonModule],
  selector: 'app-course-list',
  standalone: true,
  styleUrl: './course-list.css',
  templateUrl: './course-list.html',
})
export class CourseList {
  @Input() cursos: Curso[] = [];

  get totalActivos(): number {
    return this.cursos.filter((c) => c.activo).length;
  }

  // Cambia el estado activo/inactivo del curso al hacer clic
  cambiarEstado(curso: Curso) {
    curso.activo = !curso.activo;
  }
}
