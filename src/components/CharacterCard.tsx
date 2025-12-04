import React from 'react';
import { Character } from '../types';

interface CharacterCardProps {
  character: Character;
  onClick: () => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        border: '1px solid #0737061a',
        borderRadius: '8px',
        padding: '16px',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        backgroundColor: '#53c5393f',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <img
        src={character.image}
        alt={character.name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '4px',
          marginBottom: '12px',
        }}
      />
      <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' , color:"green"}}>{character.name}</h3>
      <p style={{ margin: '4px 0', color: '#514f4fff', fontSize: '14px' }}>
        Status: {character.status}
      </p>
      <p style={{ margin: '4px 0', color: '#514f4fff', fontSize: '14px' }}>
        Species: {character.species}
      </p>
    </div>
  );
};

export default CharacterCard;

