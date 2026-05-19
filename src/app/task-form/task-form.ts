import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
     @Output() cursoAgregado = new EventEmitter<any>();
     nombre= '';
     docente= '';
     estado= '';
  
     agregarCurso(){
      if (this.nombre.trim() === '' || this.docente.trim() === ''){
        return;
      }

      const nuevoCurso ={
        nombre: this.nombre,
        docente: this.docente,
        estado: this.estado,
      };

      this.cursoAgregado.emit(nuevoCurso);

      this.nombre='';
      this.docente='';
      this.estado='';
     }

}
