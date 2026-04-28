import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Search, ShoppingBag, Menu } from 'lucide-react-native';
import { theme } from '../theme';

export default function Navbar({ navigation, cartCount = 0 }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconBtn}>
        <Menu color={theme.colors.textLight} size={24} />
      </TouchableOpacity>
      
      <View style={styles.center}>
        <Text style={styles.logoText}>bolb</Text>
      </View>
      
      <View style={styles.right}>
        <TouchableOpacity style={styles.iconBtn}>
          <Search color={theme.colors.textLight} size={22} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.cartBtn} 
          onPress={() => navigation.navigate('Cart')}
        >
          <ShoppingBag color={theme.colors.textLight} size={22} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: theme.colors.bgLight,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  logoText: {
    fontWeight: '900',
    fontSize: 20,
    fontStyle: 'italic',
    color: theme.colors.textLight,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 4,
    marginLeft: 12,
  },
  cartBtn: {
    padding: 4,
    marginLeft: 12,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: theme.colors.primary,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  }
});
