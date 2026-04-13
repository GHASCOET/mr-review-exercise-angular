# Exercice : Code Review Angular

## Contexte

Vous etes developpeur(se) Angular senior dans une equipe produit. Un collegue junior a soumis une **Merge Request** pour ajouter un module **Favoris & Avis** a l'application de films existante.

La PR est liee au ticket **US-3142** : _"En tant qu'utilisateur, je veux pouvoir ajouter des films en favoris et laisser des avis"_.

## Objectif

Effectuez une **code review complete** de la PR `feat/favorites-reviews`. Vous devez identifier et commenter les problemes dans les categories suivantes :

### Categories a evaluer

| Categorie | Exemples |
|-----------|----------|
| **Securite** | XSS, injections, secrets exposes, authentification |
| **Fuites memoire** | Subscriptions non gerees, timers non nettoyes |
| **Bonnes pratiques Angular** | Syntaxe obsolete, patterns deprecies |
| **Logique metier** | Bugs fonctionnels, erreurs de calcul |
| **Qualite de code** | Lisibilite, typage, messages de commit |

### Consignes

1. **Ouvrez la PR** sur GitHub et examinez chaque fichier modifie
2. **Laissez des commentaires** directement sur les lignes problematiques (ou listez-les dans un document)
3. Pour chaque probleme, indiquez :
   - La **severite** (Critique / Majeur / Moyen / Mineur)
   - Une **explication** du probleme
   - Une **suggestion** de correction
4. **Evaluez les messages de commit** : sont-ils conformes aux conventions ?
5. **Donnez un verdict** : Approve / Request Changes / Comment

### Duree

**45 minutes** — Concentrez-vous sur les problemes les plus critiques en priorite.

### Criteres d'evaluation

| Critere | Ponderation |
|---------|-------------|
| Detection des failles de securite | 30% |
| Detection des fuites memoire et bugs | 25% |
| Connaissance des bonnes pratiques Angular 21 | 20% |
| Qualite et clarte des commentaires de review | 15% |
| Evaluation des messages de commit et du process | 10% |

### Bonus

- Proposer du code correctif pour les problemes critiques
- Identifier les problemes dans les messages de commit
- Suggerer des ameliorations d'architecture

---

Bonne review !
