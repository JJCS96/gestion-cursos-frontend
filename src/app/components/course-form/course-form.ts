import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso } from '../../models/curso';

@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-course-form',
  styleUrl: './course-form.css',
  templateUrl: './course-form.html',
})
export class CourseForm {
  @Output() cursoAgregado = new EventEmitter<Curso>();

  nombre = '';
  docente = '';
  activo = true;

  agregarCurso() {
    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      alert('Por favor, complete el nombre y el docente del curso.');
      return;
    }

    // El id lo asigna la aplicación al agregar el curso (ver app.ts)
    const nuevo: Curso = {
      id: 0,
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      activo: this.activo,
    };
    this.cursoAgregado.emit(nuevo);

    this.nombre = '';
    this.docente = '';
    this.activo = true;
  }
}
