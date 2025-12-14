import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Services } from '../../services/services';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-buscador',
  imports: [CommonModule, RouterLink],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class Buscador implements OnInit{
  animesEncontrados: any[] = [];
  busquedaActual: string = '';
  loading: boolean = false;

  constructor(
    private route: ActivatedRoute, 
    public services: Services
  ) {}

  ngOnInit() {
    
    this.route.queryParams.subscribe(params => {
      const query = params['q'];
      
      if (query) {
        this.busquedaActual = query;
        this.realizarBusqueda(query);
      }
    });
  }

  realizarBusqueda(nombre: string) {
    this.loading = true;
    this.services.buscarAnime(nombre).subscribe({
      next: (data: any) => {
        this.animesEncontrados = data.data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
  // añadir/quitar 
  toggleFavoriteFromCard(anime: any, event: Event) {
    
    event.stopPropagation();
    event.preventDefault(); 

    this.services.toggleMyList(anime);
    
  }
}
