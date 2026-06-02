import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { RickMortyService } from './rick-morty.service';
import { environment } from '../../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Episode } from '../models/episode.model';

const MOCK_RESPONSE: ApiResponse<Episode> = {
  info: { count: 51, pages: 3, next: 'https://rickandmortyapi.com/api/episode?page=2', prev: null },
  results: [
    {
      id: 1,
      name: 'Pilot',
      air_date: 'December 2, 2013',
      episode: 'S01E01',
      characters: ['https://rickandmortyapi.com/api/character/1'],
    },
  ],
};

describe('RickMortyService', () => {
  let service: RickMortyService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(RickMortyService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch episodes without filters', () => {
    service.getEpisodes().subscribe(res => {
      expect(res.results.length).toBe(1);
      expect(res.results[0].name).toBe('Pilot');
      expect(res.info.count).toBe(51);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/episode`);
    expect(req.request.method).toBe('GET');
    req.flush(MOCK_RESPONSE);
  });

  it('should pass name filter as query param', () => {
    service.getEpisodes({ name: 'Pilot' }).subscribe();

    const req = httpMock.expectOne(r => r.url.includes('/episode') && r.params.get('name') === 'Pilot');
    expect(req.request.method).toBe('GET');
    req.flush(MOCK_RESPONSE);
  });

  it('should pass page filter as query param', () => {
    service.getEpisodes({ page: 2 }).subscribe();

    const req = httpMock.expectOne(r => r.params.get('page') === '2');
    req.flush(MOCK_RESPONSE);
  });
});
