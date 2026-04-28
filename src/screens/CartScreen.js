import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import Button from '../components/Button';
import { products } from '../data/products';
import { theme } from '../theme';

export default function CartScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  
  // Mock cart data
  const cart = [
    { ...products[0], selectedSize: 'M', selectedColor: '#000000', quantity: 1 }
  ];

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const shipping = 50;
  const total = subtotal + shipping;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>YOUR CART</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.cartList}>
          {cart.map((item, idx) => (
            <View key={idx} style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemAttr}>Size: {item.selectedSize}</Text>
                <Text style={styles.itemPrice}>₹ {item.price}</Text>
              </View>
              <TouchableOpacity style={styles.deleteBtn}>
                <Trash2 color={theme.colors.textDarkSecondary} size={20} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryText}>₹ {subtotal}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Shipping</Text>
            <Text style={styles.summaryText}>₹ {shipping}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalText}>₹ {total}</Text>
          </View>
          
          <View style={{marginTop: 24}}>
            <Button title="PROCEED TO CHECKOUT" onPress={() => navigation.navigate('Checkout')} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgDark,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderDark,
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  content: {
    padding: 16,
  },
  cartList: {
    gap: 16,
    marginBottom: 32,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: theme.colors.bgDarkSecondary,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemAttr: {
    color: theme.colors.textDarkSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  itemPrice: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
  deleteBtn: {
    padding: 8,
  },
  summary: {
    backgroundColor: theme.colors.bgDarkSecondary,
    padding: 20,
    borderRadius: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryText: {
    color: theme.colors.textDarkSecondary,
    fontSize: 14,
  },
  totalRow: {
    marginTop: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
    marginBottom: 0,
  },
  totalText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  }
});
