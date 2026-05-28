import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

const TTL_MS = 5 * 60 * 1000;
const MAX_ENTRIES = 100;

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly store = new Map<string, HttpResponse<unknown>>();
  private readonly timestamps = new Map<string, number>();

  get(url: string): Observable<HttpResponse<unknown>> | null {
    const entry = this.store.get(url);
    const ts = this.timestamps.get(url) ?? 0;
    if (entry && Date.now() - ts < TTL_MS) {
      return of(entry.clone());
    }
    return null;
  }

  set(url: string, response: HttpResponse<unknown>): void {
    if (this.store.size >= MAX_ENTRIES) {
      const oldest = this.store.keys().next().value!;
      this.store.delete(oldest);
      this.timestamps.delete(oldest);
    }
    this.store.set(url, response);
    this.timestamps.set(url, Date.now());
  }
}
