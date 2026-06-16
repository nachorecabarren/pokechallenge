import { Routes } from '@angular/router';
import { PokemonListComponent } from './features/pokemons/pokemon-list/pokemon-list.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/pokemons/pokemon-list/pokemon-list.component').then(m => m.PokemonListComponent)
  }
];
