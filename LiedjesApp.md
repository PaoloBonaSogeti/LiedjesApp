# MyTestApp — Stap-voor-stap Handleiding

> Volg deze handleiding om exact dezelfde applicatie op te bouwen: een Angular 21 frontend met
> een ASP.NET Core Web API backend, gekoppeld aan SQL Server LocalDB.

---

## Vereisten

Zorg dat je het volgende hebt geïnstalleerd:

- **Node.js** (v20+) en npm (v11+)
- **Angular CLI** v21+ → `npm install -g @angular/cli`
- **.NET 10 SDK** (of nieuwer)
- **Entity Framework Core Tools** → `dotnet tool install --global dotnet-ef`
- **SQL Server LocalDB** (meegeleverd met Visual Studio of apart te installeren)

---

## Stap 1 — Angular project aanmaken

```bash
cd D:\troeptest
ng new myTestApp --style=css --routing --ssr=false
cd myTestApp
```

---

## Stap 2 — Globale styling (`src/styles.css`)

Vervang de inhoud van `src/styles.css` met:

```css
/* === Reset & Base === */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
  line-height: 1.6;
  color: #1a1a1a;
  background: #fafafa;
  min-height: 100vh;
}

a {
  color: inherit;
  text-decoration: none;
}

a:focus-visible {
  outline: 2px solid #4a90d9;
  outline-offset: 2px;
  border-radius: 2px;
}

ul {
  list-style: none;
}

h1, h2, h3 {
  line-height: 1.3;
}

h2 {
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
}

p {
  margin-bottom: 1rem;
}
```

---

## Stap 3 — App root component

### `src/app/app.ts`

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('myTestApp');
}
```

### `src/app/app.html`

```html
<app-menu />

<main class="content">
  <router-outlet />
</main>
```

### `src/app/app.css`

```css
:host {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.content {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

@media (min-width: 768px) {
  .content {
    padding: 2rem 1.5rem;
  }
}

@media (min-width: 1024px) {
  .content {
    padding: 2rem 2rem;
  }
}
```

---

## Stap 4 — Menu component

Maak het component aan:

```bash
ng generate component menu --flat
```

### `src/app/menu/menu.ts`

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-inner">
        <span class="brand">🎵 MyTestApp</span>

        <button
          class="hamburger"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="main-nav"
          aria-label="Menu openen"
          (click)="menuOpen.set(!menuOpen())"
        >
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
        </button>

        <nav id="main-nav" aria-label="Hoofdmenu" [class.open]="menuOpen()">
          <ul>
            <li>
              <a routerLink="/liedjes" routerLinkActive="active" (click)="menuOpen.set(false)">Liedjes</a>
            </li>
            <li>
              <a routerLink="/genres" routerLinkActive="active" (click)="menuOpen.set(false)">Genres</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .header {
      background: #2c3e50;
      color: #fff;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 960px;
      margin: 0 auto;
      padding: 0 1rem;
      height: 56px;
    }

    .brand {
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    .hamburger {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      border-radius: 4px;
    }

    .hamburger:focus-visible {
      outline: 2px solid #4a90d9;
      outline-offset: 2px;
    }

    .hamburger-line {
      display: block;
      width: 24px;
      height: 2px;
      background: #fff;
      border-radius: 2px;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }

    nav ul {
      display: flex;
      gap: 0.25rem;
    }

    nav a {
      display: block;
      padding: 0.5rem 1rem;
      color: #ecf0f1;
      border-radius: 6px;
      font-weight: 500;
      transition: background 0.15s ease;
    }

    nav a.active {
      background: rgba(255, 255, 255, 0.15);
    }

    nav a:hover,
    nav a:focus-visible {
      background: rgba(255, 255, 255, 0.1);
    }

    @media (max-width: 767px) {
      nav {
        display: none;
        position: absolute;
        top: 56px;
        left: 0;
        right: 0;
        background: #2c3e50;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }

      nav.open {
        display: block;
      }

      nav ul {
        flex-direction: column;
        padding: 0.5rem 0;
      }

      nav a {
        padding: 0.75rem 1.5rem;
        border-radius: 0;
      }

      nav a:hover,
      nav a:focus-visible {
        background: rgba(255, 255, 255, 0.08);
      }
    }

    @media (min-width: 768px) {
      .hamburger {
        display: none;
      }

      nav {
        display: flex !important;
      }
    }
  `,
})
export class Menu {
  readonly menuOpen = signal(false);
}
```

---

## Stap 5 — Services

### `src/app/services/genre.service.ts`

Maak de map aan en het bestand:

```bash
mkdir src\app\services
```

```typescript
import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface GenreOption {
  id: string;
  value: string;
  label: string;
}

@Injectable({
  providedIn: 'root',
})
export class GenreService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/genres';
  private readonly _genres = signal<GenreOption[]>([]);

  readonly genres = this._genres.asReadonly();
  readonly count = computed(() => this._genres().length);

  laden(): Observable<GenreOption[]> {
    return this.http.get<GenreOption[]>(this.apiUrl).pipe(
      tap(data => this._genres.set(data))
    );
  }

  toevoegen(genre: Omit<GenreOption, 'id'>): Observable<GenreOption> {
    return this.http.post<GenreOption>(this.apiUrl, genre).pipe(
      tap(nieuw => this._genres.update(lijst => [...lijst, nieuw]))
    );
  }

  wijzigen(id: string, updates: Partial<Omit<GenreOption, 'id'>>): Observable<void> {
    const huidig = this._genres().find(g => g.id === id);
    const body = { ...huidig, ...updates };
    return this.http.put<void>(`${this.apiUrl}/${id}`, body).pipe(
      tap(() => this._genres.update(lijst =>
        lijst.map(g => g.id === id ? { ...g, ...updates } : g)
      ))
    );
  }

  verwijderen(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this._genres.update(lijst => lijst.filter(g => g.id !== id)))
    );
  }
}
```

### `src/app/services/liedjes.service.ts`

```typescript
import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { GenreOption } from './genre.service';

export interface Liedje {
  technicalId: string;
  liedjesId: string;
  title: string;
  genreId: string;
  genre?: GenreOption;
}

@Injectable({
  providedIn: 'root',
})
export class LiedjesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/liedjes';
  private readonly _liedjes = signal<Liedje[]>([]);

  readonly liedjes = this._liedjes.asReadonly();
  readonly count = computed(() => this._liedjes().length);

  laden(): Observable<Liedje[]> {
    return this.http.get<Liedje[]>(this.apiUrl).pipe(
      tap(data => this._liedjes.set(data))
    );
  }

  toevoegen(liedje: Omit<Liedje, 'technicalId'>): Observable<Liedje> {
    return this.http.post<Liedje>(this.apiUrl, liedje).pipe(
      tap(nieuw => this._liedjes.update(lijst => [...lijst, nieuw]))
    );
  }

  wijzigen(technicalId: string, updates: Partial<Omit<Liedje, 'technicalId'>>): Observable<void> {
    const huidig = this._liedjes().find(l => l.technicalId === technicalId);
    const body = { ...huidig, ...updates };
    return this.http.put<void>(`${this.apiUrl}/${technicalId}`, body).pipe(
      tap(() => this._liedjes.update(lijst =>
        lijst.map(l => l.technicalId === technicalId ? { ...l, ...updates } : l)
      ))
    );
  }

  verwijderen(technicalId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${technicalId}`).pipe(
      tap(() => this._liedjes.update(lijst => lijst.filter(l => l.technicalId !== technicalId)))
    );
  }
}
```

---

## Stap 6 — App configuratie

### `src/app/app.config.ts`

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
  ]
};
```

---

## Stap 7 — Routes

### `src/app/app.routes.ts`

```typescript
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
```

---

## Stap 8 — Liedjes parent component

Maak de componenten aan met Angular CLI:

```bash
ng generate component liedjes --flat
ng generate component liedjes/overzicht --flat
ng generate component liedjes/toevoegen --flat
ng generate component liedjes/wijzigen --flat
ng generate component liedjes/verwijderen --flat
```

### `src/app/liedjes/liedjes.ts`

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-liedjes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './liedjes.html',
  styleUrl: './liedjes.css',
})
export class Liedjes {}
```

### `src/app/liedjes/liedjes.html`

```html
<nav class="submenu" aria-label="Liedjes submenu">
  <ul>
    <li><a routerLink="overzicht" routerLinkActive="active">📋 Overzicht</a></li>
    <li><a routerLink="toevoegen" routerLinkActive="active">➕ Toevoegen</a></li>
    <li><a routerLink="wijzigen" routerLinkActive="active">✏️ Wijzigen</a></li>
    <li><a routerLink="verwijderen" routerLinkActive="active">🗑️ Verwijderen</a></li>
  </ul>
</nav>

<section class="page-content">
  <router-outlet />
</section>
```

### `src/app/liedjes/liedjes.css`

```css
.submenu ul {
  display: flex;
  gap: 0.5rem;
  padding: 0;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #e0e0e0;
}

.submenu a {
  display: block;
  padding: 0.75rem 1rem;
  color: #555;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: color 0.15s ease, border-color 0.15s ease;
  white-space: nowrap;
}

.submenu a.active {
  color: #2c3e50;
  border-bottom-color: #2c3e50;
  font-weight: 600;
}

.submenu a:hover,
.submenu a:focus-visible {
  color: #2c3e50;
  background: #f5f5f5;
  border-radius: 6px 6px 0 0;
}

.page-content {
  background: #fff;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

@media (max-width: 767px) {
  .submenu ul {
    gap: 0;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .submenu ul::-webkit-scrollbar {
    display: none;
  }

  .submenu a {
    padding: 0.625rem 0.75rem;
    font-size: 0.9rem;
  }

  .page-content {
    padding: 1rem;
    border-radius: 6px;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .submenu a {
    padding: 0.75rem 1.25rem;
  }
}

@media (min-width: 1024px) {
  .submenu a {
    padding: 0.75rem 1.5rem;
  }

  .page-content {
    padding: 2rem;
  }
}
```

---

## Stap 9 — Liedjes child components

### `src/app/liedjes/overzicht/overzicht.ts`

```typescript
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LiedjesService } from '../../services/liedjes.service';
import { GenreService } from '../../services/genre.service';

@Component({
  selector: 'app-overzicht',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
  template: `
    <h2>Overzicht liedjes</h2>

    @if (liedjesService.liedjes().length === 0) {
      <p class="empty">Er zijn nog geen liedjes toegevoegd.</p>
    } @else {
      <div class="filters">
        <div class="filter-field">
          <label for="filterLiedjesId">Liedjes ID</label>
          <input
            id="filterLiedjesId"
            type="text"
            placeholder="Zoek op ID..."
            [ngModel]="filterLiedjesId()"
            (ngModelChange)="filterLiedjesId.set($event)"
          />
        </div>
        <div class="filter-field">
          <label for="filterTitel">Titel</label>
          <input
            id="filterTitel"
            type="text"
            placeholder="Zoek op titel..."
            [ngModel]="filterTitel()"
            (ngModelChange)="filterTitel.set($event)"
          />
        </div>
        <div class="filter-field">
          <label for="filterGenre">Genre</label>
          <select
            id="filterGenre"
            [ngModel]="filterGenre()"
            (ngModelChange)="filterGenre.set($event)"
          >
            <option value="">Alle genres</option>
            @for (g of genres(); track g.id) {
              <option [value]="g.id">{{ g.label }}</option>
            }
          </select>
        </div>
        @if (hasActiveFilter()) {
          <button class="btn-clear" (click)="resetFilters()">Filters wissen</button>
        }
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Liedjes ID</th>
              <th>Titel</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            @for (liedje of gefilterdeLiedjes(); track liedje.technicalId) {
              <tr>
                <td>{{ liedje.liedjesId }}</td>
                <td>{{ liedje.title }}</td>
                <td>{{ liedje.genre?.label ?? liedje.genreId }}</td>
              </tr>
            } @empty {
              <tr>
                <td colspan="3" class="no-results">Geen liedjes gevonden met deze filters.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      <p class="count">{{ gefilterdeLiedjes().length }} van {{ liedjesService.count() }} liedjes</p>
    }
  `,
  styles: `
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: flex-end;
      margin-bottom: 1.25rem;
      padding: 1rem;
      background: #f9f9f9;
      border-radius: 8px;
      border: 1px solid #e8e8e8;
    }

    .filter-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      flex: 1;
      min-width: 150px;
    }

    .filter-field label {
      font-weight: 600;
      font-size: 0.8rem;
      color: #555;
    }

    .filter-field input,
    .filter-field select {
      padding: 0.5rem 0.75rem;
      border: 1px solid #ccc;
      border-radius: 6px;
      font-size: 0.9rem;
    }

    .filter-field input:focus,
    .filter-field select:focus {
      outline: none;
      border-color: #4a90d9;
      box-shadow: 0 0 0 2px rgba(74, 144, 217, 0.25);
    }

    .btn-clear {
      padding: 0.5rem 1rem;
      background: #e0e0e0;
      color: #333;
      border: none;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease;
    }

    .btn-clear:hover {
      background: #d0d0d0;
    }

    .table-wrapper {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      text-align: left;
      padding: 0.625rem 0.75rem;
      border-bottom: 1px solid #e0e0e0;
    }

    th {
      background: #f5f5f5;
      font-weight: 600;
      font-size: 0.9rem;
      color: #555;
    }

    tr:hover td {
      background: #fafafa;
    }

    .no-results {
      text-align: center;
      color: #777;
      font-style: italic;
      padding: 1.5rem 0.75rem;
    }

    .empty {
      color: #777;
      font-style: italic;
    }

    .count {
      margin-top: 1rem;
      font-size: 0.9rem;
      color: #555;
    }

    @media (max-width: 767px) {
      .filters {
        flex-direction: column;
      }

      .filter-field {
        min-width: 100%;
      }
    }
  `,
})
export class Overzicht {
  protected readonly liedjesService = inject(LiedjesService);
  private readonly genreService = inject(GenreService);

  readonly genres = this.genreService.genres;
  readonly filterLiedjesId = signal('');
  readonly filterTitel = signal('');
  readonly filterGenre = signal('');

  readonly hasActiveFilter = computed(() =>
    this.filterLiedjesId() !== '' || this.filterTitel() !== '' || this.filterGenre() !== ''
  );

  readonly gefilterdeLiedjes = computed(() => {
    const liedjesId = this.filterLiedjesId().toLowerCase();
    const titel = this.filterTitel().toLowerCase();
    const genre = this.filterGenre();

    return this.liedjesService.liedjes().filter(l =>
      (liedjesId === '' || l.liedjesId.toLowerCase().includes(liedjesId)) &&
      (titel === '' || l.title.toLowerCase().includes(titel)) &&
      (genre === '' || l.genreId === genre)
    );
  });

  constructor() {
    this.liedjesService.laden().subscribe();
    this.genreService.laden().subscribe();
  }

  resetFilters(): void {
    this.filterLiedjesId.set('');
    this.filterTitel.set('');
    this.filterGenre.set('');
  }
}
```

### `src/app/liedjes/toevoegen/toevoegen.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GenreService } from '../../services/genre.service';
import { LiedjesService } from '../../services/liedjes.service';

@Component({
  selector: 'app-toevoegen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Liedje toevoegen</h2>

    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="technicalId" type="hidden" />

      <div class="form-field">
        <label for="liedjesId">Liedjes ID</label>
        <input id="liedjesId" formControlName="liedjesId" type="text" />
        @if (form.controls.liedjesId.touched && form.controls.liedjesId.invalid) {
          <span class="error" role="alert">Liedjes ID is verplicht.</span>
        }
      </div>

      <div class="form-field">
        <label for="title">Titel</label>
        <input id="title" formControlName="title" type="text" />
        @if (form.controls.title.touched && form.controls.title.invalid) {
          <span class="error" role="alert">Titel is verplicht.</span>
        }
      </div>

      <div class="form-field">
        <label for="genreId">Genre</label>
        <select id="genreId" formControlName="genreId">
          <option value="" disabled>-- Kies een genre --</option>
          @for (g of genres(); track g.id) {
            <option [value]="g.id">{{ g.label }}</option>
          }
        </select>
        @if (form.controls.genreId.touched && form.controls.genreId.invalid) {
          <span class="error" role="alert">Genre is verplicht.</span>
        }
      </div>

      <button type="submit" [disabled]="form.invalid">Opslaan</button>
    </form>

    @if (showModal()) {
      <div class="overlay" (click)="sluitModal()" (keydown.escape)="sluitModal()">
        <dialog class="modal" open role="alertdialog" aria-labelledby="modal-title" (click)="$event.stopPropagation()">
          <div class="modal-icon">✅</div>
          <h3 id="modal-title">Liedje toegevoegd!</h3>
          <p>Het liedje is succesvol opgeslagen.</p>
          <button class="modal-btn" (click)="sluitModal()">Naar overzicht</button>
        </dialog>
      </div>
    }
  `,
  styles: `
    form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 480px;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    label {
      font-weight: 600;
      font-size: 0.9rem;
      color: #333;
    }

    input, select {
      padding: 0.5rem 0.75rem;
      border: 1px solid #ccc;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.15s ease;
    }

    input:focus, select:focus {
      outline: none;
      border-color: #4a90d9;
      box-shadow: 0 0 0 2px rgba(74, 144, 217, 0.25);
    }

    .error {
      color: #d32f2f;
      font-size: 0.85rem;
    }

    button[type="submit"] {
      align-self: flex-start;
      padding: 0.6rem 1.5rem;
      background: #2c3e50;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    button[type="submit"]:hover:not(:disabled) {
      background: #3d5269;
    }

    button[type="submit"]:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal {
      position: relative;
      margin: 0;
      background: #fff;
      border: none;
      border-radius: 12px;
      padding: 2rem;
      max-width: 400px;
      width: 90%;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .modal-icon {
      font-size: 3rem;
      margin-bottom: 0.75rem;
    }

    .modal h3 {
      margin: 0 0 0.5rem;
      font-size: 1.25rem;
      color: #2e7d32;
    }

    .modal p {
      color: #555;
      margin-bottom: 1.5rem;
    }

    .modal-btn {
      padding: 0.6rem 2rem;
      background: #2c3e50;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .modal-btn:hover {
      background: #3d5269;
    }
  `,
})
export class Toevoegen {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly genreService = inject(GenreService);
  private readonly liedjesService = inject(LiedjesService);

  readonly genres = this.genreService.genres;
  readonly showModal = signal(false);

  readonly form = this.fb.nonNullable.group({
    technicalId: [''],
    liedjesId: ['', Validators.required],
    title: ['', Validators.required],
    genreId: ['', Validators.required],
  });

  constructor() {
    this.genreService.laden().subscribe();
  }

  onSubmit(): void {
    if (this.form.valid) {
      const { liedjesId, title, genreId } = this.form.getRawValue();
      this.liedjesService.toevoegen({ liedjesId, title, genreId }).subscribe(() => {
        this.form.reset();
        this.showModal.set(true);
      });
    }
  }

  sluitModal(): void {
    this.showModal.set(false);
    this.router.navigate(['/liedjes/overzicht']);
  }
}
```

### `src/app/liedjes/wijzigen/wijzigen.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LiedjesService, Liedje } from '../../services/liedjes.service';
import { GenreService } from '../../services/genre.service';

@Component({
  selector: 'app-wijzigen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Liedje wijzigen</h2>

    @if (liedjesService.liedjes().length === 0) {
      <p class="empty">Er zijn nog geen liedjes om te wijzigen.</p>
    } @else if (!geselecteerd()) {
      <div class="select-list">
        <p>Selecteer een liedje om te wijzigen:</p>
        <ul>
          @for (liedje of liedjesService.liedjes(); track liedje.technicalId) {
            <li>
              <button (click)="selecteer(liedje)">
                {{ liedje.liedjesId }} — {{ liedje.title }}
              </button>
            </li>
          }
        </ul>
      </div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-field">
          <label for="liedjesId">Liedjes ID</label>
          <input id="liedjesId" formControlName="liedjesId" type="text" />
          @if (form.controls.liedjesId.touched && form.controls.liedjesId.invalid) {
            <span class="error" role="alert">Liedjes ID is verplicht.</span>
          }
        </div>

        <div class="form-field">
          <label for="title">Titel</label>
          <input id="title" formControlName="title" type="text" />
          @if (form.controls.title.touched && form.controls.title.invalid) {
            <span class="error" role="alert">Titel is verplicht.</span>
          }
        </div>

        <div class="form-field">
          <label for="genre">Genre</label>
          <select id="genreId" formControlName="genreId">
            <option value="" disabled>-- Kies een genre --</option>
            @for (g of genres(); track g.id) {
              <option [value]="g.id">{{ g.label }}</option>
            }
          </select>
          @if (form.controls.genreId.touched && form.controls.genreId.invalid) {
            <span class="error" role="alert">Genre is verplicht.</span>
          }
        </div>

        <div class="actions">
          <button type="submit" [disabled]="form.invalid || form.pristine">Opslaan</button>
          <button type="button" class="btn-secondary" (click)="annuleer()">Annuleren</button>
        </div>
      </form>
    }

    @if (showModal()) {
      <div class="overlay" (click)="sluitModal()" (keydown.escape)="sluitModal()">
        <dialog class="modal" open role="alertdialog" aria-labelledby="modal-title" (click)="$event.stopPropagation()">
          <div class="modal-icon">✅</div>
          <h3 id="modal-title">Liedje gewijzigd!</h3>
          <p>Het liedje is succesvol gewijzigd.</p>
          <button class="modal-btn" (click)="sluitModal()">Naar overzicht</button>
        </dialog>
      </div>
    }
  `,
  styles: `
    .select-list ul {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }

    .select-list button {
      width: 100%;
      text-align: left;
      padding: 0.75rem 1rem;
      background: #f5f5f5;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .select-list button:hover,
    .select-list button:focus-visible {
      background: #e8e8e8;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 480px;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    label {
      font-weight: 600;
      font-size: 0.9rem;
      color: #333;
    }

    input, select {
      padding: 0.5rem 0.75rem;
      border: 1px solid #ccc;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.15s ease;
    }

    input:focus, select:focus {
      outline: none;
      border-color: #4a90d9;
      box-shadow: 0 0 0 2px rgba(74, 144, 217, 0.25);
    }

    .error {
      color: #d32f2f;
      font-size: 0.85rem;
    }

    .actions {
      display: flex;
      gap: 0.75rem;
    }

    button[type="submit"] {
      padding: 0.6rem 1.5rem;
      background: #2c3e50;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    button[type="submit"]:hover:not(:disabled) {
      background: #3d5269;
    }

    button[type="submit"]:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-secondary {
      padding: 0.6rem 1.5rem;
      background: #e0e0e0;
      color: #333;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .btn-secondary:hover {
      background: #d0d0d0;
    }

    .empty {
      color: #777;
      font-style: italic;
    }

    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal {
      position: relative;
      margin: 0;
      background: #fff;
      border: none;
      border-radius: 12px;
      padding: 2rem;
      max-width: 400px;
      width: 90%;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .modal-icon {
      font-size: 3rem;
      margin-bottom: 0.75rem;
    }

    .modal h3 {
      margin: 0 0 0.5rem;
      font-size: 1.25rem;
      color: #2e7d32;
    }

    .modal p {
      color: #555;
      margin-bottom: 1.5rem;
    }

    .modal-btn {
      padding: 0.6rem 2rem;
      background: #2c3e50;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .modal-btn:hover {
      background: #3d5269;
    }
  `,
})
export class Wijzigen {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly liedjesService = inject(LiedjesService);
  private readonly genreService = inject(GenreService);

  readonly genres = this.genreService.genres;
  readonly geselecteerd = signal<Liedje | null>(null);
  readonly showModal = signal(false);

  readonly form = this.fb.nonNullable.group({
    liedjesId: ['', Validators.required],
    title: ['', Validators.required],
    genreId: ['', Validators.required],
  });

  constructor() {
    this.liedjesService.laden().subscribe();
    this.genreService.laden().subscribe();
  }

  selecteer(liedje: Liedje): void {
    this.geselecteerd.set(liedje);
    this.form.setValue({
      liedjesId: liedje.liedjesId,
      title: liedje.title,
      genreId: liedje.genreId,
    });
  }

  annuleer(): void {
    this.geselecteerd.set(null);
    this.form.reset();
  }

  onSubmit(): void {
    const liedje = this.geselecteerd();
    if (this.form.valid && liedje) {
      this.liedjesService.wijzigen(liedje.technicalId, this.form.getRawValue()).subscribe(() => {
        this.showModal.set(true);
      });
    }
  }

  sluitModal(): void {
    this.showModal.set(false);
    this.router.navigate(['/liedjes/overzicht']);
  }
}
```

### `src/app/liedjes/verwijderen/verwijderen.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LiedjesService, Liedje } from '../../services/liedjes.service';

@Component({
  selector: 'app-verwijderen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <h2>Liedje verwijderen</h2>

    @if (liedjesService.liedjes().length === 0 && !showModal()) {
      <p class="empty">Er zijn geen liedjes om te verwijderen.</p>
    } @else if (!teBevestigen() && !showModal()) {
      <div class="select-list">
        <p>Selecteer een liedje om te verwijderen:</p>
        <ul>
          @for (liedje of liedjesService.liedjes(); track liedje.technicalId) {
            <li>
              <button (click)="teBevestigen.set(liedje)">
                {{ liedje.liedjesId }} — {{ liedje.title }}
              </button>
            </li>
          }
        </ul>
      </div>
    } @else if (teBevestigen()) {
      <div class="confirm">
        <p>Weet je zeker dat je het volgende liedje wilt verwijderen?</p>
        <dl>
          <dt>Liedjes ID</dt>
          <dd>{{ teBevestigen()!.liedjesId }}</dd>
          <dt>Titel</dt>
          <dd>{{ teBevestigen()!.title }}</dd>
          <dt>Genre</dt>
          <dd>{{ teBevestigen()!.genre?.label ?? teBevestigen()!.genreId }}</dd>
        </dl>
        <div class="actions">
          <button class="btn-danger" (click)="bevestig()">Verwijderen</button>
          <button class="btn-secondary" (click)="annuleer()">Annuleren</button>
        </div>
      </div>
    }

    @if (showModal()) {
      <div class="overlay" (click)="sluitModal()" (keydown.escape)="sluitModal()">
        <dialog class="modal" open role="alertdialog" aria-labelledby="modal-title" (click)="$event.stopPropagation()">
          <div class="modal-icon">✅</div>
          <h3 id="modal-title">Liedje verwijderd!</h3>
          <p>Het liedje is succesvol verwijderd.</p>
          <button class="modal-btn" (click)="sluitModal()">Naar overzicht</button>
        </dialog>
      </div>
    }
  `,
  styles: `
    .select-list ul {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }

    .select-list button {
      width: 100%;
      text-align: left;
      padding: 0.75rem 1rem;
      background: #f5f5f5;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .select-list button:hover,
    .select-list button:focus-visible {
      background: #fce4ec;
      border-color: #e57373;
    }

    .confirm {
      max-width: 480px;
    }

    .confirm p {
      font-weight: 600;
      margin-bottom: 1rem;
    }

    dl {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 0.25rem 1rem;
      margin-bottom: 1.5rem;
      padding: 1rem;
      background: #fff3e0;
      border-radius: 6px;
    }

    dt {
      font-weight: 600;
      color: #555;
    }

    dd {
      margin: 0;
    }

    .actions {
      display: flex;
      gap: 0.75rem;
    }

    .btn-danger {
      padding: 0.6rem 1.5rem;
      background: #d32f2f;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .btn-danger:hover {
      background: #b71c1c;
    }

    .btn-secondary {
      padding: 0.6rem 1.5rem;
      background: #e0e0e0;
      color: #333;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .btn-secondary:hover {
      background: #d0d0d0;
    }

    .empty {
      color: #777;
      font-style: italic;
    }

    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal {
      position: relative;
      margin: 0;
      background: #fff;
      border: none;
      border-radius: 12px;
      padding: 2rem;
      max-width: 400px;
      width: 90%;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .modal-icon {
      font-size: 3rem;
      margin-bottom: 0.75rem;
    }

    .modal h3 {
      margin: 0 0 0.5rem;
      font-size: 1.25rem;
      color: #2e7d32;
    }

    .modal p {
      color: #555;
      margin-bottom: 1.5rem;
    }

    .modal-btn {
      padding: 0.6rem 2rem;
      background: #2c3e50;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .modal-btn:hover {
      background: #3d5269;
    }
  `,
})
export class Verwijderen {
  private readonly router = inject(Router);
  protected readonly liedjesService = inject(LiedjesService);
  readonly teBevestigen = signal<Liedje | null>(null);
  readonly showModal = signal(false);

  constructor() {
    this.liedjesService.laden().subscribe();
  }

  bevestig(): void {
    const liedje = this.teBevestigen();
    if (liedje) {
      this.liedjesService.verwijderen(liedje.technicalId).subscribe(() => {
        this.teBevestigen.set(null);
        this.showModal.set(true);
      });
    }
  }

  annuleer(): void {
    this.teBevestigen.set(null);
  }

  sluitModal(): void {
    this.showModal.set(false);
    this.router.navigate(['/liedjes/overzicht']);
  }
}
```

---

## Stap 10 — Genres componenten

```bash
ng generate component genres --flat
ng generate component genres/overzicht --flat
ng generate component genres/toevoegen --flat
ng generate component genres/wijzigen --flat
ng generate component genres/verwijderen --flat
```

### `src/app/genres/genres.ts`

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-genres',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './genres.html',
  styleUrl: './genres.css',
})
export class Genres {}
```

### `src/app/genres/genres.html`

```html
<nav class="submenu" aria-label="Genres submenu">
  <ul>
    <li><a routerLink="overzicht" routerLinkActive="active">📋 Overzicht</a></li>
    <li><a routerLink="toevoegen" routerLinkActive="active">➕ Toevoegen</a></li>
    <li><a routerLink="wijzigen" routerLinkActive="active">✏️ Wijzigen</a></li>
    <li><a routerLink="verwijderen" routerLinkActive="active">🗑️ Verwijderen</a></li>
  </ul>
</nav>

<section class="page-content">
  <router-outlet />
</section>
```

### `src/app/genres/genres.css`

Dezelfde CSS als `liedjes.css` (zie Stap 8).

### `src/app/genres/overzicht/overzicht.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GenreService } from '../../services/genre.service';

@Component({
  selector: 'app-genres-overzicht',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <h2>Overzicht genres</h2>

    @if (genreService.genres().length === 0) {
      <p class="empty">Er zijn nog geen genres.</p>
    } @else {
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Waarde</th>
              <th>Label</th>
            </tr>
          </thead>
          <tbody>
            @for (genre of genreService.genres(); track genre.id) {
              <tr>
                <td>{{ genre.value }}</td>
                <td>{{ genre.label }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      <p class="count">Totaal: {{ genreService.count() }} genres</p>
    }
  `,
  styles: `
    .table-wrapper { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 0.625rem 0.75rem; border-bottom: 1px solid #e0e0e0; }
    th { background: #f5f5f5; font-weight: 600; font-size: 0.9rem; color: #555; }
    tr:hover td { background: #fafafa; }
    .empty { color: #777; font-style: italic; }
    .count { margin-top: 1rem; font-size: 0.9rem; color: #555; }
  `,
})
export class Overzicht {
  protected readonly genreService = inject(GenreService);

  constructor() {
    this.genreService.laden().subscribe();
  }
}
```

### `src/app/genres/toevoegen/toevoegen.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GenreService } from '../../services/genre.service';

@Component({
  selector: 'app-genres-toevoegen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Genre toevoegen</h2>

    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div class="form-field">
        <label for="value">Waarde</label>
        <input id="value" formControlName="value" type="text" />
        @if (form.controls.value.touched && form.controls.value.invalid) {
          <span class="error" role="alert">Waarde is verplicht.</span>
        }
      </div>

      <div class="form-field">
        <label for="label">Label</label>
        <input id="label" formControlName="label" type="text" />
        @if (form.controls.label.touched && form.controls.label.invalid) {
          <span class="error" role="alert">Label is verplicht.</span>
        }
      </div>

      <button type="submit" [disabled]="form.invalid">Opslaan</button>
    </form>

    @if (showModal()) {
      <div class="overlay" (click)="sluitModal()" (keydown.escape)="sluitModal()">
        <dialog class="modal" open role="alertdialog" aria-labelledby="modal-title" (click)="$event.stopPropagation()">
          <div class="modal-icon">✅</div>
          <h3 id="modal-title">Genre toegevoegd!</h3>
          <p>Het genre is succesvol opgeslagen.</p>
          <button class="modal-btn" (click)="sluitModal()">Naar overzicht</button>
        </dialog>
      </div>
    }
  `,
  styles: `
    form { display: flex; flex-direction: column; gap: 1rem; max-width: 480px; }
    .form-field { display: flex; flex-direction: column; gap: 0.25rem; }
    label { font-weight: 600; font-size: 0.9rem; color: #333; }
    input { padding: 0.5rem 0.75rem; border: 1px solid #ccc; border-radius: 6px; font-size: 1rem; transition: border-color 0.15s ease; }
    input:focus { outline: none; border-color: #4a90d9; box-shadow: 0 0 0 2px rgba(74, 144, 217, 0.25); }
    .error { color: #d32f2f; font-size: 0.85rem; }
    button[type="submit"] { align-self: flex-start; padding: 0.6rem 1.5rem; background: #2c3e50; color: #fff; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    button[type="submit"]:hover:not(:disabled) { background: #3d5269; }
    button[type="submit"]:disabled { opacity: 0.5; cursor: not-allowed; }
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal { position: relative; margin: 0; background: #fff; border: none; border-radius: 12px; padding: 2rem; max-width: 400px; width: 90%; text-align: center; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    .modal-icon { font-size: 3rem; margin-bottom: 0.75rem; }
    .modal h3 { margin: 0 0 0.5rem; font-size: 1.25rem; color: #2e7d32; }
    .modal p { color: #555; margin-bottom: 1.5rem; }
    .modal-btn { padding: 0.6rem 2rem; background: #2c3e50; color: #fff; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    .modal-btn:hover { background: #3d5269; }
  `,
})
export class Toevoegen {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly genreService = inject(GenreService);

  readonly showModal = signal(false);

  readonly form = this.fb.nonNullable.group({
    value: ['', Validators.required],
    label: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.valid) {
      this.genreService.toevoegen(this.form.getRawValue()).subscribe(() => {
        this.form.reset();
        this.showModal.set(true);
      });
    }
  }

  sluitModal(): void {
    this.showModal.set(false);
    this.router.navigate(['/genres/overzicht']);
  }
}
```

### `src/app/genres/wijzigen/wijzigen.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GenreService, GenreOption } from '../../services/genre.service';

@Component({
  selector: 'app-genres-wijzigen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Genre wijzigen</h2>

    @if (genreService.genres().length === 0) {
      <p class="empty">Er zijn geen genres om te wijzigen.</p>
    } @else if (!geselecteerd()) {
      <div class="select-list">
        <p>Selecteer een genre om te wijzigen:</p>
        <ul>
          @for (genre of genreService.genres(); track genre.id) {
            <li>
              <button (click)="selecteer(genre)">{{ genre.label }} ({{ genre.value }})</button>
            </li>
          }
        </ul>
      </div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-field">
          <label for="value">Waarde</label>
          <input id="value" formControlName="value" type="text" />
          @if (form.controls.value.touched && form.controls.value.invalid) {
            <span class="error" role="alert">Waarde is verplicht.</span>
          }
        </div>
        <div class="form-field">
          <label for="label">Label</label>
          <input id="label" formControlName="label" type="text" />
          @if (form.controls.label.touched && form.controls.label.invalid) {
            <span class="error" role="alert">Label is verplicht.</span>
          }
        </div>
        <div class="actions">
          <button type="submit" [disabled]="form.invalid || form.pristine">Opslaan</button>
          <button type="button" class="btn-secondary" (click)="annuleer()">Annuleren</button>
        </div>
      </form>
    }

    @if (showModal()) {
      <div class="overlay" (click)="sluitModal()" (keydown.escape)="sluitModal()">
        <dialog class="modal" open role="alertdialog" aria-labelledby="modal-title" (click)="$event.stopPropagation()">
          <div class="modal-icon">✅</div>
          <h3 id="modal-title">Genre gewijzigd!</h3>
          <p>Het genre is succesvol gewijzigd.</p>
          <button class="modal-btn" (click)="sluitModal()">Naar overzicht</button>
        </dialog>
      </div>
    }
  `,
  styles: `
    .select-list ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.75rem; }
    .select-list button { width: 100%; text-align: left; padding: 0.75rem 1rem; background: #f5f5f5; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 1rem; cursor: pointer; transition: background 0.15s ease; }
    .select-list button:hover, .select-list button:focus-visible { background: #e8e8e8; }
    form { display: flex; flex-direction: column; gap: 1rem; max-width: 480px; }
    .form-field { display: flex; flex-direction: column; gap: 0.25rem; }
    label { font-weight: 600; font-size: 0.9rem; color: #333; }
    input { padding: 0.5rem 0.75rem; border: 1px solid #ccc; border-radius: 6px; font-size: 1rem; transition: border-color 0.15s ease; }
    input:focus { outline: none; border-color: #4a90d9; box-shadow: 0 0 0 2px rgba(74, 144, 217, 0.25); }
    .error { color: #d32f2f; font-size: 0.85rem; }
    .actions { display: flex; gap: 0.75rem; }
    button[type="submit"] { padding: 0.6rem 1.5rem; background: #2c3e50; color: #fff; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    button[type="submit"]:hover:not(:disabled) { background: #3d5269; }
    button[type="submit"]:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-secondary { padding: 0.6rem 1.5rem; background: #e0e0e0; color: #333; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    .btn-secondary:hover { background: #d0d0d0; }
    .empty { color: #777; font-style: italic; }
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal { position: relative; margin: 0; background: #fff; border: none; border-radius: 12px; padding: 2rem; max-width: 400px; width: 90%; text-align: center; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    .modal-icon { font-size: 3rem; margin-bottom: 0.75rem; }
    .modal h3 { margin: 0 0 0.5rem; font-size: 1.25rem; color: #2e7d32; }
    .modal p { color: #555; margin-bottom: 1.5rem; }
    .modal-btn { padding: 0.6rem 2rem; background: #2c3e50; color: #fff; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    .modal-btn:hover { background: #3d5269; }
  `,
})
export class Wijzigen {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly genreService = inject(GenreService);

  readonly geselecteerd = signal<GenreOption | null>(null);
  readonly showModal = signal(false);

  readonly form = this.fb.nonNullable.group({
    value: ['', Validators.required],
    label: ['', Validators.required],
  });

  constructor() {
    this.genreService.laden().subscribe();
  }

  selecteer(genre: GenreOption): void {
    this.geselecteerd.set(genre);
    this.form.setValue({ value: genre.value, label: genre.label });
  }

  annuleer(): void {
    this.geselecteerd.set(null);
    this.form.reset();
  }

  onSubmit(): void {
    const genre = this.geselecteerd();
    if (this.form.valid && genre) {
      this.genreService.wijzigen(genre.id, this.form.getRawValue()).subscribe(() => {
        this.showModal.set(true);
      });
    }
  }

  sluitModal(): void {
    this.showModal.set(false);
    this.router.navigate(['/genres/overzicht']);
  }
}
```

### `src/app/genres/verwijderen/verwijderen.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { GenreService, GenreOption } from '../../services/genre.service';

@Component({
  selector: 'app-genres-verwijderen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <h2>Genre verwijderen</h2>

    @if (genreService.genres().length === 0 && !showModal()) {
      <p class="empty">Er zijn geen genres om te verwijderen.</p>
    } @else if (!teBevestigen() && !showModal()) {
      <div class="select-list">
        <p>Selecteer een genre om te verwijderen:</p>
        <ul>
          @for (genre of genreService.genres(); track genre.id) {
            <li>
              <button (click)="teBevestigen.set(genre)">{{ genre.label }} ({{ genre.value }})</button>
            </li>
          }
        </ul>
      </div>
    } @else if (teBevestigen()) {
      <div class="confirm">
        <p>Weet je zeker dat je het volgende genre wilt verwijderen?</p>
        <dl>
          <dt>Waarde</dt>
          <dd>{{ teBevestigen()!.value }}</dd>
          <dt>Label</dt>
          <dd>{{ teBevestigen()!.label }}</dd>
        </dl>
        <div class="actions">
          <button class="btn-danger" (click)="bevestig()">Verwijderen</button>
          <button class="btn-secondary" (click)="annuleer()">Annuleren</button>
        </div>
      </div>
    }

    @if (showModal()) {
      <div class="overlay" (click)="sluitModal()" (keydown.escape)="sluitModal()">
        <dialog class="modal" open role="alertdialog" aria-labelledby="modal-title" (click)="$event.stopPropagation()">
          <div class="modal-icon">✅</div>
          <h3 id="modal-title">Genre verwijderd!</h3>
          <p>Het genre is succesvol verwijderd.</p>
          <button class="modal-btn" (click)="sluitModal()">Naar overzicht</button>
        </dialog>
      </div>
    }
  `,
  styles: `
    .select-list ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.75rem; }
    .select-list button { width: 100%; text-align: left; padding: 0.75rem 1rem; background: #f5f5f5; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 1rem; cursor: pointer; transition: background 0.15s ease; }
    .select-list button:hover, .select-list button:focus-visible { background: #fce4ec; border-color: #e57373; }
    .confirm { max-width: 480px; }
    .confirm p { font-weight: 600; margin-bottom: 1rem; }
    dl { display: grid; grid-template-columns: auto 1fr; gap: 0.25rem 1rem; margin-bottom: 1.5rem; padding: 1rem; background: #fff3e0; border-radius: 6px; }
    dt { font-weight: 600; color: #555; }
    dd { margin: 0; }
    .actions { display: flex; gap: 0.75rem; }
    .btn-danger { padding: 0.6rem 1.5rem; background: #d32f2f; color: #fff; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    .btn-danger:hover { background: #b71c1c; }
    .btn-secondary { padding: 0.6rem 1.5rem; background: #e0e0e0; color: #333; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    .btn-secondary:hover { background: #d0d0d0; }
    .empty { color: #777; font-style: italic; }
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal { position: relative; margin: 0; background: #fff; border: none; border-radius: 12px; padding: 2rem; max-width: 400px; width: 90%; text-align: center; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    .modal-icon { font-size: 3rem; margin-bottom: 0.75rem; }
    .modal h3 { margin: 0 0 0.5rem; font-size: 1.25rem; color: #2e7d32; }
    .modal p { color: #555; margin-bottom: 1.5rem; }
    .modal-btn { padding: 0.6rem 2rem; background: #2c3e50; color: #fff; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.15s ease; }
    .modal-btn:hover { background: #3d5269; }
  `,
})
export class Verwijderen {
  private readonly router = inject(Router);
  protected readonly genreService = inject(GenreService);
  readonly teBevestigen = signal<GenreOption | null>(null);
  readonly showModal = signal(false);

  constructor() {
    this.genreService.laden().subscribe();
  }

  bevestig(): void {
    const genre = this.teBevestigen();
    if (genre) {
      this.genreService.verwijderen(genre.id).subscribe(() => {
        this.teBevestigen.set(null);
        this.showModal.set(true);
      });
    }
  }

  annuleer(): void {
    this.teBevestigen.set(null);
  }

  sluitModal(): void {
    this.showModal.set(false);
    this.router.navigate(['/genres/overzicht']);
  }
}
```

---

## Stap 11 — Proxy configuratie

### `proxy.conf.json` (in de root van het Angular project)

```json
{
  "/api": {
    "target": "http://localhost:5047",
    "secure": false,
    "changeOrigin": true
  }
}
```

Dit is al geconfigureerd in `angular.json` onder `serve > options > proxyConfig`.

---

## Stap 12 — ASP.NET Core Web API

### 12.1 — Project aanmaken

```bash
cd D:\troeptest\myTestApp
dotnet new webapi -n MyTestApp.Api -o api --no-https
cd api
```

### 12.2 — NuGet packages toevoegen

```bash
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet add package Microsoft.EntityFrameworkCore.Tools
```

### 12.3 — Launch settings

Zorg ervoor dat `api/Properties/launchSettings.json` het http profiel heeft op poort 5047:

```json
{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": false,
      "applicationUrl": "http://localhost:5047",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    }
  }
}
```

### 12.4 — Models

#### `api/Models/Genre.cs`

```csharp
namespace MyTestApp.Api.Models;

public class Genre
{
    public Guid Id { get; set; }
    public string Value { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
}
```

#### `api/Models/Liedje.cs`

```csharp
namespace MyTestApp.Api.Models;

public class Liedje
{
    public Guid TechnicalId { get; set; }
    public string LiedjesId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public Guid GenreId { get; set; }
    public Genre? Genre { get; set; }
}
```

> **Let op:** `Genre` is nullable (`Genre?`) — anders eist ASP.NET model validation dat je het
> Genre object mee stuurt bij een POST.

### 12.5 — DbContext

#### `api/Data/AppDbContext.cs`

Maak de map `Data` aan:

```bash
mkdir Data
```

```csharp
using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Models;

namespace MyTestApp.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Liedje> Liedjes => Set<Liedje>();
    public DbSet<Genre> Genres => Set<Genre>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Liedje>(entity =>
        {
            entity.HasKey(e => e.TechnicalId);
            entity.HasOne(e => e.Genre)
                  .WithMany()
                  .HasForeignKey(e => e.GenreId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Genre>(entity =>
        {
            entity.HasKey(e => e.Id);
        });

        // Seed default genres
        modelBuilder.Entity<Genre>().HasData(
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000001"), Value = "standaard", Label = "Standaard" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000002"), Value = "kerst", Label = "Kerst" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000003"), Value = "carnaval", Label = "Carnaval" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000004"), Value = "koningsdag", Label = "Koningsdag" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000005"), Value = "anders", Label = "Anders" }
        );
    }
}
```

### 12.6 — Connection string

#### `api/appsettings.json`

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*",
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=MyTestAppDb;Trusted_Connection=True;TrustServerCertificate=True"
  }
}
```

### 12.7 — Program.cs

#### `api/Program.cs`

```csharp
using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
    });
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Angular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("Angular");
app.UseAuthorization();
app.MapControllers();

app.Run();
```

### 12.8 — Controllers

Maak de map `Controllers` aan:

```bash
mkdir Controllers
```

#### `api/Controllers/GenresController.cs`

```csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Data;
using MyTestApp.Api.Models;

namespace MyTestApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GenresController : ControllerBase
{
    private readonly AppDbContext _db;

    public GenresController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<List<Genre>>> GetAll()
    {
        return await _db.Genres.ToListAsync();
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Genre>> GetById(Guid id)
    {
        var genre = await _db.Genres.FindAsync(id);
        return genre is null ? NotFound() : Ok(genre);
    }

    [HttpPost]
    public async Task<ActionResult<Genre>> Create(Genre genre)
    {
        genre.Id = Guid.NewGuid();
        _db.Genres.Add(genre);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = genre.Id }, genre);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, Genre genre)
    {
        var existing = await _db.Genres.FindAsync(id);
        if (existing is null) return NotFound();

        existing.Value = genre.Value;
        existing.Label = genre.Label;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var genre = await _db.Genres.FindAsync(id);
        if (genre is null) return NotFound();

        _db.Genres.Remove(genre);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
```

#### `api/Controllers/LiedjesController.cs`

```csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Data;
using MyTestApp.Api.Models;

namespace MyTestApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LiedjesController : ControllerBase
{
    private readonly AppDbContext _db;

    public LiedjesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<List<Liedje>>> GetAll()
    {
        return await _db.Liedjes.Include(l => l.Genre).ToListAsync();
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Liedje>> GetById(Guid id)
    {
        var liedje = await _db.Liedjes.Include(l => l.Genre).FirstOrDefaultAsync(l => l.TechnicalId == id);
        return liedje is null ? NotFound() : Ok(liedje);
    }

    [HttpPost]
    public async Task<ActionResult<Liedje>> Create(Liedje liedje)
    {
        liedje.TechnicalId = Guid.NewGuid();
        _db.Liedjes.Add(liedje);
        await _db.SaveChangesAsync();
        var created = await _db.Liedjes.Include(l => l.Genre).FirstAsync(l => l.TechnicalId == liedje.TechnicalId);
        return CreatedAtAction(nameof(GetById), new { id = created.TechnicalId }, created);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, Liedje liedje)
    {
        var existing = await _db.Liedjes.FindAsync(id);
        if (existing is null) return NotFound();

        existing.LiedjesId = liedje.LiedjesId;
        existing.Title = liedje.Title;
        existing.GenreId = liedje.GenreId;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var liedje = await _db.Liedjes.FindAsync(id);
        if (liedje is null) return NotFound();

        _db.Liedjes.Remove(liedje);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
```

---

## Stap 13 — Database aanmaken (migraties)

Vanuit de `api/` map:

```bash
cd D:\troeptest\myTestApp\api
dotnet ef migrations add InitialCreate
dotnet ef database update
```

Dit maakt de database `MyTestAppDb` aan op LocalDB met de tabellen `Genres` en `Liedjes`,
inclusief de 5 standaard genres.

---

## Stap 14 — Applicatie starten

### Terminal 1 — API starten

```bash
cd D:\troeptest\myTestApp\api
dotnet run --launch-profile http
```

De API draait nu op `http://localhost:5047`.

### Terminal 2 — Angular starten

```bash
cd D:\troeptest\myTestApp
ng serve
```

De Angular app draait op `http://localhost:4200` en stuurt API-calls door naar de backend
via de proxy configuratie.

---

## Mappenstructuur (eindresultaat)

```
myTestApp/
├── angular.json
├── package.json
├── proxy.conf.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   └── app/
│       ├── app.ts
│       ├── app.html
│       ├── app.css
│       ├── app.config.ts
│       ├── app.routes.ts
│       ├── menu/
│       │   └── menu.ts
│       ├── services/
│       │   ├── genre.service.ts
│       │   └── liedjes.service.ts
│       ├── liedjes/
│       │   ├── liedjes.ts
│       │   ├── liedjes.html
│       │   ├── liedjes.css
│       │   ├── overzicht/
│       │   │   └── overzicht.ts
│       │   ├── toevoegen/
│       │   │   └── toevoegen.ts
│       │   ├── wijzigen/
│       │   │   └── wijzigen.ts
│       │   └── verwijderen/
│       │       └── verwijderen.ts
│       └── genres/
│           ├── genres.ts
│           ├── genres.html
│           ├── genres.css
│           ├── overzicht/
│           │   └── overzicht.ts
│           ├── toevoegen/
│           │   └── toevoegen.ts
│           ├── wijzigen/
│           │   └── wijzigen.ts
│           └── verwijderen/
│               └── verwijderen.ts
└── api/
    ├── MyTestApp.Api.csproj
    ├── Program.cs
    ├── appsettings.json
    ├── Properties/
    │   └── launchSettings.json
    ├── Models/
    │   ├── Genre.cs
    │   └── Liedje.cs
    ├── Data/
    │   └── AppDbContext.cs
    └── Controllers/
        ├── GenresController.cs
        └── LiedjesController.cs
```

---

## Technische details

| Onderdeel | Technologie |
|---|---|
| Frontend | Angular 21, TypeScript 5.9, standalone components |
| State management | Angular Signals + computed() |
| Formulieren | Reactive Forms |
| Change detection | OnPush op alle componenten |
| Lazy loading | Alle routes zijn lazy-loaded |
| Responsive design | CSS media queries (mobile/tablet/desktop) |
| Backend | ASP.NET Core (.NET 10) Web API |
| Database | SQL Server LocalDB via Entity Framework Core |
| FK relatie | Liedje → Genre via GenreId (Restrict delete) |
| Seed data | 5 standaard genres via EF Core HasData() |
| Communicatie | Angular proxy → API (dev), CORS (prod) |
