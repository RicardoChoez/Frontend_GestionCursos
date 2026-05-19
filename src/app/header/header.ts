import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  titulo = 'Sistema web de Gestion de Cursos';
  descripcion = 'Aplicación de gestion de cursos desarrollado en el Frontend';
}
