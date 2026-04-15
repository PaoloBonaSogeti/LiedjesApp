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
