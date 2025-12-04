import React from 'react';
import { useEpisodes } from '../hooks/useCharacters';
import { Episode } from '../types';

interface EpisodeListProps {
  episodeUrls: string[];
}

const EpisodeList: React.FC<EpisodeListProps> = ({ episodeUrls }) => {
  const { data, isLoading, error } = useEpisodes(episodeUrls);

  if (isLoading) {
    return <div>Loading episodes...</div>;
  }

  if (error) {
    return <div>Error loading episodes</div>;
  }

  if (!data) {
    return null;
  }

  const episodes = Array.isArray(data) ? data : [data];

  return (
    <div>
      <h3 style={{ marginBottom: '16px' , color:"#0f3d16e4" }}>Episodes ({episodes.length})</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {episodes.map((episode: Episode) => (
          <li
            key={episode.id}
            style={{
              padding: '12px',
              marginBottom: '8px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#f9f9f9',
            }}
          >
            <div style={{ fontWeight: 'bold', marginBottom: '4px', color:"#103d1bff"}}>
              {episode.name}
            </div>
            <div style={{ fontSize: '14px', color: '#0f3d16c4' }}>
              {episode.episode} - {episode.air_date}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EpisodeList;

