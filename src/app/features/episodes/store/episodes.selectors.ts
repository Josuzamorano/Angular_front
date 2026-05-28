import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EpisodesState } from './episodes.state';

export const selectEpisodesState = createFeatureSelector<EpisodesState>('episodes');

export const selectEpisodes = createSelector(selectEpisodesState, s => s.episodes);
export const selectEpisodesLoading = createSelector(selectEpisodesState, s => s.loading);
export const selectEpisodesError = createSelector(selectEpisodesState, s => s.error);
export const selectEpisodesInfo = createSelector(selectEpisodesState, s => s.info);
export const selectEpisodesFilters = createSelector(selectEpisodesState, s => s.filters);
export const selectCharacters = createSelector(selectEpisodesState, s => s.characters);
export const selectCharactersLoading = createSelector(selectEpisodesState, s => s.charactersLoading);
export const selectCharactersError = createSelector(selectEpisodesState, s => s.charactersError);
