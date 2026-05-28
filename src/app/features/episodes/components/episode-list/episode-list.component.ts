import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { EpisodesActions } from '../../store/episodes.actions';
import {
  selectEpisodes,
  selectEpisodesLoading,
  selectEpisodesError,
  selectEpisodesInfo,
  selectEpisodesFilters,
} from '../../store/episodes.selectors';
import { EpisodeCardComponent } from '../episode-card/episode-card.component';
import { EpisodeFiltersComponent } from '../episode-filters/episode-filters.component';
import { EpisodeDetailComponent } from '../episode-detail/episode-detail.component';
import { LoadingComponent } from '../../../../shared/components/loading/loading.component';
import { ErrorStateComponent } from '../../../../shared/components/error-state/error-state.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { Episode } from '../../../../core/models/episode.model';

@Component({
  selector: 'app-episode-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatPaginatorModule,
    EpisodeCardComponent,
    EpisodeFiltersComponent,
    LoadingComponent,
    ErrorStateComponent,
    EmptyStateComponent,
  ],
  template: `
    <header class="page-header">
      <h1 class="page-header__title">
        Rick &amp; Morty — <span class="page-header__accent">Episodes</span>
      </h1>
    </header>

    <main class="page-main">
      <app-episode-filters />

      @if (loading()) {
        <app-loading />
      } @else if (error()) {
        <app-error-state [message]="error()!" (retry)="reload()" />
      } @else if (!episodes().length) {
        <app-empty-state message="No episodes found" />
      } @else {
        <section class="episode-grid">
          @for (ep of episodes(); track ep.id) {
            <app-episode-card [episode]="ep" (selected)="openDetail($event)" />
          }
        </section>
      }
    </main>

    @if (pageInfo(); as info) {
      <footer class="page-footer">
        <span class="page-footer__info">
          {{ pageStart }} – {{ pageEnd(info.count) }} of {{ info.count }}
        </span>
        <mat-paginator
          [length]="info.count"
          [pageSize]="20"
          [pageIndex]="filters().page - 1"
          [hidePageSize]="true"
          [showFirstLastButtons]="false"
          (page)="onPage($event)"
        />
      </footer>
    }
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .page-header {
      max-width: 1280px;
      width: 100%;
      margin: 0 auto;
      padding: 2rem 3rem 1.5rem;
    }
    .page-header__title {
      font-size: clamp(1.25rem, 2.5vw, 1.75rem);
      font-weight: 600;
      color: #fff;
      letter-spacing: 0.02em;
    }
    .page-header__accent {
      color: #97ce4c;
      font-weight: 300;
    }

    .page-main {
      flex: 1;
      max-width: 1280px;
      width: 100%;
      margin: 0 auto;
      padding: 0 3rem 2rem;
    }

    .episode-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    .page-footer {
      position: sticky;
      bottom: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.25rem;
      padding: 0.25rem 3rem;
      background: rgba(9, 20, 38, 0.92);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .page-footer__info {
      font-size: 0.875rem;
      color: #64748b;
      margin-right: 0.25rem;
    }

    @media (max-width: 768px) {
      .page-header, .page-main { padding-left: 1.25rem; padding-right: 1.25rem; }
      .page-footer { padding-left: 1.25rem; padding-right: 1.25rem; }
      .episode-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; }
    }

    @media (max-width: 480px) {
      .episode-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class EpisodeListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly dialog = inject(MatDialog);
  private readonly document = inject(DOCUMENT);

  readonly episodes = toSignal(this.store.select(selectEpisodes), { initialValue: [] as Episode[] });
  readonly loading = toSignal(this.store.select(selectEpisodesLoading), { initialValue: false });
  readonly error = toSignal(this.store.select(selectEpisodesError), { initialValue: null });
  readonly pageInfo = toSignal(this.store.select(selectEpisodesInfo), { initialValue: null });
  readonly filters = toSignal(this.store.select(selectEpisodesFilters), {
    initialValue: { name: '', episode: '', page: 1 },
  });

  get pageStart(): number {
    return (this.filters().page - 1) * 20 + 1;
  }

  pageEnd(total: number): number {
    return Math.min(this.filters().page * 20, total);
  }

  ngOnInit(): void {
    this.loadPage(1);
  }

  reload(): void {
    this.loadPage(1);
  }

  onPage(event: PageEvent): void {
    this.loadPage(event.pageIndex + 1);
    this.document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openDetail(episode: Episode): void {
    this.store.dispatch(EpisodesActions.selectEpisode({ episode }));
    this.dialog.open(EpisodeDetailComponent, {
      data: { episode },
      width: '640px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      panelClass: 'portal-dialog',
    });
  }

  private loadPage(page: number): void {
    this.store.dispatch(EpisodesActions.loadEpisodes({ filters: { page } }));
  }
}