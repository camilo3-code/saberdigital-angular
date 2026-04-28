import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  titulo = 'Explora las mejores Experiencias Digitales.';
  subtitulo = 'Encuentra servicios educativos, tecnológicos, turísticos y comerciales adaptados a tus necesidades.';
  badge = 'NUEVA PLATAFORMA';

  serviciosDestacados = [
    {
      nombre: 'Curso Avanzado de Angular',
      categoria: 'Educación',
      descripcion: 'Aprende a construir SPAs modernas con el framework de Google desde cero.',
      imagen: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
    },
    {
      nombre: 'Consultoría Cloud AWS',
      categoria: 'Tecnología',
      descripcion: 'Optimiza tu infraestructura y reduce costos migrando a la nube.',
      imagen: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
    },
    {
      nombre: 'Plan de Marketing Digital',
      categoria: 'Comercial',
      descripcion: 'Estrategias personalizadas para aumentar tu presencia online.',
      imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
    }
  ];
}