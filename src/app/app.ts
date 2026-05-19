import { Component } from '@angular/core';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { Footer } from './footer/footer';
import { TaskForm } from './task-form/task-form';

interface Cursos {
  id: number;
  nombre: string;
  docente: string;
  estado: boolean;
 
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, TaskList, Footer, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {

   mostrarMensaje = true;
  

  curso: Cursos[] = [
    {
      id: 1,
      nombre: 'Aula-101',
      docente: 'Varela Tapia',
      estado: true
    },
    {
      id: 2,
      nombre: 'Aula-102',
      docente: 'William Ledesma',
      estado: true
    },
    {
      id: 3,
      nombre: 'Aula-103',
      docente: 'Carmen Rodriguez',
      estado: false
    
    },
  ];
     agregarNuevoCurso(curso:Cursos) {
      this.curso.push(curso);
     }

}