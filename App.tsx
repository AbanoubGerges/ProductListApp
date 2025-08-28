import * as React from 'react';
import { useEffect, useState } from 'react';
import {useColorScheme, StyleSheet, SafeAreaView} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Provider as PaperProvider,
  MD3LightTheme,
  MD3DarkTheme,
} from 'react-native-paper';
import ProductListScreen from './src/screens/ProductListScreen';
export default function App() {
  const systemTheme = useColorScheme();
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem('theme');
        if (saved === 'dark') setIsDark(true);
        else if (saved === 'light') setIsDark(false);
        else setIsDark(systemTheme === 'dark');
      } catch {
        setIsDark(systemTheme === 'dark');
      }
    })();
  }, [systemTheme]);

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  if (isDark === null) return null;

  const theme = isDark ? MD3DarkTheme : MD3LightTheme;

  return (
    <SafeAreaView style={styles.container}>
       <PaperProvider theme={theme}>
          <ProductListScreen toggleTheme={toggleTheme} isDark={!!isDark} />
      
      </PaperProvider>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
