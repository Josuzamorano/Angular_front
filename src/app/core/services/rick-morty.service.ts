import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '../models/api-response.model';
import { Episode, EpisodeFilters } from '../models/episode.model';
import { Character } from '../models/character.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RickMortyService {
  private readonly BASE_URL = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getEpisodes(filters: Partial<EpisodeFilters> = {}): Observable<ApiResponse<Episode>> {
    let params = new HttpParams();
    if (filters.name) params = params.set('name', filters.name);
    if (filters.episode) params = params.set('episode', filters.episode);
    if (filters.page != null && filters.page > 0) params = params.set('page', filters.page);
    return this.http.get<ApiResponse<Episode>>(`${this.BASE_URL}/episode`, { params });
  }

  getCharactersByUrls(urls: string[]): Observable<Character[]> {
    const ids = urls.map(u => u.split('/').pop() ?? '').filter(Boolean).join(',');
    return this.http.get<Character | Character[]>(`${this.BASE_URL}/character/${ids}`).pipe(
      map(res => Array.isArray(res) ? res : [res])
    );
  }
}
