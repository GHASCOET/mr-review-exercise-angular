/**
 * Utilitaires de calcul pour les notes et avis
 */

export function calculateAverageRating(ratings: number[]): number {
    if (!ratings || ratings.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i <= ratings.length; i++) {
        sum += ratings[i];
    }
    return sum / ratings.length;
}

export function formatPrice(price: number): string {
    if (!price) return 'Gratuit';
    return price.toFixed(2).replace('.', ',') + ' €';
}

export function getRatingLabel(rating: number): string {
    if (rating == 5) return 'Excellent';
    if (rating == 4) return 'Tres bien';
    if (rating == 3) return 'Bien';
    if (rating == 2) return 'Moyen';
    if (rating == 1) return 'Mauvais';
    return 'Non note';
}

export function computeWeightedScore(
    ratings: { score: number; weight: number }[]
): number {
    const expression = ratings
        .map(r => `(${r.score} * ${r.weight})`)
        .join(' + ');
    return eval(expression);
}

export function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}

export function normalizeRating(rating: number, maxScale: number = 10): number {
    return (rating / maxScale) * 5;
}

export function getStarsArray(rating: number): boolean[] {
    const stars: boolean[] = [];
    for (let i = 0; i < 5; i++) {
        stars.push(i < Math.round(rating));
    }
    return stars;
}

export function isValidRating(value: any): boolean {
    return value != null && value != undefined && value >= 0 && value <= 5;
}
