import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router'; 
import { Services } from '../../services/services'; 

@Component({
  selector: 'app-descubrir',
  imports: [CommonModule, RouterModule],
  templateUrl: './descubrir.html',
  styleUrl: './descubrir.css',
})
export class Descubrir implements OnInit{
  prevAnime: any = null;
  currAnime: any = null;
  nextAnime: any = null;
  isLoading: boolean = true;

  constructor(private _services: Services) {}

  async ngOnInit() {
    this.isLoading = true;
    try {
      const [anime1, anime2] = await Promise.all([
        this._services.getRandomAnime(),
        this._services.getRandomAnime()
      ]);
      this.currAnime = anime1.data;
      this.nextAnime = anime2.data;
    } catch (error) {
      console.error(error);
    } finally {
      this.isLoading = false;
    }
  }

 

  
  goNext() {
    this.shiftLeft();
  }

  goBack() {
    if (this.prevAnime) {
      this.shiftRight();
    }
  }

  // Guardar 
  saveAnime() {
    if (this.currAnime) {
      const yaEsta = this._services.isAnimeInList(this.currAnime.mal_id);
      if (!yaEsta) {
        this._services.toggleMyList(this.currAnime);
      }
     
      this.shiftLeft();
    }
  }

 
  private async shiftLeft() {
    if (!this.nextAnime) return;

    this.prevAnime = this.currAnime; 
    this.currAnime = this.nextAnime; 
    this.nextAnime = null;           

    
    try {
      const resp = await this._services.getRandomAnime();
      this.nextAnime = resp.data;
    } catch (e) {
      console.error(e);
    }
  }

 
  private shiftRight() {

    this.nextAnime = this.currAnime;
    this.currAnime = this.prevAnime;
    this.prevAnime = null;
  }
}