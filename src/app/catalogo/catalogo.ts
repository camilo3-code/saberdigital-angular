import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent {
  categoriaSeleccionada = 'Todos';

  categorias = ['Todos', 'Educación', 'Tecnología', 'Turismo', 'Comercial'];

  servicios = [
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
      nombre: 'Tour Virtual Roma Antigua',
      categoria: 'Turismo',
      descripcion: 'Vive una experiencia inmersiva histórica desde la comodidad de tu casa.',
      imagen: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=600&q=80'
    },
    {
      nombre: 'Plan de Marketing Digital',
      categoria: 'Comercial',
      descripcion: 'Estrategias personalizadas para aumentar tu presencia online.',
      imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
    },
    {
      nombre: 'Auditoría de Ciberseguridad',
      categoria: 'Tecnología',
      descripcion: 'Protege los datos de tu empresa contra amenazas externas.',
      imagen: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=600&q=80'
    },
    {
      nombre: 'Diseño de Interfaz UX/UI',
      categoria: 'Comercial',
      descripcion: 'Creamos productos digitales intuitivos y atractivos.',
      imagen: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80'
    }
  ];

  get serviciosFiltrados() {
    if (this.categoriaSeleccionada === 'Todos') return this.servicios;
    return this.servicios.filter(s => s.categoria === this.categoriaSeleccionada);
  }
}