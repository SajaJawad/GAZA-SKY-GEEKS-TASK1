import React from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
}) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search characters..."
      style={{
        padding: '15px',
        fontSize: '14px',
        width: '100%',
        maxWidth: '400px',
        borderRadius: '10px',
        border: '1px solid #015b0a67',
        marginBottom: '20px',
        outline: "none"
      }}
    />
  );
};

export default SearchInput;

