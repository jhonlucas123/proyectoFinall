import { Component, OnInit, OnDestroy } from '@angular/core';
import { Services } from '../../../services/services';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-destacados',
  imports: [CommonModule, RouterLink],
  templateUrl: './destacados.html',
  styleUrl: './destacados.css',
})
export class Destacados implements OnInit, OnDestroy {
  featuredAnimes: any[] = [];
  currentAnime: any = null;
  currentIndex: number = 0;
  
  intervalId: any;
  isAdded: boolean = false;
  
  // Bandera 
  isDestroyed: boolean = false;

  constructor(private services: Services) {}

  ngOnInit() {
    this.isDestroyed = false;

   
    this.services.getDestacados().subscribe({
      next: (data: any) => {
        
        if (this.isDestroyed) return;

        if (data.data && data.data.length > 0) {
          this.featuredAnimes = data.data.slice(0, 10);
          this.currentAnime = this.featuredAnimes[0];
          
          
          this.checkIfAdded(); 

          
          this.startCarousel();
        }
      },
      error: (err) => {
        console.error('Error cargando destacados:', err);
      }
    });
  }

  ngOnDestroy() {
    this.isDestroyed = true; 
    
    if (this.intervalId) {
      clearInterval(this.intervalId); // Limpiamos 
    }
  }

  resetCarousel() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.startCarousel();
  }

  startCarousel() {
    if (this.isDestroyed) return;

    this.intervalId = setInterval(() => {
      this.nextAnime();
    }, 5000);
  }

  nextAnime(isManual: boolean = false) {
    if (isManual) this.resetCarousel();

    if (this.featuredAnimes.length > 0) {
      if (this.currentIndex < this.featuredAnimes.length - 1) {
        this.currentIndex++;
      } else {
        this.currentIndex = 0;
      }

      this.currentAnime = this.featuredAnimes[this.currentIndex];
      this.checkIfAdded();
    }
  }

  prevAnime() {
    this.resetCarousel();

    if (this.featuredAnimes.length > 0) {
      if (this.currentIndex > 0) {
        this.currentIndex--;
      } else {
        this.currentIndex = this.featuredAnimes.length - 1;
      }

      this.currentAnime = this.featuredAnimes[this.currentIndex];
      this.checkIfAdded();
    }
  }

  // Comprueba si el anime actual existe 
  checkIfAdded() {
    if (this.currentAnime) {
      this.isAdded = this.services.isAnimeInList(this.currentAnime.mal_id);
    }
  }

  toggleList() {
    if (this.currentAnime) {
      this.services.toggleMyList(this.currentAnime);
      this.checkIfAdded();
    }
  }
}