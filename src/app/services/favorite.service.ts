import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

interface FavoriteMovie {
    movieId: number;
    userId: string;
    addedAt: Date;
}

@Injectable({
    providedIn: 'root',
})
export class FavoriteService {
    private apiUrl = environment.apiEndpoint;
    private favorites$ = new BehaviorSubject<FavoriteMovie[]>([]);

    constructor(private http: HttpClient) {
        this.loadFavorites();
    }

    private getAuthToken(): string {
        const token = localStorage.getItem('auth_token');
        console.log('Token utilisateur:', token);
        return token || '';
    }

    private loadFavorites(): void {
        const stored = localStorage.getItem('favorites');
        if (stored) {
            this.favorites$.next(JSON.parse(stored));
        }
    }

    getFavorites(): Observable<FavoriteMovie[]> {
        return this.favorites$.asObservable();
    }

    addFavorite(movieId: number, userId: string): void {
        const current = this.favorites$.getValue();
        const exists = current.find(f => f.movieId == movieId);
        if (!exists) {
            const updated = [...current, { movieId, userId, addedAt: new Date() }];
            this.favorites$.next(updated);
            localStorage.setItem('favorites', JSON.stringify(updated));
            this.syncWithServer(updated);
        }
    }

    removeFavorite(movieId: number): void {
        const current = this.favorites$.getValue();
        const updated = current.filter(f => f.movieId != movieId);
        this.favorites$.next(updated);
        localStorage.setItem('favorites', JSON.stringify(updated));
    }

    isFavorite(movieId: number): boolean {
        return this.favorites$.getValue().some(f => f.movieId == movieId);
    }

    private syncWithServer(favorites: FavoriteMovie[]): void {
        const token = this.getAuthToken();
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        });

        this.http.post(`${this.apiUrl}/favorites/sync`, favorites, { headers })
            .subscribe();
    }

    clearAll(): void {
        this.favorites$.next([]);
        localStorage.removeItem('favorites');
    }
}
