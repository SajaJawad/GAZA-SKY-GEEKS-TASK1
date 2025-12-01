import { useQuery } from '@tanstack/react-query';
import { fetchCharacters, fetchCharacterById, fetchEpisodes } from '../services/api';
import { Character, Episode } from '../types';

export const useCharacters = (page: number = 1, name?: string) => {
  return useQuery({
    queryKey: ['characters', page, name],
    queryFn: () => fetchCharacters(page, name),
  });
};

export const useCharacter = (id: number) => {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterById(id),
    enabled: !!id,
  });
};

export const useEpisodes = (episodeUrls: string[]) => {
  // Extract episode IDs from URLs
  const episodeIds = episodeUrls.map((url) => {
    const match = url.match(/\/(\d+)$/);
    return match ? parseInt(match[1], 10) : null;
  }).filter((id): id is number => id !== null);

  return useQuery({
    queryKey: ['episodes', episodeIds],
    queryFn: () => fetchEpisodes(episodeIds),
    enabled: episodeIds.length > 0,
  });
};

