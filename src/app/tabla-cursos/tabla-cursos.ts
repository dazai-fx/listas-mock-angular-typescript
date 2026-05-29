import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cursos } from './mock';

@Component({
  selector: 'app-tabla-cursos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla-cursos.html',
  styleUrl: './tabla-cursos.css',
})
export class TablaCursos {
  public cursos = cursos;
}
