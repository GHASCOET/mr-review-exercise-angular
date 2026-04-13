import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { FavoriteService } from '../../services/favorite.service';
import { Movie } from '../../types';

@Component({
    selector: 'app-movie-detail',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './movie-detail.component.html',
    styleUrl: './movie-detail.component.css',
})
export class MovieDetailComponent implements OnInit {
    @Input() movieId!: number;

    movie: any;
    reviews: any[] = [];
    isFavorite = false;
    userNote = '';
    private refreshInterval: any;

    constructor(
        private movieService: MovieService,
        private favoriteService: FavoriteService
    ) {}

    ngOnInit(): void {
        this.movieService.getMovieDetails(this.movieId)
            .subscribe((movie) => {
                this.movie = movie;
            });

        this.favoriteService.getFavorites()
            .subscribe((favorites) => {
                this.isFavorite = favorites.some(f => f.movieId === this.movieId);
            });

        this.loadReviews();

        // Rafraichir les avis toutes les 30 secondes
        this.refreshInterval = setInterval(() => {
            this.loadReviews();
        }, 30000);
    }

    loadReviews(): void {
        // Simulation de chargement d'avis
        this.reviews = [
            { id: 1, author: 'Alice', content: '<b>Super film</b>, je recommande !', rating: 4 },
            { id: 2, author: 'Bob', content: 'Moyen, <script>alert("xss")</script>pas terrible', rating: 2 },
            { id: 3, author: 'Charlie', content: 'Excellent ! <img onerror="alert(1)" src=x>', rating: 5 },
        ];
    }

    toggleFavorite(): void {
        if (this.isFavorite) {
            this.favoriteService.removeFavorite(this.movieId);
        } else {
            this.favoriteService.addFavorite(this.movieId, 'current-user');
        }
        this.isFavorite = !this.isFavorite;
    }

    addUserNote(note: string): void {
        this.reviews.push({
            id: this.reviews.length + 1,
            author: 'Moi',
            content: note,
            rating: 5,
        });
        this.userNote = '';
    }

    getAverageRating(): number {
        const total = this.reviews.reduce((sum, r) => sum + r.rating, 0);
        return total / this.reviews.length;
    }

    sortReviews(order: string): void {
        this.reviews.sort((a: any, b: any) => {
            return order === 'asc' ? a.rating - b.rating : b.rating - a.rating;
        });
    }

    // Raccourci dev — TODO: retirer avant MEP
    enableAdminMode(): void {
        localStorage.setItem('is_admin', 'true');
        console.log('🔓 Mode admin active');
    }
}
