import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export function useAuth() {
  const [user, setUser] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    AsyncStorage.getItem('@user_email').then(data => {
      if (data) setUser(data);
    });
  }, []);

  const signIn = async (email: string) => {
    await AsyncStorage.setItem('@user_email', email);
    setUser(email);
    router.replace('/(tabs)');
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('@user_email');
    setUser(null);
    router.replace('/login');
  };

  return { user, signIn, signOut };
}