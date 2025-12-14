import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para [(ngModel)]
import { Services } from '../../services/services'; // Asegúrate de que la ruta es correcta
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-buscadoravanzado',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './buscadoravanzado.html',
  styleUrl: './buscadoravanzado.css',
})
export class Buscadoravanzado {
  //VARIABLES DE LOS FILTROS
  nombre: string = '';
  tipo: string = '';
  estado: string = '';
  clasificacion: string = '';
  fechaInicio: string = '';
  fechaFin: string = '';
  ordenarPor: string = '';
  direccion: string = 'desc'; 

  //VARIABLES DE CONTROL
  animesEncontrados: any[] = [];
  loading: boolean = false;
  busquedaRealizada: boolean = false;

  //OPCIONES 
  tiposOptions = [
    { value: '', label: 'Cualquiera' },
    { value: 'tv', label: 'TV Serie' },
    { value: 'movie', label: 'Película' },
    { value: 'ova', label: 'OVA' },
    { value: 'special', label: 'Especial' },
    { value: 'ona', label: 'ONA' },
    { value: 'music', label: 'Música' }
  ];

  estadosOptions = [
    { value: '', label: 'Cualquiera' },
    { value: 'airing', label: 'En emisión' },
    { value: 'complete', label: 'Completado' },
    { value: 'upcoming', label: 'Próximamente' }
  ];

  clasificacionesOptions = [
    { value: '', label: 'Cualquiera' },
    { value: 'g', label: 'G - Todas las edades' },
    { value: 'pg', label: 'PG - Niños' },
    { value: 'pg13', label: 'PG-13 - +13 años' },
    { value: 'r17', label: 'R - +17 años' },
    { value: 'r', label: 'R+ - +18 años' },
    
  ];

  ordenarPorOptions = [
    { value: '', label: 'Sin ordenar' },
    { value: 'title', label: 'Título' },
    { value: 'start_date', label: 'Fecha de inicio' },
    { value: 'end_date', label: 'Fecha de fin' },
    { value: 'score', label: 'Puntuación' },
    { value: 'popularity', label: 'Popularidad' },
    { value: 'members', label: 'Miembros' }
  ];

  direccionOptions = [
    { value: 'asc', label: 'Ascendente (A-Z, 1-9)' },
    { value: 'desc', label: 'Descendente (Z-A, 9-1)' }
  ];

  
  constructor(private services: Services) { }

  
  buscar() {
    this.loading = true;
    this.busquedaRealizada = true;
    this.animesEncontrados = [];

    
    const filtros = {
      q: this.nombre,
      type: this.tipo,
      status: this.estado,
      rating: this.clasificacion,
      start_date: this.fechaInicio,
      end_date: this.fechaFin,
      order_by: this.ordenarPor,
      sort: this.direccion
    };

    
    this.services.buscarAnimeAvanzado(filtros).subscribe({
      next: (data: any) => {
        this.animesEncontrados = data.data;
        this.loading = false;
        console.log('Resultados:', this.animesEncontrados);
      },
      error: (err) => {
        console.error('Error en búsqueda avanzada:', err);
        this.loading = false;
      }
    });
  }

  
  limpiarFiltros() {
    this.nombre = '';
    this.tipo = '';
    this.estado = '';
    this.clasificacion = '';
    this.fechaInicio = '';
    this.fechaFin = '';
    this.ordenarPor = '';
    this.direccion = 'desc';
    
    this.busquedaRealizada = false;
    this.animesEncontrados = [];
  }

}
