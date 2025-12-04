import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { Character, Episode, ApiResponse } from '../types';

export const fetchCharacters = async (
  page: number = 1,
  name?: string
): Promise<ApiResponse<Character>> => {
  const params: { page: number; name?: string } = { page };
  if (name) {
    params.name = name;
  }

  try {
    const response = await axios.get<ApiResponse<Character>>(
      `${API_BASE_URL}/character`,
      { params }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
    }
    throw error;
  }
};

export const fetchCharacterById = async (id: number): Promise<Character> => {
  const response = await axios.get<Character>(
    `${API_BASE_URL}/character/${id}`
  );
  return response.data;
};

export const fetchEpisodes = async (
  episodeIds: number[]
): Promise<Episode | Episode[]> => {
  if (episodeIds.length === 0) {
    return [];
  }
  const ids = episodeIds.join(',');
  const response = await axios.get<Episode | Episode[]>(
    `${API_BASE_URL}/episode/${ids}`
  );
  return response.data;
};

