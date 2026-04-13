import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
    name: 'reviewHighlight',
    standalone: true,
    pure: false,
})
export class ReviewHighlightPipe implements PipeTransform {
    constructor(private sanitizer: DomSanitizer) {}

    transform(value: string, searchTerm: string = ''): SafeHtml {
        if (!value) return '';
        if (!searchTerm) return this.sanitizer.bypassSecurityTrustHtml(value);

        // Mise en surbrillance du terme recherche
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        const highlighted = value.replace(regex, '<mark>$1</mark>');

        return this.sanitizer.bypassSecurityTrustHtml(highlighted);
    }
}
