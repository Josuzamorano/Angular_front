import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { Episode } from '../../../../core/models/episode.model';

@Component({
  selector: 'app-episode-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="glass-card ep-card" (click)="selected.emit(episode())">
      <div class="ep-card__body">
        <h2 class="ep-card__title">{{ episode().name }}</h2>
        <p class="ep-card__date">{{ episode().air_date }}</p>
        <div class="ep-card__badges">
          <span class="badge">{{ episode().episode }}</span>
          <span class="badge">{{ episode().characters.length }} characters</span>
        </div>
      </div>
      <span class="ep-card__link">View details →</span>
    </article>
  `,
  styles: [`
    .ep-card {
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 192px;
      cursor: pointer;
    }
    .ep-card__title {
      font-size: 1.0625rem;
      font-weight: 600;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-bottom: 0.25rem;
    }
    .ep-card__date {
      font-size: 0.75rem;
      color: #94a3b8;
      margin-bottom: 1rem;
    }
    .ep-card__badges {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .ep-card__link {
      font-size: 0.875rem;
      font-weight: 500;
      color: #97ce4c;
      margin-top: 1rem;
      display: inline-block;
      transition: color 0.2s;
    }
    .ep-card:hover .ep-card__link { color: #a8d87a; }
  `],
})
export class EpisodeCardComponent {
  readonly episode = input.required<Episode>();
  readonly selected = output<Episode>();
}
