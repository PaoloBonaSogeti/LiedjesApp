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
