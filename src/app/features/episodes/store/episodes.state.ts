import { Episode, EpisodeFilters } from '../../../core/models/episode.model';
import { ApiInfo } from '../../../core/models/api-response.model';
import { Character } from '../../../core/models/character.model';

export interface EpisodesState {
  episodes: Episode[];
  info: ApiInfo | null;
  loading: boolean;
  error: string | null;
  filters: EpisodeFilters;
  characters: Character[];
  charactersLoading: boolean;
  charactersError: string | null;
}

export const initialEpisodesState: EpisodesState = {
  episodes: [],
  info: null,
  loading: false,
  error: null,
  filters: { name: '', episode: '', page: 1 },
  characters: [],
  charactersLoading: false,
  charactersError: null,
};
