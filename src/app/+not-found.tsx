
import { View, Text, StyleSheet, Pressable } from 'react-native'
import { Link, Stack } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: 'Page Not Found' }} />

      <View style={styles.container}>
        <Ionicons
          name="alert-circle-outline"
          size={70}
          color="#6366F1"
        />

        <Text style={styles.code}>404</Text>

        <Text style={styles.title}>Page Not Found</Text>

        <Text style={styles.description}>
          Sorry, we couldn't find the page you're looking for.
        </Text>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#0F172A',
  },
  code: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#6366F1',
    marginTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#6366F1',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 28,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
})
