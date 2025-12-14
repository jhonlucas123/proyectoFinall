import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Services {
  private baseUrl = 'https://api.jikan.moe/v4';
  private storageKey = 'mi_anime_lista';
  constructor(private http: HttpClient) { }

  getAnimes(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/anime`);
  }

  // animes Destacados

  getDestacados(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/top/anime`);
  }

  // PRÓXIMAMENTE 
  getProximos(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/seasons/upcoming`);
  }


  //  anime por nombre 
  buscarAnime(nombre: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/anime?q=${nombre}`);
  }

  // anime recomendados
  getRecomendacionesRecientes(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/recommendations/anime`);
  }

  // anime por ID
  getAnimeById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/anime/${id}`);
  }

  // En services.ts
  getAnimeEpisodes(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/anime/${id}/episodes`);
  }
  //reseñas
  getAnimeReviews(id: string): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/anime/${id}/reviews`);
  }
  // aleatorio
  getRandomAnime(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.baseUrl}/random/anime`));
  }

  // Obtener la lista guardada

  getMyList(): any[] {
    
    if (typeof localStorage !== 'undefined') {
      const listaGuardada = localStorage.getItem(this.storageKey);
      return listaGuardada ? JSON.parse(listaGuardada) : [];
    }
    return [];
  }

  // Comprobar 
  isAnimeInList(id: number): boolean {
    const lista = this.getMyList();
    return lista.some((anime: any) => anime.mal_id === id);
  }
  // Añadir / Quitar
  toggleMyList(anime: any) {
    if (typeof localStorage !== 'undefined') {
      let lista = this.getMyList();

      const index = lista.findIndex((a: any) => a.mal_id === anime.mal_id);

      if (index > -1) {
        lista.splice(index, 1);
      } else {
        // añadimos
        lista.push(anime);
      }
      localStorage.setItem(this.storageKey, JSON.stringify(lista));
    }
  }

  buscarAnimeAvanzado(filtros: any): Observable<any> {
    let params = new HttpParams();

    for (const key in filtros) {
      if (filtros[key]) {
        params = params.set(key, filtros[key]);
      }
    }

    return this.http.get<any>(`${this.baseUrl}/anime`, { params });
  }

}
