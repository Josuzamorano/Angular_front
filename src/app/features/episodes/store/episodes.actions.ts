import { createActionGroup, props } from '@ngrx/store';
import { Episode, EpisodeFilters } from '../../../core/models/episode.model';
import { ApiInfo } from '../../../core/models/api-response.model';
import { Character } from '../../../core/models/character.model';

export const EpisodesActions = createActionGroup({
  source: 'Episodes',
  events: {
    'Load Episodes': props<{ filters: Partial<EpisodeFilters> }>(),
    'Load Episodes Success': props<{ episodes: Episode[]; info: ApiInfo }>(),
    'Load Episodes Failure': props<{ error: string }>(),
    'Select Episode': props<{ episode: Episode }>(),
    'Load Characters Success': props<{ characters: Character[] }>(),
    'Load Characters Failure': props<{ error: string }>(),
  },
});
