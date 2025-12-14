import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Services } from '../../services/services'; 

@Component({
  selector: 'app-mi-lista',
  imports: [CommonModule, RouterLink],
  templateUrl: './mi-lista.html',
  styleUrl: './mi-lista.css',
})
export class MiLista implements OnInit{
  savedAnimes: any[] = [];

  constructor(private services: Services) {}

  ngOnInit() {
    this.loadList();
  }

  // Carga los datos del servicio (localStorage)
  loadList() {
    this.savedAnimes = this.services.getMyList();
  }

  // Función para quitar un anime de la lista desde esta pantalla
  removeItem(anime: any) {
    this.services.toggleMyList(anime); // Al hacer toggle de algo que ya existe, lo borra
    this.loadList(); // Recargamos la lista para que desaparezca visualmente
  }
}
