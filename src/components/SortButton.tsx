import React from 'react';
import { IconButton } from 'react-native-paper';

type Props = {
  sortMode: 'none' | 'asc' | 'desc';
  onPress: () => void;
};

export default function SortButton({ sortMode, onPress }: Props) {
  const icon =
    sortMode === 'none'
      ? 'sort'
      : sortMode === 'asc'
      ? 'sort-ascending'
      : 'sort-descending';
  return <IconButton icon={icon} onPress={onPress} />;
}
