import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Pokemon } from '../../core/models/pokemon';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  private http = inject(HttpClient);


  constructor() { }

  getPokemonsList(limit: number = 20, offset: number = 0): Observable<{ results: Pokemon[] }> {
    return this.http.get<{ results: Pokemon[] }>(this.apiUrl, {
      params: { limit, offset }
    });
  }
}
