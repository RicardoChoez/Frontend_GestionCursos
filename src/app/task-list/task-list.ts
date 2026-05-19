import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Cursos {
  id: number;
  nombre: string;
  docente: string;
  estado: boolean;
}

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

  @Input() cursos: Cursos[] = [];
  
  cambiarEstado(curso: Cursos) {
    curso.estado = !curso.estado;
  }
}
