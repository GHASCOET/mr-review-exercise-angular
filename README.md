# Angular Films — Application TMDB

Application Angular 21 qui affiche une liste de films depuis l'API TheMovieDB avec filtrage par genre et recherche.

## Installation

```bash
npm install
ng serve
```

L'application sera disponible sur [http://localhost:4200](http://localhost:4200).

## Stack technique

- Angular 21 (standalone, signals, zoneless)
- RxJS 7
- TypeScript 5.9
- API TheMovieDB

## Structure

```
src/
├── app/
│   ├── components/
│   │   ├── statement/    # Enonce
│   │   └── exercise/     # Composant principal
│   ├── services/
│   │   └── movie.service.ts
│   ├── types/
│   │   ├── genre.ts
│   │   ├── movie.ts
│   │   └── index.ts
│   ├── pipes/
│   │   └── truncate.pipe.ts
│   └── app.component.ts
├── assets/
│   └── styles.css
├── environments/
├── index.html
└── main.ts
```

## Fonctionnalites

- Affichage des films a venir avec note, genres et synopsis
- Filtrage par genre
- Recherche par titre
- Architecture Angular moderne (signals, @for/@if, inject())
