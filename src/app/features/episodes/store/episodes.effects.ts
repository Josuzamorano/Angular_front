import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

const MAX_CHARACTERS_PER_REQUEST = 20;
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { EpisodesActions } from './episodes.actions';
import { RickMortyService } from '../../../core/services/rick-morty.service';

@Injectable()
export class EpisodesEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(RickMortyService);

  loadEpisodes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EpisodesActions.loadEpisodes),
      switchMap(({ filters }) =>
        this.service.getEpisodes(filters).pipe(
          map(res => EpisodesActions.loadEpisodesSuccess({ episodes: res.results, info: res.info })),
          catchError((err: HttpErrorResponse) => {
            if (err.status === 404) {
              return of(EpisodesActions.loadEpisodesSuccess({
                episodes: [],
                info: { count: 0, pages: 0, next: null, prev: null },
              }));
            }
            const message = err.status === 0
              ? 'Network error. Check your connection.'
              : 'Server error. Please try again later.';
            return of(EpisodesActions.loadEpisodesFailure({ error: message }));
          })
        )
      )
    )
  );

  loadCharacters$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EpisodesActions.selectEpisode),
      switchMap(({ episode }) => {
        const urls = episode.characters.slice(0, MAX_CHARACTERS_PER_REQUEST);
        if (!urls.length) return of(EpisodesActions.loadCharactersSuccess({ characters: [] }));
        return this.service.getCharactersByUrls(urls).pipe(
          map(characters => EpisodesActions.loadCharactersSuccess({ characters })),
          catchError(() => of(EpisodesActions.loadCharactersFailure({ error: 'Failed to load characters' })))
        );
      })
    )
  );
}