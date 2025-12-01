import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacters';
import EpisodeList from '../components/EpisodeList';

const CharacterDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const characterId = id ? parseInt(id, 10) : 0;

  const { data: character, isLoading, error } = useCharacter(characterId);

  if (isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <div>Loading character details...</div>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div style={{ padding: '20px' }}>
        <div style={{ color: 'red', marginBottom: '20px' }}>
          Error loading character details. Please try again.
        </div>
        <button onClick={() => navigate('/')}>Back to Characters</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <button
        onClick={() => navigate('/')}
        style={{
          marginBottom: '20px',
          padding: '10px 20px',
          cursor: 'pointer',
        }}
      >
        ← Back to Characters
      </button>

      <div
        style={{
          display: 'flex',
          gap: '30px',
          marginBottom: '30px',
          flexWrap: 'wrap',
        }}
      >
        <img
          src={character.image}
          alt={character.name}
          style={{
            width: '300px',
            height: '300px',
            objectFit: 'cover',
            borderRadius: '8px',
          }}
        />

        <div style={{ flex: 1, minWidth: '250px' }}>
          <h1 style={{ marginTop: 0 }}>{character.name}</h1>
          
          <div style={{ marginBottom: '16px' }}>
            <strong>Status:</strong> {character.status}
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong>Species:</strong> {character.species}
          </div>
          
          {character.type && (
            <div style={{ marginBottom: '16px' }}>
              <strong>Type:</strong> {character.type}
            </div>
          )}
          
          <div style={{ marginBottom: '16px' }}>
            <strong>Gender:</strong> {character.gender}
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong>Origin:</strong> {character.origin.name}
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong>Location:</strong> {character.location.name}
          </div>
        </div>
      </div>

      <EpisodeList episodeUrls={character.episode} />
    </div>
  );
};

export default CharacterDetailsPage;

