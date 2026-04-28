import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { theme } from '../theme';

export default function ShopScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category.includes(activeCategory));

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Navbar navigation={navigation} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>COLLECTION</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
            <TouchableOpacity 
              style={[styles.filterPill, activeCategory === 'All' && styles.filterPillActive]}
              onPress={() => setActiveCategory('All')}
            >
              <Text style={[styles.filterText, activeCategory === 'All' && styles.filterTextActive]}>All</Text>
            </TouchableOpacity>
            {categories.map((cat, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={[styles.filterPill, activeCategory === cat && styles.filterPillActive]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={[styles.filterText, activeCategory === cat && styles.filterTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.grid}>
            {filteredProducts.map((item) => (
              <View key={item.id} style={{width: '50%'}}>
                <ProductCard 
                  product={item} 
                  onPress={() => navigation.navigate('ProductDetail', { id: item.id })} 
                />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgLight,
  },
  content: {
    paddingVertical: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 20,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 24,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  filterPillActive: {
    backgroundColor: theme.colors.textLight,
    borderColor: theme.colors.textLight,
  },
  filterText: {
    fontWeight: '600',
    color: theme.colors.textLightSecondary,
  },
  filterTextActive: {
    color: theme.colors.bgLight,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  }
});
