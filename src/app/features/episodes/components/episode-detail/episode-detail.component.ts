import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Episode } from '../../../../core/models/episode.model';
import { selectCharacters, selectCharactersError, selectCharactersLoading } from '../../store/episodes.selectors';

export interface EpisodeDetailData {
  episode: Episode;
}

@Component({
  selector: 'app-episode-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatDialogModule],
  template: `
    <div class="modal">
      <button class="modal__close" (click)="dialogRef.close()" aria-label="Close">
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
        </svg>
      </button>

      <div class="modal__header">
        <h2 class="modal__title">{{ data.episode.name }}</h2>
        <div class="modal__badges">
          <span class="badge">{{ data.episode.episode }}</span>
          <span class="badge">{{ data.episode.air_date }}</span>
          <span class="badge">{{ data.episode.characters.length }} characters</span>
        </div>
      </div>

      <div class="modal__body">
        <div class="modal__section-header">
          <h3 class="modal__section-title">Characters</h3>
          @if (characters().length > 0) {
            <span class="modal__section-count">
              Showing {{ characters().length }} of {{ data.episode.characters.length }}
            </span>
          }
        </div>

        @if (charactersLoading()) {
          <div class="modal__loading">
            <div class="portal-spinner"></div>
          </div>
        } @else if (charactersError()) {
          <div class="modal__error">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
            </svg>
            <span>{{ charactersError() }}</span>
          </div>
        } @else {
          <div class="characters-grid">
            @for (char of characters(); track char.id) {
              <div class="char-item">
                <img [src]="char.image" [alt]="char.name" class="char-item__avatar" />
                <div class="char-item__info">
                  <span class="char-item__name">{{ char.name }}</span>
                  <span class="char-item__status status--{{ char.status.toLowerCase() }}">
                    {{ char.status }}
                  </span>
                </div>
              </div>
            } @empty {
              <p class="modal__empty">No character data available.</p>
            }
          </div>
        }
      </div>

      <div class="modal__footer">
        <button class="btn-ghost-green" (click)="dialogRef.close()">Close</button>
      </div>
    </div>
  `,
  styles: [`
    .modal {
      background: rgba(15, 23, 42, 0.97);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      overflow: hidden;
      position: relative;
      color: #e2e8f0;
    }

    .modal__close {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      cursor: pointer;
      color: #94a3b8;
      transition: all 0.2s;
      z-index: 10;
      &:hover { background: rgba(255, 255, 255, 0.1); color: #e2e8f0; }
    }

    .modal__header {
      padding: 2rem 2rem 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .modal__title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 0.75rem;
      padding-right: 2.5rem;
    }
    .modal__badges { display: flex; flex-wrap: wrap; gap: 0.5rem; }

    .modal__body {
      padding: 1.5rem 2rem;
      max-height: 50vh;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: rgba(151, 206, 76, 0.3) transparent;
    }

    .modal__section-header {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    .modal__section-title {
      font-size: 0.6875rem;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    .modal__section-count {
      font-size: 0.6875rem;
      color: #475569;
    }

    .modal__loading {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 2.5rem;
    }

    .characters-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 0.75rem;
    }

    .char-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 8px;
      transition: background 0.2s;
      &:hover { background: rgba(255, 255, 255, 0.07); }
    }
    .char-item__avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(151, 206, 76, 0.3);
      flex-shrink: 0;
    }
    .char-item__info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .char-item__name {
      font-size: 0.875rem;
      font-weight: 500;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .char-item__status { font-size: 0.75rem; }
    .status--alive  { color: #97ce4c; }
    .status--dead   { color: #f87171; }
    .status--unknown { color: #64748b; }

    .modal__empty { color: #64748b; font-size: 0.875rem; }

    .modal__error {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 2rem;
      color: #f87171;
      font-size: 0.875rem;
    }

    .modal__footer {
      padding: 1.25rem 2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      justify-content: flex-end;
    }

    .btn-ghost-green {
      background: transparent;
      border: 1px solid #97ce4c;
      color: #97ce4c;
      font-size: 0.875rem;
      font-weight: 500;
      padding: 0.5rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      &:hover { background: #97ce4c; color: #0f172a; }
    }
  `],
})
export class EpisodeDetailComponent {
  readonly data = inject<EpisodeDetailData>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<EpisodeDetailComponent>);
  private readonly store = inject(Store);

  readonly characters = toSignal(this.store.select(selectCharacters), { initialValue: [] });
  readonly charactersLoading = toSignal(this.store.select(selectCharactersLoading), { initialValue: false });
  readonly charactersError = toSignal(this.store.select(selectCharactersError), { initialValue: null });
}