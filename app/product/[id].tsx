import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getProductById } from '@/services/api';
import { Product } from '@/types';

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) getProductById(id as string).then(setProduct);
  }, [id]);

  if (!product) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>
      <Image source={{ uri: product.thumbnail }} style={{ width: '100%', height: 300 }} resizeMode="contain" />
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{product.title}</Text>
        <Text style={{ fontSize: 20, color: 'green', marginVertical: 10 }}>${product.price}</Text>
        <Text style={{ fontSize: 16, lineHeight: 24 }}>{product.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  backBtn: { position: 'absolute', top: 50, left: 20, zIndex: 10, backgroundColor: '#f0f0f0', padding: 8, borderRadius: 20 }
});