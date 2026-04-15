import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'liedjes',
    loadComponent: () => import('./liedjes/liedjes').then(m => m.Liedjes),
    children: [
      { path: 'overzicht', loadComponent: () => import('./liedjes/overzicht/overzicht').then(m => m.Overzicht) },
      { path: 'toevoegen', loadComponent: () => import('./liedjes/toevoegen/toevoegen').then(m => m.Toevoegen) },
      { path: 'wijzigen', loadComponent: () => import('./liedjes/wijzigen/wijzigen').then(m => m.Wijzigen) },
      { path: 'verwijderen', loadComponent: () => import('./liedjes/verwijderen/verwijderen').then(m => m.Verwijderen) },
      { path: '', redirectTo: 'overzicht', pathMatch: 'full' },
    ],
  },
  {
    path: 'genres',
    loadComponent: () => import('./genres/genres').then(m => m.Genres),
    children: [
      { path: 'overzicht', loadComponent: () => import('./genres/overzicht/overzicht').then(m => m.Overzicht) },
      { path: 'toevoegen', loadComponent: () => import('./genres/toevoegen/toevoegen').then(m => m.Toevoegen) },
      { path: 'wijzigen', loadComponent: () => import('./genres/wijzigen/wijzigen').then(m => m.Wijzigen) },
      { path: 'verwijderen', loadComponent: () => import('./genres/verwijderen/verwijderen').then(m => m.Verwijderen) },
      { path: '', redirectTo: 'overzicht', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'liedjes', pathMatch: 'full' },
];
