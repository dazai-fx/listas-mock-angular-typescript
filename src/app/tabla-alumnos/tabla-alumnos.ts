import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { alumnos } from './mock';

@Component({
  selector: 'app-tabla-alumnos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla-alumnos.html',
  styleUrl: './tabla-alumnos.css',
})
export class TablaAlumnos {
  // public alumnos: Alumno[] = Alumnos_Mock;
  public alumnos = alumnos;
}
