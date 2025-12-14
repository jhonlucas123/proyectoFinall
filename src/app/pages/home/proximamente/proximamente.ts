import { Component ,OnInit,ElementRef ,ViewChild} from '@angular/core';
import { Services } from '../../../services/services';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'
@Component({
  selector: 'app-proximamente',
  imports: [CommonModule,RouterLink],
  templateUrl: './proximamente.html',
  styleUrl: './proximamente.css',
})
export class Proximamente implements OnInit {
  animes: any[] = [];
  @ViewChild('carouselList') carouselList!: ElementRef;

  constructor(private services: Services) {}

  ngOnInit() {
    
    this.services.getProximos().subscribe({
      next: (data: any) => {
        if (data && data.data) {
          this.animes = data.data.slice(0, 15);
        }
      },
      error: (err) => {
        console.error('Error cargando próximos estrenos:', err);
      }
    });
  }

  scroll(direction: number) {
    
    if (this.carouselList && this.carouselList.nativeElement) {
      const container = this.carouselList.nativeElement;
      container.scrollBy({ left: direction * 600, behavior: 'smooth' });
    }
  }

  // LISTA

  isInList(animeId: number): boolean {
    return this.services.isAnimeInList(animeId);
  }

  toggleList(anime: any) {
    this.services.toggleMyList(anime);
  }
}