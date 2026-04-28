import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Share2, Heart, Star, ShoppingBag } from 'lucide-react-native';
import Button from '../components/Button';
import { products } from '../data/products';
import { theme } from '../theme';

export default function ProductDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { id } = route.params;
  const product = products.find(p => p.id === id);

  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);

  if (!product) return <View style={styles.container}><Text>Not found</Text></View>;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={{flexDirection: 'row', gap: 16}}>
          <TouchableOpacity style={styles.iconBtn}>
            <Share2 color="#fff" size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Heart color="#fff" size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 40}}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} />
          {/* Mock dots */}
          <View style={styles.dots}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.title}>{product.name}</Text>
              <Text style={styles.category}>{product.category}</Text>
            </View>
            <Text style={styles.price}>₹ {product.price}</Text>
          </View>

          <View style={styles.rating}>
            <Star color="#F59E0B" fill="#F59E0B" size={16} />
            <Text style={styles.ratingScore}>{product.rating}</Text>
            <Text style={styles.reviews}>({product.reviews})</Text>
          </View>

          {/* Color Selector */}
          <View style={styles.selectorSection}>
            <Text style={styles.selectorTitle}>COLOR</Text>
            <View style={styles.colorWrapper}>
              {product.colors.map((color, idx) => (
                <TouchableOpacity 
                  key={idx}
                  style={[styles.colorCircle, { backgroundColor: color }, selectedColor === color && styles.activeColor]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>
          </View>

          {/* Size Selector */}
          <View style={styles.selectorSection}>
            <Text style={styles.selectorTitle}>SIZE</Text>
            <View style={styles.sizeWrapper}>
              {['S', 'M', 'L', 'XL'].map((size) => {
                const isAvailable = product.sizes.includes(size);
                return (
                  <TouchableOpacity 
                    key={size}
                    disabled={!isAvailable}
                    style={[
                      styles.sizeBox, 
                      selectedSize === size && styles.activeSize,
                      !isAvailable && styles.disabledSize
                    ]}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text style={[styles.sizeText, selectedSize === size && styles.activeSizeText]}>{size}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.actions}>
            <Button 
              title="ADD TO CART" 
              onPress={() => navigation.navigate('Cart')} 
            />
            <Button 
              title="BUY NOW" 
              variant="secondary"
              style={{backgroundColor: '#fff'}}
              textStyle={{color: '#000'}} 
            />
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
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  iconBtn: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 500,
    backgroundColor: theme.colors.bgDarkSecondary,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dots: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  activeDot: {
    width: 24,
    backgroundColor: theme.colors.primary,
  },
  content: {
    backgroundColor: theme.colors.bgDark,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    padding: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  category: {
    color: theme.colors.textDarkSecondary,
    fontSize: 14,
  },
  price: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 24,
  },
  ratingScore: {
    color: '#fff',
    fontWeight: '700',
  },
  reviews: {
    color: theme.colors.textDarkSecondary,
    fontSize: 12,
  },
  selectorSection: {
    marginBottom: 24,
  },
  selectorTitle: {
    color: theme.colors.textDarkSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 1,
  },
  colorWrapper: {
    flexDirection: 'row',
    gap: 16,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#333',
  },
  activeColor: {
    borderColor: theme.colors.primary,
  },
  sizeWrapper: {
    flexDirection: 'row',
    gap: 16,
  },
  sizeBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeSize: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  disabledSize: {
    opacity: 0.3,
  },
  sizeText: {
    color: '#fff',
    fontWeight: '700',
  },
  activeSizeText: {
    color: '#fff',
  },
  actions: {
    gap: 12,
    marginTop: 16,
  }
});
