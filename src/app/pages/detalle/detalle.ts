import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Services } from '../../services/services';
import { CommonModule } from '@angular/common'
@Component({
  selector: 'app-detalle',
  imports: [CommonModule],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit {

  anime: any;
  episodes: any[] = [];
  reviews: any[] = []; 
  isFavorite: boolean = false;
  
  episodesLoaded: boolean = false;
  activeTab: string = 'episodes';

  constructor(
    private route: ActivatedRoute,
    private services: Services
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.cargarAnime(id);
      }
    });
  }

  cargarAnime(id: string) {
    
    this.services.getAnimeById(id).subscribe({
      next: (resp) => {
        this.anime = resp.data;
        this.isFavorite = this.services.isAnimeInList(this.anime.mal_id);
      },
      error: (err) => console.error(err)
    });

   
    this.services.getAnimeEpisodes(id).subscribe({
      next: (resp) => {
        this.episodes = resp.data;
        this.episodesLoaded = true;
      },
      error: (err) => {
        console.error('Error cargando episodios', err);
        this.episodesLoaded = true;
      }
    });


    this.services.getAnimeReviews(id).subscribe({
      next: (resp) => {
        this.reviews = resp.data;
        console.log('Reseñas cargadas:', this.reviews);
      },
      error: (err) => {
        console.error('Error cargando reseñas', err);
      }
    });
  }


  switchTab(tab: string) {
    this.activeTab = tab;
  }

  toggleFavorite() {
    if (!this.anime) return;
    this.services.toggleMyList(this.anime);
    this.isFavorite = !this.isFavorite;
  }
}