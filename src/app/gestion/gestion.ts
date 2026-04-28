import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gestion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion.html',
  styleUrl: './gestion.css'
})
export class GestionComponent {
  nombre = '';
  categoria = '';
  descripcion = '';
  imagen = '';
  guardado = false;

  servicios: any[] = [];

  guardarServicio() {
    if (this.nombre && this.categoria && this.descripcion) {
      this.servicios.push({
        nombre: this.nombre,
        categoria: this.categoria,
        descripcion: this.descripcion,
        imagen: this.imagen
      });
      this.nombre = '';
      this.categoria = '';
      this.descripcion = '';
      this.imagen = '';
      this.guardado = true;
      setTimeout(() => this.guardado = false, 3000);
    }
  }

  eliminarServicio(index: number) {
    this.servicios.splice(index, 1);
  }
}