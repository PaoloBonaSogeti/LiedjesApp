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
                {{ liedje.liedjesId }} - {{ liedje.title }}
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
