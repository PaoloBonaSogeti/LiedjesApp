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
