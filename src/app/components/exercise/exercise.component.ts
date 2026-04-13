import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../types';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
    selector: 'app-exercise',
    standalone: true,
    imports: [TruncatePipe, DecimalPipe, FormsModule],
    templateUrl: './exercise.component.html',
    styleUrl: './exercise.component.css',
})
export class ExerciseComponent implements OnInit {

    private movieService = inject(MovieService);
    private destroyRef = inject(DestroyRef);

    movies = signal<Movie[]>([]);
    loading = signal(true);
    selectedGenre = signal<string | null>(null);
    searchTerm = signal('');

    // Question 2 — Genres uniques tries alphabetiquement
    allGenres = computed(() => {
        const genres = this.movies()
            .flatMap(movie => movie.genres?.map(g => g.name) ?? []);
        return [...new Set(genres)].sort();
    });

    // Question 3 — Films filtres par genre selectionne + recherche
    filteredMovies = computed(() => {
        let result = this.movies();
        const genre = this.selectedGenre();
        const search = this.searchTerm().toLowerCase().trim();

        if (genre) {
            result = result.filter(movie =>
                movie.genres?.some(g => g.name === genre)
            );
        }
        if (search) {
            result = result.filter(movie =>
                movie.title.toLowerCase().includes(search)
            );
        }
        return result;
    });

    ngOnInit(): void {
        this.movieService.getMoviesWithGenres()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (movies) => {
                    this.movies.set(movies);
                    this.loading.set(false);
                },
                error: (err) => {
                    console.error('Erreur:', err);
                    this.loading.set(false);
                }
            });
    }

    // Recherche — met a jour le signal (le computed filtre automatiquement)
    onSearch(term: string): void {
        this.searchTerm.set(term);
    }

    // Question 3 — Selectionner un genre
    filterByGenre(genre: string): void {
        this.selectedGenre.set(genre);
    }

    // Question 4 — Reinitialiser les filtres
    resetFilter(): void {
        this.selectedGenre.set(null);
    }
}
