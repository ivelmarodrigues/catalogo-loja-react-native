import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // Define a cor dos ícones ativos (azul)
        tabBarActiveTintColor: Colors.light.primary,
        // Esconde o cabeçalho padrão (porque já fizemos o nosso na tela de catálogo)
        headerShown: false,
      }}>
      
      {/* Configuração da Aba do Catálogo */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Loja',
          tabBarIcon: ({ color }) => <Ionicons name="cart" size={28} color={color} />,
        }}
      />
      
      {/* Se houver um arquivo explore.tsx sobrando, vamos esconder ele por enquanto */}
      <Tabs.Screen
        name="explore"
        options={{
          href: null, // Isso esconde a aba extra que vem no template
        }}
      />
    </Tabs>
  );
}