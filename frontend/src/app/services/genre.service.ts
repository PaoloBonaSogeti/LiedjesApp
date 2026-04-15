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
