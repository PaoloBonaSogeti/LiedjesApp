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
                {{ liedje.liedjesId }} - {{ liedje.title }}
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
