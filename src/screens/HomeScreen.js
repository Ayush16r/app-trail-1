import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground, TouchableOpacity, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { theme } from '../theme';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const newDrops = products.filter(p => p.isNewDrop);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Navbar navigation={navigation} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1200' }}
          style={styles.hero}
        >
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>OWN YOUR{'\n'}<Text style={styles.heroHighlight}>VIBE</Text></Text>
            <Text style={styles.heroSubtitle}>WEAR YOU VIVE</Text>
            <View style={{width: 150}}>
              <Button title="SHOP NOW" onPress={() => navigation.navigate('Shop')} />
            </View>
          </View>
        </ImageBackground>

        {/* Categories */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
            {categories.map((cat, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={[styles.catPill, idx === 0 && styles.catPillActive]}
              >
                <Text style={[styles.catText, idx === 0 && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* New Drops */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>NEW DROPS</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Shop')}>
              <Text style={styles.viewAll}>VIEW ALL</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.grid}>
            {newDrops.map((item) => (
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
  hero: {
    height: 400,
    justifyContent: 'flex-end',
    padding: 20,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,10,10,0.6)',
  },
  heroContent: {
    zIndex: 2,
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fff',
    lineHeight: 52,
    marginBottom: 8,
  },
  heroHighlight: {
    color: theme.colors.primary,
    fontStyle: 'italic',
  },
  heroSubtitle: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 20,
  },
  section: {
    paddingVertical: 24,
  },
  catScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  catPill: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: theme.colors.bgLightSecondary,
    borderRadius: 20,
  },
  catPillActive: {
    backgroundColor: theme.colors.textLight,
  },
  catText: {
    fontWeight: '700',
    color: theme.colors.textLightSecondary,
  },
  catTextActive: {
    color: theme.colors.bgLight,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  viewAll: {
    fontWeight: '700',
    color: theme.colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  }
});
