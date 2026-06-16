import { Component, DestroyRef, signal } from '@angular/core';
import { Pokemon } from '../../../core/models/pokemon';
import { PokemonService } from '../pokemon.service';
import { inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.css',
})
export class PokemonListComponent {
  public pokemons: Pokemon[] = [];

  private pokeService = inject(PokemonService);
  private destroyRef = inject(DestroyRef);

  currentPage = signal<number>(0);
  pageSize = 20;

  async ngOnInit(): Promise<void> {
    this.loadPage(0);
  }

  loadPage(page: number): void {
    const offset = page * this.pageSize;
    this.pokeService
      .getPokemonsList(this.pageSize, offset)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.pokemons = response.results;
          this.currentPage.set(page);
        },
      });
  }

  nextPage(): void {
    this.loadPage(this.currentPage() + 1);
  }
  prevPage(): void {
    if (this.currentPage() > 0) this.loadPage(this.currentPage() - 1);
  }
}
