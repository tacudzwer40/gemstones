import React from 'react';
import { SafeAreaView, StyleSheet, Text, View, Pressable, Linking } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.eyebrow}>Aurelia Mobile</Text>
        <Text style={styles.title}>Luxury investment access for global gold and gemstone investors.</Text>
        <Text style={styles.subtitle}>
          Secure portfolio access, community updates, private messaging, and direct access to the website from a mobile-first experience.
        </Text>
        <Pressable
          style={styles.button}
          onPress={() => Linking.openURL('https://aurelia-invest.example')}
        >
          <Text style={styles.buttonText}>Open website</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05060a',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    borderRadius: 20,
    backgroundColor: '#11141f',
    padding: 24,
    borderColor: '#d4af37',
    borderWidth: 1,
  },
  eyebrow: {
    color: '#d4af37',
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    color: '#f7f5ef',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#cbc7bd',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 18,
  },
  button: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: '#d4af37',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#05060a',
    fontWeight: '700',
  },
});
