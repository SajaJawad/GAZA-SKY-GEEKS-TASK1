import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCharacters } from '../hooks/useCharacters';
import CharacterCard from '../components/CharacterCard';
import SearchInput from '../components/SearchInput';

const CharactersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const { data, isLoading, error } = useCharacters(page, searchTerm || undefined);

  const handleCharacterClick = (characterId: number) => {
    navigate(`/character/${characterId}`);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1); // Reset to first page when searching
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px' }}>Rick and Morty Characters</h1>
      
      <SearchInput
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Search characters by name..."
      />

      {isLoading && <div>Loading characters...</div>}

      {error && (
        <div style={{ color: 'red', marginBottom: '20px' }}>
          Error loading characters. Please try again.
        </div>
      )}

      {data && (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '20px',
            }}
          >
            {data.results.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onClick={() => handleCharacterClick(character.id)}
              />
            ))}
          </div>

          {data.info && (
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!data.info.prev}
                style={{
                  padding: '10px 20px',
                  cursor: data.info.prev ? 'pointer' : 'not-allowed',
                  opacity: data.info.prev ? 1 : 0.5,
                }}
              >
                Previous
              </button>
              <span style={{ padding: '10px' }}>
                Page {page} of {data.info.pages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!data.info.next}
                style={{
                  padding: '10px 20px',
                  cursor: data.info.next ? 'pointer' : 'not-allowed',
                  opacity: data.info.next ? 1 : 0.5,
                }}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {data && data.results.length === 0 && (
        <div>No characters found. Try a different search term.</div>
      )}
    </div>
  );
};

export default CharactersPage;

