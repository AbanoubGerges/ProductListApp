import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Checkbox } from 'react-native-paper';
import formatPrice from '../utils/formatPrice';

export type Product = {
  id: string;
  title: string;
  description?: string;
  price: number;
  image?: string;
  tags?: string[];
};

type Props = {
  item: Product;
  selected: boolean;
  onToggle: (id: string) => void;
};

function ProductCardComponent({ item, selected, onToggle }: Props) {
  return (
    <Card
      style={[styles.card, selected && styles.cardSelected]}
      onPress={() => onToggle(item.id)}>
      {item.image ? <Card.Cover source={{uri: item.image}} /> : null}
      <Card.Content>
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
          <Checkbox
            status={selected ? 'checked' : 'unchecked'}
            onPress={() => onToggle(item.id)}
            color="red"
            uncheckedColor="green"
            label="selected"
            
          />
        </View>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
        {item.description ? (
          <Text numberOfLines={2} style={styles.desc}>
            {item.description}
          </Text>
        ) : null}
      </Card.Content>
    </Card>
  );
}

export default React.memo(ProductCardComponent, (prev, next) => {
  return prev.item.id === next.item.id && prev.selected === next.selected;
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 12,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: '#ff5252',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontWeight: '700', fontSize: 16 },
  price: { color: 'green', marginTop: 6, fontWeight: '600' },
  desc: { color: '#666', marginTop: 4 },
});
