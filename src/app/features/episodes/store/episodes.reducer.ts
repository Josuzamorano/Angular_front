import { createReducer, on } from '@ngrx/store';
import { EpisodesActions } from './episodes.actions';
import { EpisodesState, initialEpisodesState } from './episodes.state';

export const episodesReducer = createReducer(
  initialEpisodesState,

  on(EpisodesActions.loadEpisodes, (state, { filters }) => ({
    ...state,
    loading: true,
    error: null,
    filters: { ...state.filters, ...filters },
  })),

  on(EpisodesActions.loadEpisodesSuccess, (state, { episodes, info }) => ({
    ...state,
    loading: false,
    episodes,
    info,
  })),

  on(EpisodesActions.loadEpisodesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    episodes: [],
  })),

  on(EpisodesActions.selectEpisode, state => ({
    ...state,
    characters: [],
    charactersLoading: true,
    charactersError: null,
  })),

  on(EpisodesActions.loadCharactersSuccess, (state, { characters }) => ({
    ...state,
    characters,
    charactersLoading: false,
    charactersError: null,
  })),

  on(EpisodesActions.loadCharactersFailure, (state, { error }) => ({
    ...state,
    charactersLoading: false,
    charactersError: error,
  }))
);
