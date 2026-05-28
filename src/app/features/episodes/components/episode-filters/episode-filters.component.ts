import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Store } from '@ngrx/store';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EpisodesActions } from '../../store/episodes.actions';

const SEASONS = [
  { label: 'All seasons', value: '' },
  { label: 'Season 1', value: 'S01' },
  { label: 'Season 2', value: 'S02' },
  { label: 'Season 3', value: 'S03' },
  { label: 'Season 4', value: 'S04' },
  { label: 'Season 5', value: 'S05' },
];

@Component({
  selector: 'app-episode-filters',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="search()" class="filters">
      <div class="filters__search">
        <input
          class="glass-input"
          formControlName="name"
          type="text"
          placeholder="Search by name"
        />
        <span class="filters__search-icon">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
          </svg>
        </span>
      </div>

      <div class="filters__season">
        <label class="filters__season-label">Season</label>
        <div class="filters__select-wrap">
          <select class="glass-input" formControlName="episode" (change)="search()">
            @for (s of seasons; track s.value) {
              <option [value]="s.value">{{ s.label }}</option>
            }
          </select>
          <span class="filters__chevron">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
            </svg>
          </span>
        </div>
      </div>

      <div class="filters__actions">
        <button type="submit" class="btn-primary">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
          </svg>
          Search
        </button>
        <button type="button" class="btn-ghost" (click)="clear()">Clear</button>
      </div>
    </form>
  `,
  styles: [`
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: center;
      margin-bottom: 2rem;
    }

    .filters__search {
      position: relative;
      flex: 1;
      min-width: 220px;
      max-width: 380px;
    }
    .filters__search .glass-input { padding-right: 2.5rem; }
    .filters__search-icon {
      position: absolute;
      right: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      color: #64748b;
      pointer-events: none;
      display: flex;
      align-items: center;
    }

    .filters__season {
      position: relative;
      min-width: 180px;
    }
    .filters__season-label {
      position: absolute;
      top: -10px;
      left: 0.75rem;
      background: #0f172a;
      padding: 0 4px;
      font-size: 0.7rem;
      color: #64748b;
      z-index: 1;
    }
    .filters__select-wrap { position: relative; }
    .filters__select-wrap .glass-input { padding-right: 2.5rem; }
    .filters__chevron {
      position: absolute;
      right: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      color: #64748b;
      pointer-events: none;
      display: flex;
      align-items: center;
    }

    .filters__actions { display: flex; gap: 0.75rem; }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: #97ce4c;
      color: #0f172a;
      font-size: 0.875rem;
      font-weight: 600;
      padding: 0.625rem 1.25rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
      white-space: nowrap;
      &:hover { background: #a8d87a; }
    }

    .btn-ghost {
      background: rgba(30, 41, 59, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #e2e8f0;
      font-size: 0.875rem;
      font-weight: 500;
      padding: 0.625rem 1.25rem;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
      white-space: nowrap;
      &:hover { background: rgba(255, 255, 255, 0.1); }
    }
  `],
})
export class EpisodeFiltersComponent {
  private readonly store = inject(Store);
  private readonly fb = inject(FormBuilder);
  readonly seasons = SEASONS;

  readonly form = this.fb.group({ name: [''], episode: [''] });

  private readonly _nameReset = this.form.get('name')!.valueChanges.pipe(
    filter(v => v === ''),
    takeUntilDestroyed(),
  ).subscribe(() => this.search());

  search(): void {
    const val = this.form.value;
    this.store.dispatch(EpisodesActions.loadEpisodes({
      filters: { name: val.name ?? '', episode: val.episode ?? '', page: 1 },
    }));
  }

  clear(): void {
    this.form.reset({ name: '', episode: '' });
    this.search();
  }
}
