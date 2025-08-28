import React from 'react';
import { Searchbar } from 'react-native-paper';

type Props = {
  value: string;
  onChange: (t: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <Searchbar
      placeholder="Search by title or tags (min 3 chars)..."
      value={value}
      onChangeText={onChange}
      style={{ margin: 8, borderRadius: 12 }}
    />
  );
}
