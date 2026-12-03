# aurelien.dev

Portfolio d'Aurélien Brillet, développeur Full Stack Java / React : **https://brilleta.github.io**

Une page unique en grille « bento », en français et en anglais, avec thème clair et sombre.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS v4, Geist
- motion (animations), Radix Dialog (modale accessible)
- i18next (FR/EN, clés de traduction typées)
- Vitest et Testing Library, oxlint, Prettier
- GitHub Actions : CI sur chaque branche, déploiement sur GitHub Pages depuis `main`

## Démarrer

```sh
pnpm install
pnpm dev
```

| Script                              | Rôle                                                       |
| ----------------------------------- | ---------------------------------------------------------- |
| `pnpm dev`                          | Serveur de développement                                   |
| `pnpm build`                        | Vérification des types et build de production dans `dist/` |
| `pnpm preview`                      | Sert le build en local                                     |
| `pnpm test`                         | Tests (Vitest)                                             |
| `pnpm lint`                         | oxlint                                                     |
| `pnpm format` / `pnpm format:check` | Prettier                                                   |

## Modifier le contenu

Tout le contenu est dans des fichiers TypeScript typés, bilingues (`{ fr, en }`), sans toucher aux composants :

| Fichier                            | Contenu                                          |
| ---------------------------------- | ------------------------------------------------ |
| `src/data/profile.ts`              | Identité, disponibilité, bio, points clés, photo |
| `src/data/skills.ts`               | Stack du hero et groupes de compétences          |
| `src/data/projects.ts`             | Projets (fiche, points forts, liens)             |
| `src/data/experiences.ts`          | Parcours et formation                            |
| `src/data/links.ts`                | LinkedIn et GitHub                               |
| `src/i18n/fr.ts`, `src/i18n/en.ts` | Textes de l'interface                            |

L'adresse email n'est jamais écrite en clair : elle est stockée en morceaux dans `src/data/contact.ts` et assemblée au clic.

## Choix techniques

- **Thème sans flash** : un script inline dans `index.html` applique le thème avant le premier rendu.
- **Accessibilité** : navigation au clavier, lien d'évitement, `prefers-reduced-motion` respecté, modale avec piège à focus et retour du focus.
- **Performance** : moteur d'animation chargé après le premier affichage (`LazyMotion`), photo préchargée et servie en plusieurs tailles. Lighthouse : 100 en accessibilité, bonnes pratiques et SEO ; 100 en performance sur desktop.
- **Tests** : jsdom ne mesure pas la mise en page, donc la sortie de la modale (transition partagée `layoutId`) est vérifiée sur son état fermé ; son retrait du DOM a été vérifié dans un vrai Chrome.
