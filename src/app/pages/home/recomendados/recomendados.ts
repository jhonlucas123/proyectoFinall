import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { Services } from '../../../services/services';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recomendados',
  imports: [CommonModule, RouterLink],
  templateUrl: './recomendados.html',
  styleUrl: './recomendados.css',
})
export class Recomendados implements OnInit {
  animes: any[] = [];
  @ViewChild('carouselList') carouselList!: ElementRef;

  constructor(private services: Services) {}

  ngOnInit() {
    this.services.getRecomendacionesRecientes().subscribe({
      next: (data: any) => {
        if (data && data.data) {
          const rawData = data.data;
          this.animes = rawData.map((item: any) => {
            return item.entry[0];
          }).slice(0, 15);
        }
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  scroll(direction: number) {
    if (this.carouselList && this.carouselList.nativeElement) {
      const container = this.carouselList.nativeElement;
      const scrollAmount = 600;

      container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth',
      });
    }
  }

  isInList(animeId: number): boolean {
    return this.services.isAnimeInList(animeId);
  }

  toggleList(anime: any) {
    this.services.toggleMyList(anime);
  }
}