import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  standalone: true,
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  titulo = 'Gestión de Cursos';
  descripcion = 'Panel de cursos';
  curso = 'Desarrollo de Aplicaciones Web Avanzado · Primer Parcial';
}
