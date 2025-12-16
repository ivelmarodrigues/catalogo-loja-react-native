import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView, Alert, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getProductsByCategory } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { Product } from '@/types';

// Configurações de Cores
const THEME = {
  male: {
    background: '#EBF4FF', // Azul bem clarinho
    primary: '#007AFF',    // Azul forte
    chipActive: '#0056b3', // Azul mais escuro
  },
  female: {
    background: '#FFF0F5', // Rosa bem clarinho (LavenderBlush)
    primary: '#FF69B4',    // Rosa Choque (HotPink)
    chipActive: '#C71585', // Rosa escuro
  }
};

const CATEGORIES = {
  male: [
    { id: 'mens-shirts', label: 'Camisas' },
    { id: 'mens-shoes', label: 'Sapatos' },
    { id: 'mens-watches', label: 'Relógios' }
  ],
  female: [
    { id: 'womens-bags', label: 'Bolsas' },
    { id: 'womens-dresses', label: 'Vestidos' },
    { id: 'womens-jewellery', label: 'Joias' },
    { id: 'womens-shoes', label: 'Sapatos' }
  ]
};

export default function CatalogScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'male' | 'female'>('male');
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.male[0].id);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // Pega as cores atuais baseadas na aba selecionada
  const currentTheme = THEME[activeTab];

  useEffect(() => { loadProducts(); }, [activeCategory]);
  
  // Quando troca a aba, reseta a categoria para a primeira da lista
  useEffect(() => { 
    setActiveCategory(CATEGORIES[activeTab][0].id); 
  }, [activeTab]);

  const loadProducts = async () => {
    setLoading(true);
    const data = await getProductsByCategory(activeCategory);
    setProducts(data);
    setLoading(false);
  };

  const handleLogout = () => {
    Alert.alert("Sair", "Deseja realmente sair?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: signOut }
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.background }]}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Bem-vindo à</Text>
          <Text style={[styles.headerTitle, { color: currentTheme.primary }]}>Fashion Store</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      {/* ABAS (MASCULINO / FEMININO) */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          onPress={() => setActiveTab('male')} 
          style={[styles.tab, activeTab === 'male' && { borderBottomColor: THEME.male.primary, borderBottomWidth: 3 }]}
        >
          <Text style={[styles.tabText, activeTab === 'male' && { color: THEME.male.primary, fontWeight: 'bold' }]}>
            MASCULINO
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => setActiveTab('female')} 
          style={[styles.tab, activeTab === 'female' && { borderBottomColor: THEME.female.primary, borderBottomWidth: 3 }]}
        >
          <Text style={[styles.tabText, activeTab === 'female' && { color: THEME.female.primary, fontWeight: 'bold' }]}>
            FEMININO
          </Text>
        </TouchableOpacity>
      </View>

      {/* CATEGORIAS (Chips) */}
      <View style={styles.categoriesWrapper}>
        <FlatList 
          horizontal 
          data={CATEGORIES[activeTab]} 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 15, paddingVertical: 10 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isActive = activeCategory === item.id;
            return (
              <TouchableOpacity 
                onPress={() => setActiveCategory(item.id)}
                style={[
                  styles.chip, 
                  isActive && { backgroundColor: currentTheme.primary },
                  !isActive && { borderColor: currentTheme.primary, borderWidth: 1 }
                ]}>
                <Text style={[
                  styles.chipText, 
                  isActive ? { color: '#FFF' } : { color: currentTheme.primary }
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            )
          }} 
        />
      </View>

      {/* LISTA DE PRODUTOS */}
      {loading ? (
        <ActivityIndicator size="large" color={currentTheme.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList 
          data={products} 
          numColumns={2} 
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 10, paddingBottom: 50 }}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => router.push(`/product/${item.id}`)}
              activeOpacity={0.9}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.thumbnail }} style={styles.cardImage} resizeMode="cover" />
                {item.discountPercentage > 0 && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>-{Math.round(item.discountPercentage)}%</Text>
                  </View>
                )}
              </View>
              
              <View style={styles.cardContent}>
                <Text numberOfLines={1} style={styles.cardTitle}>{item.title}</Text>
                <Text numberOfLines={1} style={styles.cardBrand}>{item.brand}</Text>
                
                <View style={styles.priceRow}>
                  <Text style={[styles.cardPrice, { color: currentTheme.primary }]}>
                    ${item.price}
                  </Text>
                  {/* Estrelinha fake para ficar bonito */}
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Ionicons name="star" size={12} color="#FFD700" />
                    <Text style={{fontSize: 12, color: '#888', marginLeft: 2}}>{item.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )} 
        />
      )}
    </SafeAreaView>
  );
}

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 20;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    // A cor de fundo é definida dinamicamente no componente
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 40, // Espaço extra para o topo
    paddingBottom: 15,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerTitle: { 
    fontSize: 28, 
    fontWeight: '900', // Negrito extra
  },
  logoutButton: {
    padding: 8,
    backgroundColor: '#FFF',
    borderRadius: 50,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  
  // ABAS
  tabsContainer: { 
    flexDirection: 'row', 
    backgroundColor: 'rgba(255,255,255,0.5)', // Fundo semi-transparente
  },
  tab: { 
    flex: 1, 
    paddingVertical: 16, 
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent', // Invisível quando inativo
  },
  tabText: { 
    fontSize: 14, 
    fontWeight: '600',
    color: '#999',
    letterSpacing: 1, // Espacinho entre letras
  },

  // FILTROS / CHIPS
  categoriesWrapper: {
    paddingVertical: 5,
  },
  chip: { 
    marginRight: 10, 
    paddingVertical: 8,     // Aumentei para não cortar
    paddingHorizontal: 16,  // Mais largo
    borderRadius: 25, 
    backgroundColor: '#FFF', // Fundo branco padrão
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    height: 36, // Altura fixa garantida
  },
  chipText: { 
    fontWeight: 'bold', 
    fontSize: 12,
    textTransform: 'uppercase', // TUDO MAIÚSCULO
  },

  // CARTÕES DE PRODUTO
  card: { 
    width: cardWidth,
    backgroundColor: '#FFF', 
    borderRadius: 15, 
    marginBottom: 20, 
    elevation: 4, // Sombra mais forte
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    overflow: 'hidden', // Garante que a imagem não saia da borda
  },
  imageContainer: {
    position: 'relative',
  },
  cardImage: { 
    width: '100%', 
    height: 150, 
    backgroundColor: '#F0F0F0',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 12,
  },
  cardBrand: {
    fontSize: 10,
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  cardTitle: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#333',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardPrice: { 
    fontSize: 16, 
    fontWeight: 'bold', 
  },
});