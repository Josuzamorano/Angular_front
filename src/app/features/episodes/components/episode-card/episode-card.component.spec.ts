import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpisodeCardComponent } from './episode-card.component';
import { Episode } from '../../../../core/models/episode.model';

const MOCK_EPISODE: Episode = {
  id: 1,
  name: 'Pilot',
  air_date: 'December 2, 2013',
  episode: 'S01E01',
  characters: ['char/1', 'char/2'],
};

describe('EpisodeCardComponent', () => {
  let fixture: ComponentFixture<EpisodeCardComponent>;
  let component: EpisodeCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EpisodeCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EpisodeCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('episode', MOCK_EPISODE);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display episode name', () => {
    const title = fixture.nativeElement.querySelector('h2.ep-card__title');
    expect(title.textContent).toContain('Pilot');
  });

  it('should display episode code as badge', () => {
    const badges = fixture.nativeElement.querySelectorAll('.badge');
    const texts = Array.from<Element>(badges).map(b => b.textContent?.trim());
    expect(texts).toContain('S01E01');
  });

  it('should emit selected event when card is clicked', () => {
    const emitted: Episode[] = [];
    component.selected.subscribe((ep: Episode) => emitted.push(ep));
    fixture.nativeElement.querySelector('article.ep-card').click();
    expect(emitted).toEqual([MOCK_EPISODE]);
  });
});