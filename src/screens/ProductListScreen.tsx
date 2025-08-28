import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  useWindowDimensions,
  Alert,
  StyleSheet,
  Text as RNText,
} from 'react-native';
import {
  Appbar,
  ActivityIndicator,
  FAB,
  Text,
  useTheme,
} from 'react-native-paper';
import ProductCard, { Product } from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import SortButton from '../components/SortButton';
import useDebouncedValue from '../hooks/useDebouncedValue';
import usePagination from '../hooks/usePagination';
import productsJson from '../data/products.json';

type Props = {
  toggleTheme: () => void;
  isDark: boolean;
};

export default function ProductListScreen({ toggleTheme, isDark }: Props) {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const numColumns = width > height ? 2 : 1;
  const PAGE_SIZE = 10;

  const [products, setProducts] = useState<Product[]>(
    (productsJson as any[]).map(p => ({ ...p, id: String(p.id) })) as Product[],
  );

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 300);
  const [sortMode, setSortMode] = useState<'none' | 'asc' | 'desc'>('none');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  
  const filteredSorted = useMemo(() => {
    let data = products.slice();

    if (debouncedQuery.length >= 3) {
      const q = debouncedQuery.toLowerCase().trim();
      data = data.filter(p => {
        if (p.title?.toLowerCase().includes(q)) return true;
        if (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
          return true;
        return false;
      });
    }

    if (sortMode === 'asc') data.sort((a, b) => a.price - b.price);
    else if (sortMode === 'desc') data.sort((a, b) => b.price - a.price);
    return data;
  }, [products, debouncedQuery, sortMode]);

  const { displayed, loadMore, loadingMore, reset } = usePagination(
    filteredSorted,
    PAGE_SIZE,
  );

  useEffect(() => {
    reset();
  }, [debouncedQuery, sortMode, products]);

  const toggleSelect = (id: string) =>
    setSelected(prev => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });

  const clearSelection = () => setSelected(new Set());

  const confirmDeleteSelected = () => {
    if (selected.size === 0) return;
    Alert.alert(
      'Delete selected',
      `Delete ${selected.size} selected item(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const ids = Array.from(selected);
            setProducts(prev => prev.filter(p => !ids.includes(p.id)));
            clearSelection();
          },
        },
      ],
    );
  };

  const cycleSort = () =>
    setSortMode(s => (s === 'none' ? 'asc' : s === 'asc' ? 'desc' : 'none'));

  const Footer = () => {
    if (loadingMore) return <ActivityIndicator style={{ margin: 20 }} />;
    if (displayed.length >= filteredSorted.length)
      return (
        <RNText style={[styles.footer, { color: colors.onSurfaceVariant }]}>
          --- No more products ---
        </RNText>
      );
    return null;
  };

  const getItemLayout = (_: any, index: number) => {
    const itemHeight = 220;
    const rows = Math.floor(index / numColumns);
    return { length: itemHeight, offset: itemHeight * rows, index };
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <Appbar.Header mode="center-aligned">
        <Appbar.Action
          icon={isDark ? 'white-balance-sunny' : 'moon-waxing-crescent'}
          onPress={toggleTheme}
        />
        <Appbar.Content
          style={{flex: 1, alignSelf: 'center'}}
          title={<Text style={{textAlign: 'center'}}>Products</Text>}
        />
        <SortButton sortMode={sortMode} onPress={cycleSort} />
      </Appbar.Header>

      <SearchBar value={query} onChange={setQuery} />

      <FlatList
        data={displayed}
        key={numColumns}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <ProductCard
            item={item}
            selected={selected.has(item.id)}
            onToggle={toggleSelect}
          />
        )}
        numColumns={numColumns}
        columnWrapperStyle={
          numColumns > 1 ? {justifyContent: 'space-between'} : undefined
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={Footer}
        contentContainerStyle={{paddingBottom: 120, paddingHorizontal: 8}}
        getItemLayout={getItemLayout}
      />

      {selected.size > 0 && (
        <FAB
          icon="delete"
          label={`Delete (${selected.size})`}
          style={styles.fab}
          onPress={confirmDeleteSelected}
          small={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  footer: { textAlign: 'center', margin: 20 },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 20,
  },
});
