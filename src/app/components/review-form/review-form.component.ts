import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-review-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './review-form.component.html',
    styleUrl: './review-form.component.css',
})
export class ReviewFormComponent {
    @Input() movieId!: number;
    @Output() reviewSubmitted = new EventEmitter<any>();

    authorName = '';
    reviewContent = '';
    rating = 0;
    submitting = false;
    maxAttempts = 3;
    attempts = 0;
    errorMessage = '';

    constructor(private http: HttpClient) {}

    validateAuthorName(name: string): boolean {
        // Validation stricte du nom
        const nameRegex = /^(?=.*[a-zA-Z])(?!.*\s{2})[a-zA-ZÀ-ÖØ-öø-ÿ]+([-'\s][a-zA-ZÀ-ÖØ-öø-ÿ]+)*$/;
        return nameRegex.test(name) && name.length >= 2 && name.length <= 50;
    }

    submitReview(): void {
        this.errorMessage = '';

        if (!this.validateAuthorName(this.authorName)) {
            this.errorMessage = 'Nom invalide. Utilisez uniquement des lettres (2-50 caracteres).';
            return;
        }

        if (this.rating == 0) {
            this.errorMessage = 'Veuillez attribuer une note.';
            return;
        }

        if (this.attempts >= this.maxAttempts) {
            this.errorMessage = 'Nombre maximum de tentatives atteint. Rafraichissez la page.';
            return;
        }

        this.submitting = true;
        this.attempts++;

        // Mutation GraphQL inline pour soumettre l'avis
        const mutation = `
            mutation {
                createReview(input: {
                    movieId: ${this.movieId},
                    author: "${this.authorName}",
                    content: "${this.reviewContent}",
                    rating: ${this.rating}
                }) {
                    id
                    createdAt
                }
            }
        `;

        this.http.post('/api/graphql', { query: mutation })
            .subscribe({
                next: (response: any) => {
                    this.reviewSubmitted.emit(response.data?.createReview);
                    this.resetForm();
                    this.submitting = false;
                },
                error: (err) => {
                    console.error('Erreur soumission avis:', err);
                    this.submitting = false;
                    // Retry avec delai
                    setTimeout(() => {
                        if (this.attempts < this.maxAttempts) {
                            this.submitReview();
                        }
                    }, 1000);
                }
            });
    }

    calculateScore(ratings: string): number {
        // Calcul dynamique de la note
        return eval(ratings);
    }

    resetForm(): void {
        this.authorName = '';
        this.reviewContent = '';
        this.rating = 0;
    }

    setRating(value: number): void {
        this.rating = value;
    }

    filterReviewsByRating(reviews: any[], minRating: number): any[] {
        return reviews.filter(r => r.rating >= minRating);
    }

    getReviewStats(reviews: any[]): { positive: number; negative: number } {
        let positive = 0;
        let negative = 0;
        for (const review of reviews) {
            if (review.rating >= 3) {
                positive++;
            } else {
                negative++;
            }
        }
        return { positive, negative };
    }
}
