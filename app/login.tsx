import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator, 
  Alert, 
  Image, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';

// Imagem de banner (Moda/Loja)
const BANNER_IMAGE = "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop";

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Para mostrar/esconder senha
  const [loading, setLoading] = useState(false);
  
  const { signIn } = useAuth();

  const handleLogin = async () => {
    if (!email.includes('@')) {
      return Alert.alert('Atenção', 'Por favor, digite um email válido.');
    }
    if (password.length < 3) {
      return Alert.alert('Atenção', 'A senha precisa ter pelo menos 3 caracteres.');
    }

    setLoading(true);
    // Simula um tempinho de carregamento para dar um charme
    setTimeout(() => {
      signIn(email);
      setLoading(false);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
          
          {/* BANNER SUPERIOR */}
          <View style={styles.headerContainer}>
            <Image source={{ uri: BANNER_IMAGE }} style={styles.bannerImage} resizeMode="cover" />
            <View style={styles.overlay} />
            
            <View style={styles.logoContainer}>
              <Ionicons name="bag-handle" size={50} color="#FFF" />
              <Text style={styles.logoText}>FASHION STORE</Text>
              <Text style={styles.logoSubtitle}>Seu estilo, nossa paixão.</Text>
            </View>
          </View>

          {/* ÁREA DO FORMULÁRIO (Card Branco) */}
          <View style={styles.formContainer}>
            <Text style={styles.welcomeText}>Bem-vindo(a)!</Text>
            <Text style={styles.instructionText}>Entre para acessar as novidades.</Text>

            {/* Input de Email */}
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Seu e-mail"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Input de Senha */}
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Sua senha"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={20} 
                  color="#666" 
                />
              </TouchableOpacity>
            </View>

            {/* Esqueceu a senha */}
            <TouchableOpacity style={styles.forgotPass}>
              <Text style={styles.forgotPassText}>Esqueceu a senha?</Text>
            </TouchableOpacity>

            {/* Botão de Login */}
            <TouchableOpacity 
              style={styles.loginButton} 
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.loginButtonText}>ACESSAR LOJA</Text>
              )}
            </TouchableOpacity>

            {/* Rodapé fictício */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Ainda não tem conta? </Text>
              <TouchableOpacity>
                <Text style={styles.signupText}>Cadastre-se</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  // ESTILO DO BANNER
  headerContainer: {
    height: height * 0.45, // Ocupa 45% da tela
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)', // Escurece a imagem para o texto aparecer
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40, // Empurra para cima por causa do card
  },
  logoText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFF',
    marginTop: 10,
    letterSpacing: 2,
  },
  logoSubtitle: {
    color: '#EEE',
    fontSize: 14,
    marginTop: 5,
  },

  // ESTILO DO FORMULÁRIO (CARD)
  formContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -50, // Faz o card subir em cima da imagem
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 20,
    elevation: 10, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -5 },
    shadowRadius: 10,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
  },
  
  // CAMPOS DE TEXTO
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: '100%',
    color: '#333',
    fontSize: 16,
  },
  
  // LINKS E BOTÕES
  forgotPass: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotPassText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: '#000', // Botão preto chique
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  loginButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },

  // RODAPÉ
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  footerText: {
    color: '#666',
    fontSize: 14,
  },
  signupText: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});