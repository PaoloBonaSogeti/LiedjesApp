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
