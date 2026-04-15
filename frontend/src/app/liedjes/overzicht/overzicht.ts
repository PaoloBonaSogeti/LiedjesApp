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
