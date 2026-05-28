import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="error-container">
      <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
      </svg>
      <p>{{ message() }}</p>
      <button class="retry-btn" (click)="retry.emit()">Retry</button>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4rem;
      gap: 1rem;
      color: #f87171;
      font-size: 0.875rem;
    }
    .retry-btn {
      background: transparent;
      border: 1px solid #f87171;
      color: #f87171;
      font-size: 0.875rem;
      padding: 0.5rem 1.25rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      &:hover { background: #f87171; color: #0f172a; }
    }
  `],
})
export class ErrorStateComponent {
  readonly message = input('Something went wrong.');
  readonly retry = output<void>();
}
