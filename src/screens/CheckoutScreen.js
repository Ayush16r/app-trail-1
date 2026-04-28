import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import Button from '../components/Button';
import { theme } from '../theme';

export default function CheckoutScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const total = 849; // Mock total

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft color={theme.colors.textLight} size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>CHECKOUT</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SHIPPING ADDRESS</Text>
          <View style={styles.form}>
            <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#aaa" />
            <TextInput style={styles.input} placeholder="Street Address" placeholderTextColor="#aaa" />
            <View style={{flexDirection: 'row', gap: 12}}>
              <TextInput style={[styles.input, {flex: 1}]} placeholder="City" placeholderTextColor="#aaa" />
              <TextInput style={[styles.input, {flex: 1}]} placeholder="PIN Code" placeholderTextColor="#aaa" keyboardType="numeric" />
            </View>
            <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor="#aaa" keyboardType="phone-pad" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PAYMENT METHOD</Text>
          <View style={styles.paymentOptions}>
            {['UPI', 'Card / Net Banking', 'Cash on Delivery'].map((method) => (
              <TouchableOpacity 
                key={method} 
                style={[styles.radioLabel, paymentMethod === method && styles.radioLabelActive]}
                onPress={() => setPaymentMethod(method)}
              >
                <View style={[styles.radio, paymentMethod === method && styles.radioActive]}>
                  {paymentMethod === method && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioText}>{method}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.totalSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total to pay</Text>
            <Text style={styles.totalValue}>₹ {total}</Text>
          </View>
          <Button title="PLACE ORDER" onPress={() => alert('Order Placed!')} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  title: {
    color: theme.colors.textLight,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: theme.colors.textLightSecondary,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 16,
    letterSpacing: 1,
  },
  form: {
    gap: 12,
  },
  input: {
    backgroundColor: theme.colors.bgLightSecondary,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    borderRadius: 8,
    padding: 16,
    fontSize: 14,
    color: theme.colors.textLight,
  },
  paymentOptions: {
    gap: 12,
  },
  radioLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    borderRadius: 8,
  },
  radioLabelActive: {
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(139, 92, 246, 0.05)',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: {
    borderColor: theme.colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
  },
  radioText: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.textLight,
  },
  totalSection: {
    marginTop: 16,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  totalLabel: {
    color: theme.colors.textLightSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  totalValue: {
    color: theme.colors.textLight,
    fontSize: 24,
    fontWeight: '900',
  }
});
