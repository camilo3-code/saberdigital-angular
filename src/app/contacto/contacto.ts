import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent {
  nombre = '';
  email = '';
  mensaje = '';
  aceptaPolitica = false;
  enviado = false;

  enviarFormulario() {
    if (this.nombre && this.email && this.mensaje && this.aceptaPolitica) {
      this.enviado = true;
      this.nombre = '';
      this.email = '';
      this.mensaje = '';
      this.aceptaPolitica = false;
    }
  }
}